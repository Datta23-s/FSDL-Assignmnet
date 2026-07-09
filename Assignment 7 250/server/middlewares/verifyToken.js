const { verifyJwt } = require('../utils/jwt')
const verifyToken = (req,res,next) =>{
    try{
       

        const token = req.cookies.token;

        if(!token){
            return res.status(400).json({
                success:false,
                message:"Token missing."
            })
        }

        const decoded = verifyJwt(token, process.env.JWT_SECRET)
        req.id = decoded.id
        next()

    }catch(error){
        res.status(401).json({
            success:false,
            message:error.message
        })
    }
}

module.exports = verifyToken