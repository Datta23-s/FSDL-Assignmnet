const { ObjectId } = require('mongodb')
const { getDb } = require('../config/db')

const isStripeKeyConfigured = () => {
    const key = process.env.STRIPE_KEY || ''
    if (!key) {
        return false
    }

    if (key.includes('placeholder')) {
        return false
    }

    return key.startsWith('sk_live_') || key.startsWith('sk_test_')
}

const getUserById = async (userId) => {
    const users = getDb().collection('users')
    const user = await users.findOne({ _id: new ObjectId(userId) })
    return { users, user }
}

const createOrderRecord = async ({ userId, items, paymentMethod, shippingAddress, status, paymentReference, amountTotal }) => {
    const orders = getDb().collection('orders')
    const order = {
        userId: new ObjectId(userId),
        items,
        paymentMethod,
        shippingAddress,
        status,
        paymentReference,
        amountTotal,
        createdAt: new Date(),
    }

    const result = await orders.insertOne(order)
    return { ...order, _id: result.insertedId }
}

const addToCart = async (req, res) => {
    const { id, title, description, image, price, category } = req.body
    const userId = req.id

    try {

        const { users, user } = await getUserById(userId)
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "You are not authorized."
            })
        }

        const existingProduct = (user.cart || []).find(item => item.id == id)
        if (existingProduct) {
            return res.status(200).json({
                success: false,
                message: "Already in cart.",

            })
        }
        const product = {
            id,
            title,
            description,
            image,
            price,
            category,
            quantity: 1,
        }

        await users.updateOne(
            { _id: user._id },
            { $push: { cart: product } }
        )

        res.status(200).json({
            success: true,
            message: "Added to cart",

        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }

}

const removeFromCart = async (req, res) => {
    try {
        const userId = req.id
        const { users, user } = await getUserById(userId)
        const itemId = req.params.id
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "You are not authorized."
            })
        }

        const productIndex = (user.cart || []).findIndex(item => item.id == itemId)

        if (productIndex == -1) {
            return res.status(404).json({
                success: false,
                message: "Item not found."
            })
        }

        const actualItemId = isNaN(itemId) ? itemId : Number(itemId)

        await users.updateOne(
            { _id: user._id },
            { $pull: { cart: { id: actualItemId } } }
        )

        res.status(200).json({
            success: true,
            message: "Item removed from cart."
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const incrementQuantity = async (req, res) => {
    const userId = req.id
    const itemId = req.params.id

    try {
        const users = getDb().collection('users')
        const user = await users.findOne({ _id: new ObjectId(userId) })
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "You are not authorized."
            })
        }

        const productIndex = (user.cart || []).findIndex(item => item.id == itemId)
        if (productIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "Item not found."
            })
        }

        const actualItemId = isNaN(itemId) ? itemId : Number(itemId)

        await users.updateOne(
            { _id: user._id, 'cart.id': actualItemId },
            { $inc: { 'cart.$.quantity': 1 } }
        )

        res.status(200).json({
            success: true,
            message: "Quantity updated.",

        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const decrementQuantity = async (req, res) => {
    const userId = req.id
    const itemId = req.params.id

    try {
        const users = getDb().collection('users')
        const user = await users.findOne({ _id: new ObjectId(userId) })
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "You are not authorized."
            })
        }

        const productIndex = (user.cart || []).findIndex(item => item.id == itemId)
        if (productIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "Item not found."
            })
        }



                const actualItemId = isNaN(itemId) ? itemId : Number(itemId)

        if (user.cart[productIndex].quantity > 1) {
            await users.updateOne(
                { _id: user._id, 'cart.id': actualItemId },
                { $inc: { 'cart.$.quantity': -1 } }
            )
        } else {
            return res.status(400).json({
                success: false,
                message: "Quantity should not be less than 0.",

            })
        }

        res.status(200).json({
            success: true,
            message: "Quantity updated",

        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const checkOut = async (req, res) => {
    try {
            const userId = req.id
            const items = Array.isArray(req.body.items) ? req.body.items : []
            const shippingAddress = req.body.shippingAddress || {}
            const paymentMethod = req.body.paymentMethod || 'cod'

            if (!items.length) {
                return res.status(400).json({
                    success: false,
                    message: 'Cart is empty.',
                })
            }

            const amountTotal = items.reduce((total, item) => total + (Number(item.price) * Number(item.quantity || 1)), 0)

            const isDemoCheckout = !isStripeKeyConfigured()

            if (isDemoCheckout) {
                await createOrderRecord({
                    userId,
                    items,
                    paymentMethod,
                    shippingAddress,
                    status: 'confirmed',
                    paymentReference: 'demo-checkout',
                    amountTotal,
                })

                return res.status(200).json({
                    success: true,
                    url: `${process.env.ORIGIN}/success`,
                })
            }

            const stripe = require('stripe')(process.env.STRIPE_KEY)
            const session = await stripe.checkout.sessions.create({
                payment_method_types: ['card'],
                mode: 'payment',
                line_items: items.map((item) => ({
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: item.title,
                        },
                        unit_amount: Math.round(Number(item.price) * 100),
                    },
                    quantity: Number(item.quantity || 1),
                })),
                success_url: `${process.env.ORIGIN}/success`,
                cancel_url: `${process.env.ORIGIN}/cancel`,
                metadata: {
                    userId: String(userId),
                    paymentMethod,
                    shippingAddress: JSON.stringify(shippingAddress),
                },
            })

            await createOrderRecord({
                userId,
                items,
                paymentMethod,
                shippingAddress,
                status: 'pending',
                paymentReference: session.id,
                amountTotal,
            })

            res.status(200).json({ success: true, url: session.url })
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };


  const clearCart = async(req,res) =>{
    try{
        const userId = req.id
                const { users, user } = await getUserById(userId)

        if(!user){
            return res.status(401).json({
                success: false,
                message: "You are not authorized."
            })
        }
        await users.updateOne(
            { _id: user._id },
            { $set: { cart: [] } }
        )

        res.status(200).json({
            success: true,
            message: "Cart clear."
        })


    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
  }

module.exports = {
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
    checkOut,
    clearCart
}