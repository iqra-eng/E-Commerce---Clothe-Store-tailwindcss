import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function showToast(message: string, type: string = 'success') {
  let toast = document.getElementById('toast')
  if (!toast) {
    toast = document.createElement('div')
    toast.id = 'toast'
    Object.assign(toast.style, {
      position: 'fixed', bottom: '28px', right: '28px',
      background: type === 'error' ? '#c0392b' : '#1a1a1a',
      color: '#fff', padding: '12px 24px',
      borderRadius: '4px', fontSize: '0.82rem',
      letterSpacing: '0.06em', zIndex: '9999',
      boxShadow: '0 6px 24px rgba(0,0,0,0.2)',
      opacity: '0', transition: 'opacity 0.3s ease',
      fontFamily: 'Inter, sans-serif'
    })
    document.body.appendChild(toast)
  }
  toast.textContent = message
  toast.style.background = type === 'error' ? '#c0392b' : '#1a1a1a'
  toast.style.opacity = '1'
  setTimeout(() => { if (toast) toast.style.opacity = '0' }, 3000)
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [cartCount, setCartCount] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const updateCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      const total = cart.reduce((s: number, c: { qty: number }) => s + c.qty, 0)
      setCartCount(total)
    }
    updateCount()
    window.addEventListener('storage', updateCount)
    window.addEventListener('cartUpdated', updateCount)
    return () => {
      window.removeEventListener('storage', updateCount)
      window.removeEventListener('cartUpdated', updateCount)
    }
  }, [])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav>
      <Link to="/" onClick={closeMenu}>LUXE</Link>

      <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={menuOpen}
        onClick={() => setMenuOpen(o => !o)}>
        <span></span><span></span><span></span>
      </button>

      <ul className={menuOpen ? 'open' : ''}>
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li className="dropdown">
          <Link to="/products" onClick={closeMenu}>Shop ▾</Link>
          <div className="dropdown-menu">
            <Link to="/products?cat=women" onClick={closeMenu}>Women</Link>
            <Link to="/products?cat=men" onClick={closeMenu}>Men</Link>
            <Link to="/products?cat=new" onClick={closeMenu}>New Arrivals</Link>
            <Link to="/products?cat=sale" onClick={closeMenu}>Sale</Link>
          </div>
        </li>
        <li><Link to="/services" onClick={closeMenu}>About</Link></li>
        <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
        <li>
          <Link to="/cart" className="relative" onClick={closeMenu}>
            🛍 Cart
            <span id="cart-count" className="cart-badge"
              style={{ display: cartCount > 0 ? 'inline-flex' : 'none' }}>
              {cartCount}
            </span>
          </Link>
        </li>
        <li><Link to="/login" onClick={closeMenu}>Login</Link></li>
        <li><Link to="/dashboard" onClick={closeMenu}>Dashboard</Link></li>
        <li>
          <button id="theme-toggle" className="sm-button border-button" onClick={toggleTheme}>
            {theme === 'dark' ? '☀ Light' : '☾ Dark'}
          </button>
        </li>
      </ul>
    </nav>
  )
}

export { showToast }
