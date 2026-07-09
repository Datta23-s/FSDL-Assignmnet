import React, { useState } from 'react'
import { Eye, EyeOff, ShoppingCart, Mail, Lock, User } from 'lucide-react'
import toast from "react-hot-toast"
import { useNavigate } from 'react-router-dom'

const Register = () => {
  const initialData = {
    name: "",
    email: "",
    password: ""
  }

  const [formData, setFormData] = useState(initialData)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    

    try {
      setLoading(true)
      const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify(formData)
      })

      const data = await res.json()

      if (data.success) {
        setFormData(initialData)
        toast.success(data.message)
        navigate("/login")
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error("Something went wrong.")
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='auth-shell'>
      <div className='container mx-auto px-4'>
        <div className='auth-card'>
          <div className='auth-side'>
            <span className='auth-kicker'>New account</span>
            <h1 className='auth-title' style={{ color: '#fff' }}>Create your account for a smoother shopping flow.</h1>
            <p className='auth-text'>Save your cart, speed up checkout, and keep order details organized across sessions.</p>

            <div className='hero-stats' style={{ marginTop: '1.5rem' }}>
              <div className='hero-stat'>
                <span>Order tracking</span>
                <strong>Included</strong>
              </div>
              <div className='hero-stat'>
                <span>Saved address</span>
                <strong>Yes</strong>
              </div>
            </div>
          </div>

          <div className='auth-form'>
            <div className='text-center mb-8'>
              <div className='inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full mb-4 shadow-lg'>
                <ShoppingCart className='w-8 h-8 text-white' />
              </div>
              <h1 className='text-3xl font-bold mb-2'>Create account</h1>
              <p>Join our shopping community</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className='auth-field'>
                <User className='auth-field-icon h-5 w-5' />
                <input type='text' placeholder='Enter your name' name='name' value={formData.name} onChange={handleChange} required autoComplete='off' />
              </div>

              <div className='auth-field'>
                <Mail className='auth-field-icon h-5 w-5' />
                <input type='email' placeholder='Enter your email' name='email' value={formData.email} onChange={handleChange} required autoComplete='off' />
              </div>

              <div className='auth-field'>
                <Lock className='auth-field-icon h-5 w-5' />
                <input type={showPassword ? 'text' : 'password'} placeholder='Enter your password' name='password' value={formData.password} onChange={handleChange} required autoComplete='off' />
                <button type='button' className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600' onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className='h-5 w-5' /> : <Eye className='h-5 w-5' />}
                </button>
              </div>

              <button type='submit' className='auth-button'>
                {loading ? 'Creating account...' : <><User className='w-5 h-5' /> Register</>}
              </button>
            </form>

            <div className='my-6 flex items-center'>
              <div className='flex-1 border-t border-white/20'></div>
              <span className='px-4 text-sm text-slate-500'>or</span>
              <div className='flex-1 border-t border-white/20'></div>
            </div>

            <div className='text-center'>
              <p>
                Already have an account?{' '}
                <button className='text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-300 hover:underline' onClick={() => navigate('/login')}>
                  Sign In
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register

