const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Cart', href: '/cart' },
]

const supportLinks = [
  { label: 'Contact Us', href: '#' },
  { label: 'Return Policy', href: '#' },
  { label: 'Privacy Policy', href: '#' },
]

const socialLinks = [
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Twitter', href: '#' },
]

const Footer = () => {
  return (
    <footer className='site-footer'>
      <div className='site-footer-top'>
        <div className='container mx-auto px-4'>
          <div className='site-footer-card'>
            <div>
              <span className='footer-kicker'>Storefront experience</span>
              <h3 className='footer-title'>Built for smoother browsing, cleaner checkout, and a more premium feel.</h3>
              <p className='footer-text'>The same glass panels, gradient accents, and measured spacing now carry through the footer so the whole store feels intentional.</p>
            </div>

            <div className='footer-actions'>
              <a href='/products' className='primary-action'>Browse Products</a>
              <a href='/cart' className='secondary-action'>View Cart</a>
            </div>
          </div>
        </div>
      </div>

      <div className='container mx-auto px-4 py-10 relative'>
        <div className='grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]'>
          <div>
            <div className='site-brand' style={{ marginBottom: '1rem' }}>
              <span className='site-brand-mark'>SC</span>
              <span>Shopping Cart</span>
            </div>
            <p className='footer-text' style={{ maxWidth: '30rem' }}>
              A sharper storefront for assignment 7 250 with improved checkout, consistent styling, and a calmer visual hierarchy.
            </p>
          </div>

          <div>
            <h4 className='footer-heading'>Quick Links</h4>
            <ul className='footer-links'>
              {quickLinks.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className='footer-heading'>Support</h4>
            <ul className='footer-links'>
              {supportLinks.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className='footer-heading'>Follow</h4>
            <ul className='footer-links'>
              {socialLinks.map((link) => (
                <li key={link.label}><a href={link.href} target='_blank' rel='noreferrer'>{link.label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className='footer-bottom'>
          <p>
            Developed by <a href='https://ankitjha.vercel.app' target='_blank' rel='noreferrer'>Ankit Jha</a>
          </p>
          <p>© {new Date().getFullYear()} All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;