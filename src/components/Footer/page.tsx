import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div>
          <h1>LUXE</h1>
          <p>Premium fashion for the modern wardrobe. Minimalist, sustainable, timeless.</p>
        </div>
        <div>
          <h2>Shop</h2>
          <Link to="/products?cat=women">Women</Link>
          <Link to="/products?cat=men">Men</Link>
          <Link to="/products?cat=new">New Arrivals</Link>
          <Link to="/products?cat=sale">Sale</Link>
        </div>
        <div>
          <h2>Account</h2>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/orders">My Orders</Link>
        </div>
        <div>
          <h2>Help</h2>
          <Link to="/contact">Contact Us</Link>
          <Link to="/services">About Us</Link>
          <a href="#">Shipping Policy</a>
          <a href="#">Return Policy</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 LUXE. All rights reserved.</p>
        <p>Made with ♥ in Pakistan</p>
      </div>
    </footer>
  )
}
