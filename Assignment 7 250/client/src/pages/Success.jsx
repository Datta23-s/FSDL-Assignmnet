import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, ShoppingBag } from 'lucide-react'

import Loader from '../components/Loader'

const Success = ({getUser}) => {
  
  const [loading,setLoading] = useState(true)
  const navigate = useNavigate()
 
  const clearCart = async() =>{
    
    const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/cart/clear`,{
      credentials:'include'
    })
    const data = await res.json()
    if(data.success){
      getUser()
      navigate("/success")
    }
    setLoading(false)
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(()=>{
    clearCart()
  },[])
  if(loading){
    return <Loader/>
  }
  
  return (
    <div className='status-shell'>
      <div className='status-card'>
        <div className='status-icon'>
          <CheckCircle2 className='w-6 h-6' />
        </div>
        <h2 className='status-title'>Order successful</h2>
        <p className='status-text'>Your order is confirmed and your cart has been cleared.</p>
        <div className='status-actions' style={{ justifyContent: 'center' }}>
          <button className='primary-action' onClick={() => navigate('/products')}>
            <ShoppingBag className='w-5 h-5' /> Continue Shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export default Success

