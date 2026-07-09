import React from 'react'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import { decrementQuantity, incrementQuantity, removeFromCart } from '../app/slices/cartSlice'
import { Trash2 } from 'lucide-react'


const CartItem = ({ item }) => {
    const dispatch = useDispatch()
    const handleRemoveFromCart = async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/cart/remove/${item.id}`, {
                method: "DELETE",
                credentials: 'include'
            })
            const data = await res.json()

            if (data.success) {
                dispatch(removeFromCart(item.id))
                toast.success(data.message)


            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error("Something went wrong.")
            console.log(error)
        }
    }
    const handleIncrement = async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/cart/increment/${item.id}`, {
                method: "POST",
                credentials: 'include'
            })
            const data = await res.json()

            if (data.success) {

                toast.success(data.message)
                dispatch(incrementQuantity(item.id))

            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error("Something went wrong.")
            console.log(error)
        }
    }
    const handleDecrement = async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/cart/decrement/${item.id}`, {
                method: "POST",
                credentials: 'include'
            })
            const data = await res.json()

            if (data.success) {

                toast.success(data.message)
                dispatch(decrementQuantity(item.id))

            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error("Something went wrong.")
            console.log(error)
        }
    }
    console.log(item)

    return (
        <div className='cart-item-card'>
            <div className='cart-item-image'>
                <img src={item.image} alt={item.title} />
            </div>

            <div className='cart-item-meta'>
                <div className='flex items-start justify-between gap-3'>
                    <div>
                        <h2 className='text-lg font-bold'>{item.title}</h2>
                        <p className='text-sm text-gray-600'>Quantity {item.quantity}</p>
                    </div>

                    <button className='cart-action is-danger' onClick={handleRemoveFromCart} aria-label='Remove item'>
                        <Trash2 size={16} />
                    </button>
                </div>

                <div className='flex items-center justify-between gap-3'>
                    <p className='text-lg font-bold text-green-600'>$ {item.price * item.quantity}</p>

                    <div className='cart-qty'>
                        <button type='button' onClick={handleDecrement}>-</button>
                        <span className='text-lg font-bold'>{item?.quantity}</span>
                        <button type='button' onClick={handleIncrement}>+</button>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default CartItem

