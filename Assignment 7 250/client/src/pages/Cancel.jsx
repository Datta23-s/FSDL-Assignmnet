import React from 'react'
import { ArrowLeft, XCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const Cancel = () => {
  return (
    <div className='status-shell'>
      <div className='status-card'>
        <div className='status-icon is-danger'>
          <XCircle className='w-6 h-6' />
        </div>
        <h2 className='status-title'>Checkout canceled</h2>
        <p className='status-text'>No payment was captured. You can return to your cart and try again anytime.</p>
        <div className='status-actions' style={{ justifyContent: 'center' }}>
          <Link className='primary-action' to='/cart'>
            <ArrowLeft className='w-5 h-5' /> Back to Cart
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cancel
