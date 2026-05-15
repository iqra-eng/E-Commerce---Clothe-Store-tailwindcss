import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar/page'
import Footer from './components/Footer/page'
import Login from './pages/Login/page'
import Signup from './pages/Signup/page'
import Dashboard from './pages/Dashboard/page'
import Services from './pages/Services/page'
import Contact from './pages/Contact/page'
import Cart from './pages/Cart/page'
import Orders from './pages/Orders/page'
import Products from './pages/Products/page'
import ProductDetail from './pages/ProductDetail/page'

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <img src="/images/hero_banner.png" alt="LUXE Spring Collection" />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h4 className="gold-text">SS 2026 COLLECTION</h4>
          <h1>Wear the<br /><em>Silence</em></h1>
          <p>Minimalist essentials crafted for those who let their presence speak.</p>
          <div className="flex-center">
            <Link to="/products"><button className="lg-button">Shop Women</button></Link>
            <Link to="/products?cat=men"><button className="lg-button border-button">Shop Men</button></Link>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="page">

        {/* FEATURED COLLECTIONS */}
        <div className="section-header">
          <div>
            <h4>Curated for You</h4>
            <h2>Featured Collections</h2>
          </div>
          <Link to="/products" className="link-button">View All →</Link>
        </div>

        <div className="card-container">
          <div className="card">
            <img src="/images/collection_women.png" alt="Women's Collection" />
            <div>
              <h4>Women</h4>
              <h3>Effortless Chic</h3>
              <p>Tailored silhouettes and fluid fabrics for the modern woman.</p>
              <Link to="/products?cat=women">Shop Women →</Link>
            </div>
          </div>
          <div className="card">
            <img src="/images/collection_men.png" alt="Men's Collection" />
            <div>
              <h4>Men</h4>
              <h3>Sharp Minimalism</h3>
              <p>Refined cuts and premium textiles for understated confidence.</p>
              <Link to="/products?cat=men">Shop Men →</Link>
            </div>
          </div>
          <div className="card">
            <img src="/images/hero_banner.png" alt="New Arrivals" />
            <div>
              <h4>New In</h4>
              <h3>Latest Arrivals</h3>
              <p>Fresh styles added weekly — be the first to wear them.</p>
              <Link to="/products?cat=new">What's New →</Link>
            </div>
          </div>
        </div>

        {/* BANNER STRIP */}
        <div className="banner-strip">
          <span>FREE SHIPPING OVER PKR 5,000</span>
          <span className="sep">|</span>
          <span>EASY 30-DAY RETURNS</span>
          <span className="sep">|</span>
          <span>AUTHENTIC QUALITY GUARANTEED</span>
        </div>

        {/* NEW ARRIVALS */}
        <div className="section-header mt-48">
          <div>
            <h4>Just Landed</h4>
            <h2>New Arrivals</h2>
          </div>
          <Link to="/products?cat=new" className="link-button">See All →</Link>
        </div>

        <div className="card-container">
          <div className="card small-card center-text">
            <img src="/images/collection_women.png" alt="Linen Blazer" />
            <div>
              <h4>Women</h4>
              <h3>Linen Oversized Blazer</h3>
              <p>PKR 8,500</p>
              <Link to="/product-detail">Quick View</Link>
            </div>
          </div>
          <div className="card small-card center-text">
            <img src="/images/collection_men.png" alt="Wool Coat" />
            <div>
              <h4>Men</h4>
              <h3>Wool Blend Overcoat</h3>
              <p>PKR 14,200</p>
              <Link to="/product-detail">Quick View</Link>
            </div>
          </div>
          <div className="card small-card center-text">
            <img src="/images/hero_banner.png" alt="Silk Dress" />
            <div>
              <h4>Women</h4>
              <h3>Silk Wrap Midi Dress</h3>
              <p>PKR 11,900</p>
              <Link to="/product-detail">Quick View</Link>
            </div>
          </div>
          <div className="card small-card center-text">
            <img src="/images/collection_men.png" alt="Chinos" />
            <div>
              <h4>Men</h4>
              <h3>Slim Tapered Chinos</h3>
              <p>PKR 6,800</p>
              <Link to="/product-detail">Quick View</Link>
            </div>
          </div>
        </div>

        {/* WHY LUXE */}
        <div className="section-header mt-64">
          <div>
            <h4>Our Promise</h4>
            <h2>Why Choose LUXE</h2>
          </div>
        </div>

        <div className="card-container">
          <div className="card small-card center-text">
            <div className="feature-body">
              <div className="icon-big">✦</div>
              <h3>Premium Fabric</h3>
              <p>Hand-selected natural and sustainable fabrics from global mills.</p>
            </div>
          </div>
          <div className="card small-card center-text">
            <div className="feature-body">
              <div className="icon-big">↩</div>
              <h3>Easy Returns</h3>
              <p>Free 30-day returns with no questions asked, ever.</p>
            </div>
          </div>
          <div className="card small-card center-text">
            <div className="feature-body">
              <div className="icon-big">⚡</div>
              <h3>Fast Delivery</h3>
              <p>Same-day dispatch for orders placed before 2pm.</p>
            </div>
          </div>
          <div className="card small-card center-text">
            <div className="feature-body">
              <div className="icon-big">◎</div>
              <h3>Authentic Quality</h3>
              <p>Every piece is quality-checked before leaving our warehouse.</p>
            </div>
          </div>
        </div>

      </main>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product-detail" element={<ProductDetail />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
