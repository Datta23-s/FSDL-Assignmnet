import { Link } from 'react-router-dom'
const Hero = () => {
    return (
        <section className='hero-section'>
            <div className='container mx-auto px-4'>
                <div className='hero-shell'>
                    <div className='hero-copy'>
                        <span className='hero-kicker'>New storefront experience</span>
                        <h1 className='hero-title'>Discover products in a cleaner, calmer shopping flow.</h1>
                        <p className='hero-text'>Browse curated products, manage your cart, and complete checkout in a storefront that feels more premium and easier to use.</p>

                        <div className='hero-actions'>
                            <Link className='primary-action' to='/products'>Browse Products</Link>
                            <Link className='secondary-action' to='/cart'>View Cart</Link>
                        </div>

                        <div className='hero-stats'>
                            <div className='hero-stat'>
                                <span>Fast checkout</span>
                                <strong>3 steps</strong>
                            </div>
                            <div className='hero-stat'>
                                <span>Support</span>
                                <strong>24/7 help</strong>
                            </div>
                            <div className='hero-stat'>
                                <span>Delivery</span>
                                <strong>Free</strong>
                            </div>
                        </div>
                    </div>

                    <div className='hero-visual'>
                        <img alt='Shopping cart illustration' src='/cart.png' />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero