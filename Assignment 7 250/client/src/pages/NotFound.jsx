import React from 'react'
import { Home, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='status-shell'>
      <div className='status-card'>
        <div className='status-icon is-danger'>404</div>
        <h2 className='status-title'>Page not found</h2>
        <p className='status-text'>The page you requested is missing or moved. Return home and continue browsing.</p>
        <div className='status-actions' style={{ justifyContent: 'center' }}>
          <Link className='primary-action' to='/'><Home className='w-5 h-5' /> Go Home</Link>
          <Link className='secondary-action' to='/products'><Sparkles className='w-5 h-5' /> Browse Products</Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound
