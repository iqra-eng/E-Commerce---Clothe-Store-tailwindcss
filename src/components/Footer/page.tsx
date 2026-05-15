import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-text-secondary mt-32 px-6 md:px-20 pt-20 pb-10 transition-colors duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        <div className="space-y-6">
          <h1 className="font-serif text-3xl font-bold tracking-[0.2em] text-text-primary">LUXE</h1>
          <p className="text-text-muted text-sm leading-relaxed max-w-xs">
            Premium fashion for the modern wardrobe. Minimalist, sustainable, timeless.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-brand-gold mb-2">Shop</h2>
          <Link to="/products?cat=women" className="text-sm hover:text-brand-gold transition-colors">Women</Link>
          <Link to="/products?cat=men" className="text-sm hover:text-brand-gold transition-colors">Men</Link>
          <Link to="/products?cat=new" className="text-sm hover:text-brand-gold transition-colors">New Arrivals</Link>
          <Link to="/products?cat=sale" className="text-sm text-brand-gold hover:underline">Sale</Link>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-brand-gold mb-2">Account</h2>
          <Link to="/login" className="text-sm hover:text-brand-gold transition-colors">Login</Link>
          <Link to="/signup" className="text-sm hover:text-brand-gold transition-colors">Sign Up</Link>
          <Link to="/profile" className="text-sm hover:text-brand-gold transition-colors">Profile</Link>
          <Link to="/dashboard" className="text-sm hover:text-brand-gold transition-colors">Dashboard</Link>
          <Link to="/orders" className="text-sm hover:text-brand-gold transition-colors">My Orders</Link>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-brand-gold mb-2">Help</h2>
          <Link to="/contact" className="text-sm hover:text-brand-gold transition-colors">Contact Us</Link>
          <Link to="/about" className="text-sm hover:text-brand-gold transition-colors">About Us</Link>
          <Link to="/reviews" className="text-sm hover:text-brand-gold transition-colors">Reviews</Link>
          <a href="#" className="text-sm hover:text-brand-gold transition-colors">Shipping Policy</a>
          <a href="#" className="text-sm hover:text-brand-gold transition-colors">Return Policy</a>
        </div>
      </div>
      <div className="border-t border-border-muted pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted">
        <p>© 2026 LUXE. All rights reserved.</p>
        <p>Made with ♥ in Pakistan</p>
      </div>
    </footer>
  )
}
