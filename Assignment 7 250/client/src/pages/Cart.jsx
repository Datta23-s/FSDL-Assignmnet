import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import CartItem from '../components/CartItem'
import toast from "react-hot-toast"
import { Link } from 'react-router-dom'
import {
  Banknote,
  CreditCard,
  MapPin,
  Package2,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react'

const Cart = () => {
  const user = useSelector((state) => state.auth.user)
  const items = useSelector((state) => state.cart.cart)
  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0)
  const totalItems = items.reduce((total, item) => total + item.quantity, 0)
  const shippingFee = totalPrice > 0 ? 0 : 0
  const tax = totalPrice * 0.05
  const grandTotal = totalPrice + shippingFee + tax

  const [loading, setLoading] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
  })

  useEffect(() => {
    if (user?.name) {
      setShippingAddress((current) => ({
        ...current,
        fullName: current.fullName || user.name,
      }))
    }
  }, [user])

  useEffect(() => {
    if (!isCheckoutOpen) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isCheckoutOpen])

  const handleAddressChange = (event) => {
    const { name, value } = event.target
    setShippingAddress((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const isCheckoutReady =
    shippingAddress.fullName.trim() &&
    shippingAddress.phone.trim() &&
    shippingAddress.address.trim() &&
    shippingAddress.city.trim() &&
    shippingAddress.state.trim() &&
    shippingAddress.pinCode.trim()

  const orderNow = async (event) => {
    event.preventDefault()

    if (!isCheckoutReady) {
      toast.error('Please fill in your shipping details.')
      return
    }

    try {
      setLoading(true)
      const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/cart/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify({ items, paymentMethod, shippingAddress })
      })

      const data = await res.json()
      if (data.success) {
        setIsCheckoutOpen(false)
        window.location.href = data.url || '/success'
      } else {
        toast.error('Order failed: ' + data.message)
      }
    } catch (error) {
      toast.error('Order failed: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className='checkout-page min-h-screen flex items-center justify-center px-4'>
        <div className='checkout-empty-card p-8 rounded-3xl shadow-2xl text-center max-w-md mx-4'>
          <div className='checkout-icon-shell mx-auto mb-4'>
            <ShieldCheck className='w-8 h-8' />
          </div>
          <h3 className='text-xl font-semibold text-gray-900 mb-2'>Authentication Required</h3>
          <p className='text-gray-600 mb-6'>Please log in to view your cart and continue to checkout.</p>
          <Link to={'/login'} className='checkout-primary-button inline-flex'>
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className='checkout-page min-h-screen flex items-center justify-center px-4'>
        <div className='checkout-empty-state text-center p-8'>
          <div className='relative inline-block checkout-empty-illustration'>
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-7359557-6024626.png?f=webp"
              alt="empty cart"
              loading='lazy'
              className='w-80 h-80 object-contain'
            />
            <div className='absolute inset-0 checkout-empty-glow rounded-lg'></div>
          </div>
          <h3 className='text-2xl font-bold mt-6 mb-2'>Your Cart is Empty</h3>
          <p className='mb-10'>Looks like you haven't added anything to your cart yet.</p>
          <Link to={'/products'} className='checkout-primary-button inline-flex'>
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className='checkout-page min-h-screen pt-24 pb-12'>
      <div className='checkout-bg-orb checkout-bg-orb-left' />
      <div className='checkout-bg-orb checkout-bg-orb-right' />

      <div className='container mx-auto px-4'>
        <section className='checkout-hero mb-8'>
          <div>
            <span className='checkout-kicker'>Secure checkout</span>
            <h1 className='checkout-title'>Your order is ready to review</h1>
            <p className='checkout-subtitle'>Confirm your items, add your shipping address, and choose a payment method before placing the order.</p>
          </div>

          <div className='checkout-hero-stats'>
            <div>
              <span>Items</span>
              <strong>{totalItems}</strong>
            </div>
            <div>
              <span>Subtotal</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>
            <div>
              <span>Delivery</span>
              <strong>Free</strong>
            </div>
          </div>
        </section>

        <div className='checkout-grid'>
          <section className='checkout-card checkout-items-panel'>
            <div className='checkout-card-header'>
              <div>
                <p className='checkout-card-label'>Cart items</p>
                <h2>Your products</h2>
              </div>
              <span className='checkout-badge'>{totalItems} items</span>
            </div>

            <div className='space-y-4'>
              {items.map((item) => (
                <div key={item.id}>
                  <CartItem item={item} />
                </div>
              ))}
            </div>
          </section>

          <aside className='checkout-card checkout-summary-panel'>
            <div className='checkout-card-header'>
              <div>
                <p className='checkout-card-label'>Order summary</p>
                <h2>Price breakdown</h2>
              </div>
              <Package2 className='w-6 h-6' />
            </div>

            <div className='checkout-summary-list'>
              <div>
                <span>Subtotal</span>
                <strong>${totalPrice.toFixed(2)}</strong>
              </div>
              <div>
                <span>Delivery</span>
                <strong>{shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}</strong>
              </div>
              <div>
                <span>Estimated tax</span>
                <strong>${tax.toFixed(2)}</strong>
              </div>
            </div>

            <div className='checkout-total-box'>
              <span>Total to pay</span>
              <strong>${grandTotal.toFixed(2)}</strong>
            </div>

            <div className='checkout-trust-row'>
              <ShieldCheck className='w-5 h-5' />
              <span>Encrypted payment and protected checkout</span>
            </div>

            <button
              className='checkout-primary-button w-full'
              onClick={() => setIsCheckoutOpen(true)}
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      </div>

      {isCheckoutOpen && (
        <div
          className='checkout-modal-backdrop'
          onClick={() => !loading && setIsCheckoutOpen(false)}
        >
          <div className='checkout-modal' onClick={(event) => event.stopPropagation()}>
            <div className='checkout-modal-header'>
              <div>
                <p className='checkout-card-label'>Checkout</p>
                <h2>Shipping address and payment</h2>
              </div>
              <button
                type='button'
                className='checkout-icon-button'
                onClick={() => !loading && setIsCheckoutOpen(false)}
                aria-label='Close checkout'
              >
                <X className='w-5 h-5' />
              </button>
            </div>

            <form className='checkout-modal-grid' onSubmit={orderNow}>
              <div className='checkout-form-column'>
                <div className='checkout-section-title'>
                  <MapPin className='w-5 h-5' />
                  <span>Shipping address</span>
                </div>

                <div className='checkout-form-grid checkout-form-grid-2'>
                  <label className='checkout-field checkout-field-span-2'>
                    <span>Full name</span>
                    <input
                      type='text'
                      name='fullName'
                      placeholder='Full name'
                      value={shippingAddress.fullName}
                      onChange={handleAddressChange}
                      required
                    />
                  </label>

                  <label className='checkout-field checkout-field-span-2'>
                    <span>Phone</span>
                    <input
                      type='tel'
                      name='phone'
                      placeholder='9876543210'
                      value={shippingAddress.phone}
                      onChange={handleAddressChange}
                      required
                    />
                  </label>

                  <label className='checkout-field checkout-field-span-2'>
                    <span>Address</span>
                    <input
                      type='text'
                      name='address'
                      placeholder='House no, street, landmark'
                      value={shippingAddress.address}
                      onChange={handleAddressChange}
                      required
                    />
                  </label>

                  <label className='checkout-field'>
                    <span>City</span>
                    <input
                      type='text'
                      name='city'
                      placeholder='City'
                      value={shippingAddress.city}
                      onChange={handleAddressChange}
                      required
                    />
                  </label>

                  <label className='checkout-field'>
                    <span>State</span>
                    <input
                      type='text'
                      name='state'
                      placeholder='State'
                      value={shippingAddress.state}
                      onChange={handleAddressChange}
                      required
                    />
                  </label>

                  <label className='checkout-field'>
                    <span>PIN code</span>
                    <input
                      type='text'
                      name='pinCode'
                      placeholder='PIN'
                      value={shippingAddress.pinCode}
                      onChange={handleAddressChange}
                      required
                    />
                  </label>
                </div>

                <div className='checkout-section-title checkout-section-title-spaced'>
                  <CreditCard className='w-5 h-5' />
                  <span>Payment method</span>
                </div>

                <div className='checkout-payment-grid'>
                  <label className={`checkout-payment-card ${paymentMethod === 'cod' ? 'is-active' : ''}`}>
                    <input
                      type='radio'
                      name='paymentMethod'
                      value='cod'
                      checked={paymentMethod === 'cod'}
                      onChange={(event) => setPaymentMethod(event.target.value)}
                    />
                    <div>
                      <Banknote className='w-5 h-5' />
                      <strong>Cash on Delivery</strong>
                      <span>Pay when the order reaches you.</span>
                    </div>
                  </label>

                  <label className={`checkout-payment-card ${paymentMethod === 'card' ? 'is-active' : ''}`}>
                    <input
                      type='radio'
                      name='paymentMethod'
                      value='card'
                      checked={paymentMethod === 'card'}
                      onChange={(event) => setPaymentMethod(event.target.value)}
                    />
                    <div>
                      <CreditCard className='w-5 h-5' />
                      <strong>Card</strong>
                      <span>Secure online card payment.</span>
                    </div>
                  </label>

                  <label className={`checkout-payment-card ${paymentMethod === 'upi' ? 'is-active' : ''}`}>
                    <input
                      type='radio'
                      name='paymentMethod'
                      value='upi'
                      checked={paymentMethod === 'upi'}
                      onChange={(event) => setPaymentMethod(event.target.value)}
                    />
                    <div>
                      <Truck className='w-5 h-5' />
                      <strong>UPI</strong>
                      <span>Fast checkout using your UPI app.</span>
                    </div>
                  </label>
                </div>
              </div>

              <aside className='checkout-form-side'>
                <div className='checkout-order-box'>
                  <div className='checkout-section-title'>
                    <Package2 className='w-5 h-5' />
                    <span>Final review</span>
                  </div>

                  <div className='checkout-mini-summary'>
                    <div>
                      <span>Items</span>
                      <strong>{totalItems}</strong>
                    </div>
                    <div>
                      <span>Subtotal</span>
                      <strong>${totalPrice.toFixed(2)}</strong>
                    </div>
                    <div>
                      <span>Tax</span>
                      <strong>${tax.toFixed(2)}</strong>
                    </div>
                    <div>
                      <span>Total</span>
                      <strong>${grandTotal.toFixed(2)}</strong>
                    </div>
                  </div>

                  <div className='checkout-address-preview'>
                    <span>Ship to</span>
                    <p>
                      {shippingAddress.fullName || 'Full name'}
                      <br />
                      {shippingAddress.address || 'Your address'}
                      <br />
                      {shippingAddress.city || 'City'}, {shippingAddress.state || 'State'} {shippingAddress.pinCode || 'PIN'}
                    </p>
                  </div>

                  <div className='checkout-trust-row checkout-trust-row-muted'>
                    <ShieldCheck className='w-5 h-5' />
                    <span>We only use your details to complete this order.</span>
                  </div>
                </div>

                <button
                  className={`checkout-primary-button w-full ${loading ? 'is-loading' : ''}`}
                  type='submit'
                  disabled={loading || !isCheckoutReady}
                >
                  {loading ? 'Processing order...' : 'Place Order'}
                </button>
              </aside>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
