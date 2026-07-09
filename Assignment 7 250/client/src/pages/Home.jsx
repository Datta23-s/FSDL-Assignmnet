import React from 'react'
import Products from './Products'
import Hero from '../components/Hero'

const Home = () => {
  return (
    <main>
      <Hero />

      <section className='catalog-shell' style={{ paddingTop: 0 }}>
        <div className='container mx-auto px-4'>
          <div className='catalog-header' style={{ marginBottom: '1.5rem' }}>
            <span className='catalog-kicker'>Featured collection</span>
            <h2 className='catalog-title'>Everything is grouped for faster browsing.</h2>
            <p className='catalog-text'>The homepage now leads with the same soft glass cards, gradient accents, and cleaner spacing used throughout checkout and product details.</p>

            <div className='hero-stats' style={{ marginTop: '1.25rem' }}>
              <div className='hero-stat'>
                <span>Premium UI</span>
                <strong>Unified</strong>
              </div>
              <div className='hero-stat'>
                <span>Shopping flow</span>
                <strong>Streamlined</strong>
              </div>
              <div className='hero-stat'>
                <span>Checkout</span>
                <strong>Persistent</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Products />
    </main>
  )
}

export default Home
