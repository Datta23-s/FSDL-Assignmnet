import React, { useState } from 'react'
import {useNavigate} from "react-router-dom" 
const Product = ({product}) => {
  const navigate = useNavigate()
  const [imageLoaded, setImageLoaded] = useState(false)
  
  const handleClick = () => {
    navigate(`/products/${product.id}`)
    window.scrollTo(0,0)
   
  }

  return (
    <div className='product-card' onClick={handleClick}>
      <div className='product-card-media'>
        {!imageLoaded && <div className='absolute inset-0 animate-pulse' style={{background: 'linear-gradient(90deg, rgba(226,232,240,0.85), rgba(241,245,249,0.95), rgba(226,232,240,0.85))'}} />}
        <img
          alt={product.title}
          src={product.thumbnail}
          onLoad={() => setImageLoaded(true)}
          style={{ opacity: imageLoaded ? 1 : 0 }}
        />
      </div>

      <div className='product-card-body'>
        <div>
          <span className='product-card-tag'>{product.category}</span>
          <h3 className='product-card-title'>{product.title}</h3>
          <p className='catalog-text' style={{ marginTop: '0.6rem', fontSize: '0.92rem' }}>
            {product.description.slice(0, 80)}...
          </p>
        </div>

        <div>
          <div className='product-card-price'>${product.price}</div>
          <button className='product-card-button' type='button'>View Details</button>
        </div>
      </div>
    </div>
  )
}

export default Product