import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from "react-hot-toast"
import { useDispatch, useSelector } from "react-redux"
import Loader from '../components/Loader'
import { addToCart } from '../app/slices/cartSlice'
import { ArrowLeft, ShoppingCart, ShieldCheck, Truck, Star } from 'lucide-react'
const ProductDetails = () => {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const user = useSelector(state => state.auth.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [quantity, setQuantity] = useState(1)
    const [selectedImage, setSelectedImage] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [imageLoaded, setImageLoaded] = useState(false)

    const fetchProduct = async () => {
        try {
            setLoading(true)
            const res = await fetch(`https://dummyjson.com/products/${id}`)
            const data = await res.json()
            setProduct(data)
            setSelectedImage(data.thumbnail)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        fetchProduct()
    }, [id])

    const handleAddToCart = async () => {
        if (!user) {
            return toast.error("You are not logged in.")
        }

        const payload = {
            id: product.id, 
            title: product.title, 
            description: product.description, 
            image: product.thumbnail, 
            price: product.price, 
            category: product.category
        }
        
        try {
            const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/cart/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: 'include',
                body: JSON.stringify(payload)
            })
            const data = await res.json()

            if (data.success) {
                toast.success(data.message)
                dispatch(addToCart({
                    id: product.id,
                    title: product.title,
                    description: product.description,
                    image: product.thumbnail,
                    price: product.price,

                }))
                navigate("/cart")
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
            console.log(error)
        }
    }

    const renderStars = (rating) => {
        const stars = []
        const fullStars = Math.floor(rating)
        const hasHalfStar = rating % 1 !== 0

        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <Star key={i} className='w-5 h-5 text-yellow-400 fill-yellow-400' />
            )
        }

        if (hasHalfStar) {
            stars.push(
                <Star key='half' className='w-5 h-5 text-yellow-400 fill-yellow-400 opacity-70' />
            )
        }

        const emptyStars = 5 - Math.ceil(rating)
        for (let i = 0; i < emptyStars; i++) {
            stars.push(
                <Star key={`empty-${i}`} className='w-5 h-5 text-gray-300' />
            )
        }

        return stars
    }


    if (loading) {
        return <Loader />
    }
    if (!product) {
        return (
            <div className='status-shell'>
                <div className='status-card'>
                    <div className='status-icon is-danger'>?</div>
                    <h2 className='status-title'>Product not found</h2>
                    <p className='status-text'>The item you are looking for does not exist or is no longer available.</p>
                    <div className='status-actions' style={{ justifyContent: 'center' }}>
                        <Link className='primary-action' to='/products'>Back to Products</Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <section className='details-shell'>
            <div className='container mx-auto px-4'>
                <div className='details-grid'>
                    <div className='details-media'>
                        <nav className='details-meta-row' style={{ marginBottom: '1rem' }}>
                            <Link to='/' className='details-kicker'><ArrowLeft className='w-4 h-4' /> Home</Link>
                            <span className='details-badge'>{product.category}</span>
                        </nav>

                        <div className='details-media-main'>
                            {!imageLoaded && <div className='absolute inset-0 animate-pulse' style={{ background: 'linear-gradient(90deg, rgba(226,232,240,0.85), rgba(241,245,249,0.95), rgba(226,232,240,0.85))' }} />}
                            <img alt={product.title} src={selectedImage} onLoad={() => setImageLoaded(true)} style={{ opacity: imageLoaded ? 1 : 0 }} />
                        </div>

                        <div className='details-thumbs'>
                            {product.images.map((url, index) => (
                                <button key={url} type='button' className={`details-thumb ${selectedImage === url ? 'is-active' : ''}`} onClick={() => setSelectedImage(url)}>
                                    <img src={url} alt={`Product ${index + 1}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    <aside className='details-panel'>
                        <div className='details-meta-row'>
                            <span className='details-badge'>In stock</span>
                            <span className='details-chip'>Verified seller</span>
                        </div>

                        <h1 className='details-title'>{product.title}</h1>
                        <div className='details-text' style={{ marginTop: '0.8rem' }}>{product.description}</div>

                        <div className='details-meta-row' style={{ marginTop: '1rem' }}>
                            <div className='details-chip' style={{ background: 'rgba(254, 249, 195, 0.9)' }}>{renderStars(product.reviews.length)}</div>
                            <span>{product.reviews.length} reviews</span>
                        </div>

                        <div className='details-price-row' style={{ marginTop: '1rem', alignItems: 'baseline' }}>
                            <div className='details-price'>${product.price}</div>
                            <div className='details-old-price'>${(product.price * 1.2).toFixed(2)}</div>
                            <span className='details-badge' style={{ background: 'rgba(254, 226, 226, 0.9)', color: '#b91c1c' }}>Save 20%</span>
                        </div>

                        <div className='details-note' style={{ marginTop: '1rem' }}>
                            <div className='details-meta-row' style={{ marginBottom: '0.75rem' }}>
                                <Truck className='w-5 h-5 text-green-600' />
                                <strong>Free shipping and easy returns</strong>
                            </div>
                            <p className='details-text' style={{ margin: 0, fontSize: '0.95rem' }}>Arrives in 2-4 business days with secure checkout and protected payment options.</p>
                        </div>

                        <div className='details-highlight-grid' style={{ marginTop: '1rem' }}>
                            <div className='details-chip'>
                                <ShieldCheck className='w-4 h-4 mr-2' />
                                Protected payment
                            </div>
                            <div className='details-chip'>
                                <ShoppingCart className='w-4 h-4 mr-2' />
                                Quick add to cart
                            </div>
                        </div>

                        <div className='details-highlight-grid' style={{ marginTop: '1.25rem', alignItems: 'center' }}>
                            <div className='cart-qty'>
                                <button type='button' onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                                <span>{quantity}</span>
                                <button type='button' onClick={() => setQuantity(quantity + 1)}>+</button>
                            </div>
                            <button className={`primary-action ${isLoading ? 'disabled' : ''}`} onClick={handleAddToCart} disabled={isLoading} type='button'>
                                {isLoading ? 'Adding...' : 'Add to Cart'}
                            </button>
                        </div>

                        <div className='details-highlight-grid' style={{ marginTop: '1rem' }}>
                            <div className='details-chip'><Truck className='w-4 h-4 mr-2' /> Free shipping</div>
                            <div className='details-chip'><ShieldCheck className='w-4 h-4 mr-2' /> 30-day return</div>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    )
}

export default ProductDetails

