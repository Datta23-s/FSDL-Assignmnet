const bcrypt = require('bcrypt')
const { ObjectId } = require('mongodb')
const { getDb } = require('../config/db')
const { signJwt } = require('../utils/jwt')

const getCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    expires: new Date(Date.now() + 3600000)
})

const register = async(req,res) =>{
    try{
        const {name,email,password} = req.body;
        const users = getDb().collection('users')

        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"All fields are required."
            })
        }
        const user = await users.findOne({ email })

        if(user){
            return res.status(400).json({
                success:false,
                message:"Email already exist."
            })
        }

        const hashedPassword = await bcrypt.hash(password,10)

        await users.insertOne({
            name,
            email,
            password: hashedPassword,
            cart: []
        })

        res.status(201).json({
            success:true,
            message:"Account Created."
        })

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const login = async(req,res) =>{
    try{

        const {email,password} = req.body;
        const users = getDb().collection('users')

        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"All fields are required."
            })
        }
        const user = await users.findOne({ email })

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found."
            })
        }

        const comparePassword = await bcrypt.compare(password,user.password)

        if(!comparePassword){
            return res.status(400).json({
                success:false,
                message:"Wrong email or password."
            })
        }
        const token = signJwt({ id: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: '1h' })
        res.cookie('token', token, getCookieOptions())
       
        res.status(200).json({
            success:true,
            message:"Login Successfull."
        })


    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const logout = async(req,res) =>{
    try{
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
        })

        res.status(200).json({
            success:true,
            message:"Logout Successfull."
        })

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getUser = async(req,res) =>{
    try{
        const userId = req.id;
        const users = getDb().collection('users')

        const user = await users.findOne(
            { _id: new ObjectId(userId) },
            { projection: { password: 0 } }
        )

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found."
            })
        }

        res.status(200).json({
            success:true,
            user
        })

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


module.exports = {
    register,
    login,
    logout,
    getUser
}