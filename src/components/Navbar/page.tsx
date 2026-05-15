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
  const [moreOpen, setMoreOpen] = useState(false)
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
  const closeMenu = () => { setMenuOpen(false); setMoreOpen(false); }

  return (
    <nav className="flex items-center justify-between sticky top-0 z-[1000] h-20 px-6 md:px-12 bg-bg-main/80 backdrop-blur-md border-b border-border-muted transition-all duration-300">
      
      {/* LEFT: LOGO */}
      <div className="flex-1 flex items-center">
        <Link to="/" onClick={closeMenu} className="font-serif text-2xl md:text-3xl font-bold tracking-[0.2em] uppercase text-text-primary">
          LUXE
        </Link>
      </div>

      {/* CENTER: PRIMARY LINKS */}
      <div className="hidden md:flex flex-[2] justify-center items-center gap-12">
        <Link to="/" className="text-[10px] font-bold tracking-[0.25em] uppercase text-text-secondary hover:text-brand-gold transition-colors">Home</Link>
        <div className="relative group">
          <Link to="/products" className="text-[10px] font-bold tracking-[0.25em] uppercase text-text-secondary hover:text-brand-gold transition-colors flex items-center gap-2">
            Shop <span className="text-[8px] opacity-50">▼</span>
          </Link>
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-56 bg-bg-card border border-border-muted shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 py-6 flex flex-col z-[100]">
            <Link to="/products?cat=women" className="px-8 py-3 text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold hover:bg-brand-secondary/50">Women's Collection</Link>
            <Link to="/products?cat=men" className="px-8 py-3 text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold hover:bg-brand-secondary/50">Men's Essentials</Link>
            <Link to="/products?cat=new" className="px-8 py-3 text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold hover:bg-brand-secondary/50">New Arrivals</Link>
            <div className="h-px bg-border-muted my-2 mx-8"></div>
            <Link to="/products?cat=sale" className="px-8 py-3 text-[10px] font-bold tracking-widest uppercase text-brand-gold hover:bg-brand-secondary/50">Seasonal Sale</Link>
          </div>
        </div>
        <Link to="/products" className="text-[10px] font-bold tracking-[0.25em] uppercase text-text-secondary hover:text-brand-gold transition-colors">Collections</Link>
        
        {/* MORE DROPDOWN */}
        <div className="relative group">
          <button className="text-[10px] font-bold tracking-[0.25em] uppercase text-text-secondary hover:text-brand-gold transition-colors flex items-center gap-2">
            More <span className="text-[8px] opacity-50">▼</span>
          </button>
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-56 bg-bg-card border border-border-muted shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 py-6 flex flex-col z-[100]">
            <Link to="/about" className="px-8 py-3 text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold hover:bg-brand-secondary/50">Our Story</Link>
            <Link to="/services" className="px-8 py-3 text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold hover:bg-brand-secondary/50">Services</Link>
            <Link to="/reviews" className="px-8 py-3 text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold hover:bg-brand-secondary/50">Client Reviews</Link>
            <Link to="/contact" className="px-8 py-3 text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold hover:bg-brand-secondary/50">Contact Us</Link>
            <div className="h-px bg-border-muted my-2 mx-8"></div>
            <Link to="/orders" className="px-8 py-3 text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold hover:bg-brand-secondary/50">Order History</Link>
            <Link to="/dashboard" className="px-8 py-3 text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold hover:bg-brand-secondary/50">Dashboard</Link>
          </div>
        </div>
      </div>

      {/* RIGHT: ACTIONS */}
      <div className="flex-1 flex items-center justify-end gap-4 md:gap-8">
        {/* THEME TOGGLE */}
        <button 
          onClick={toggleTheme}
          className="text-lg hover:scale-110 transition-transform"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>

        {/* CART */}
        <Link to="/cart" className="relative group">
          <span className="text-xl group-hover:scale-110 transition-transform inline-block">🛍</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-brand-gold text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] flex items-center justify-center animate-pulse">
              {cartCount}
            </span>
          )}
        </Link>

        {/* LOGIN BUTTON */}
        <Link to="/login" className="hidden sm:block">
          <button className="bg-brand-primary text-white px-8 py-3 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-lg border border-transparent hover:border-white/20">
            Login
          </button>
        </Link>

        {/* MOBILE TOGGLE */}
        <button 
          className="md:hidden flex flex-col gap-1.5 cursor-pointer z-[1100]" 
          onClick={() => setMenuOpen(o => !o)}
        >
          <span className={`w-6 h-0.5 bg-text-primary transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-text-primary transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-text-primary transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div className={`
        fixed inset-0 bg-bg-main z-[1000] flex flex-col p-12 transition-transform duration-700 md:hidden
        ${menuOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="flex flex-col gap-8 mt-20">
          <Link to="/" onClick={closeMenu} className="text-2xl font-serif tracking-widest text-text-primary border-b border-border-muted pb-4">Home</Link>
          <Link to="/products" onClick={closeMenu} className="text-2xl font-serif tracking-widest text-text-primary border-b border-border-muted pb-4">Shop</Link>
          <Link to="/products" onClick={closeMenu} className="text-2xl font-serif tracking-widest text-text-primary border-b border-border-muted pb-4">Collections</Link>
          <Link to="/about" onClick={closeMenu} className="text-xl font-serif tracking-widest text-text-secondary pt-4">Our Story</Link>
          <Link to="/contact" onClick={closeMenu} className="text-xl font-serif tracking-widest text-text-secondary">Contact</Link>
          <Link to="/login" onClick={closeMenu} className="mt-8 bg-brand-primary text-white py-5 text-center font-bold tracking-widest uppercase text-xs">Login</Link>
        </div>
      </div>

    </nav>
  )
}

export { showToast }
