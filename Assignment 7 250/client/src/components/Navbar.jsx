import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { setUser } from '../app/slices/authSlice'
import toast from 'react-hot-toast'
import { CiLight, CiDark, CiMenuBurger } from 'react-icons/ci'

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const user = useSelector((state) => state.auth.user)
  const cartCount = useSelector((state) => state.cart.cart.length)
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleLogout = async () => {
    const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/auth/logout`, {
      credentials: 'include',
    })
    const data = await res.json()

    if (data.success) {
      dispatch(setUser(null))
      toast.success(data.message)
      setIsOpen(false)
      navigate('/login')
    }
  }

  const handleLinkClick = () => setIsOpen(false)

  return (
    <header className='site-header'>
      <nav className='site-nav container mx-auto'>
        <Link className='site-brand' to='/'>
          <span className='site-brand-mark'>SC</span>
          <span>Shopping Cart</span>
        </Link>

        <div className='site-nav-links'>
          <Link className='site-nav-link' to='/'>Home</Link>
          <Link className='site-nav-link' to='/products'>Products</Link>
          {user ? (
            <>
              <Link className='site-nav-link' to='/cart'>Cart {cartCount > 0 ? `(${cartCount})` : ''}</Link>
              <button className='site-nav-action' onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link className='site-nav-link' to='/login'>Login</Link>
              <Link className='site-nav-link' to='/register'>Register</Link>
            </>
          )}
        </div>

        <div className='flex items-center gap-3'>
          <button className='site-nav-toggle' onClick={() => setIsDarkMode(!isDarkMode)} aria-label='Toggle theme'>
            {isDarkMode ? <CiLight size={22} /> : <CiDark size={22} />}
          </button>

          <button className='site-nav-toggle md:hidden' onClick={() => setIsOpen(!isOpen)} aria-label='Toggle navigation'>
            <CiMenuBurger size={22} />
          </button>
        </div>

        {isOpen && (
          <div className='site-nav-panel'>
            <Link className='site-nav-link' to='/' onClick={handleLinkClick}>Home</Link>
            <Link className='site-nav-link' to='/products' onClick={handleLinkClick}>Products</Link>
            {user ? (
              <>
                <Link className='site-nav-link' to='/cart' onClick={handleLinkClick}>Cart {cartCount > 0 ? `(${cartCount})` : ''}</Link>
                <button className='site-nav-action' onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link className='site-nav-link' to='/login' onClick={handleLinkClick}>Login</Link>
                <Link className='site-nav-link' to='/register' onClick={handleLinkClick}>Register</Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar

