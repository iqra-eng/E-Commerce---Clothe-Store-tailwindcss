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
import About from './pages/About/page'
import Reviews from './pages/Reviews/page'
import Profile from './pages/Profile/page'

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-brand-primary">
        <img src="/images/hero_banner.png" alt="LUXE Spring Collection" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-primary/40"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <span className="inline-block text-brand-gold font-sans text-xs font-semibold tracking-[0.3em] uppercase mb-6 animate-fade-in">
            SS 2026 COLLECTION
          </span>
          <h1 className="text-white font-serif text-5xl md:text-8xl font-light tracking-[0.08em] mb-8 leading-tight">
            Wear the<br /><span className="italic">Silence</span>
          </h1>
          <p className="text-brand-accent/80 text-lg md:text-xl font-light tracking-wide mb-12 max-w-xl mx-auto leading-relaxed">
            Minimalist essentials crafted for those who let their presence speak.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/products">
              <button className="px-10 py-5 bg-white text-brand-primary hover:bg-brand-gold hover:text-white transition-all duration-500 font-semibold tracking-widest uppercase text-xs rounded-none">
                Shop Women
              </button>
            </Link>
            <Link to="/products?cat=men">
              <button className="px-10 py-5 bg-transparent border border-white text-white hover:bg-white hover:text-brand-primary transition-all duration-500 font-semibold tracking-widest uppercase text-xs rounded-none">
                Shop Men
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto py-24 md:py-32 px-6">

        {/* FEATURED COLLECTIONS */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 border-b border-border-muted pb-8">
          <div>
            <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-2">Curated for You</h4>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-text-primary">Featured Collections</h2>
          </div>
          <Link to="/products" className="text-brand-contrast font-semibold tracking-widest uppercase text-[10px] border-b border-brand-contrast pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">
            View All Collections →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden mb-6 aspect-[4/5]">
              <img src="/images/collection_women.png" alt="Women's Collection" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-all"></div>
            </div>
            <h4 className="text-brand-gold font-sans text-[10px] font-bold tracking-[0.2em] uppercase mb-2">Women</h4>
            <h3 className="font-serif text-2xl text-text-primary mb-3">Effortless Chic</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-6">Tailored silhouettes and fluid fabrics for the modern woman.</p>
            <Link to="/products?cat=women" className="text-text-primary font-bold text-[11px] tracking-widest uppercase border-b border-transparent hover:border-brand-gold transition-all">
              Shop Women →
            </Link>
          </div>

          <div className="group cursor-pointer">
            <div className="relative overflow-hidden mb-6 aspect-[4/5]">
              <img src="/images/collection_men.png" alt="Men's Collection" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-all"></div>
            </div>
            <h4 className="text-brand-gold font-sans text-[10px] font-bold tracking-[0.2em] uppercase mb-2">Men</h4>
            <h3 className="font-serif text-2xl text-text-primary mb-3">Sharp Minimalism</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-6">Refined cuts and premium textiles for understated confidence.</p>
            <Link to="/products?cat=men" className="text-text-primary font-bold text-[11px] tracking-widest uppercase border-b border-transparent hover:border-brand-gold transition-all">
              Shop Men →
            </Link>
          </div>

          <div className="group cursor-pointer">
            <div className="relative overflow-hidden mb-6 aspect-[4/5]">
              <img src="/images/hero_banner.png" alt="New Arrivals" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-all"></div>
            </div>
            <h4 className="text-brand-gold font-sans text-[10px] font-bold tracking-[0.2em] uppercase mb-2">New In</h4>
            <h3 className="font-serif text-2xl text-text-primary mb-3">Latest Arrivals</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-6">Fresh styles added weekly — be the first to wear them.</p>
            <Link to="/products?cat=new" className="text-text-primary font-bold text-[11px] tracking-widest uppercase border-b border-transparent hover:border-brand-gold transition-all">
              What's New →
            </Link>
          </div>
        </div>

        {/* BANNER STRIP */}
        <div className="mt-32 py-10 bg-brand-secondary border-y border-border-muted overflow-hidden whitespace-nowrap flex justify-center gap-16 md:gap-32">
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-text-muted flex items-center gap-4">
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
            FREE SHIPPING OVER PKR 5,000
          </span>
          <span className="hidden md:flex text-[10px] font-bold tracking-[0.25em] uppercase text-text-muted items-center gap-4">
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
            EASY 30-DAY RETURNS
          </span>
          <span className="hidden lg:flex text-[10px] font-bold tracking-[0.25em] uppercase text-text-muted items-center gap-4">
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
            AUTHENTIC QUALITY GUARANTEED
          </span>
        </div>

        {/* NEW ARRIVALS */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mt-32 mb-16 border-b border-border-muted pb-8">
          <div>
            <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-2">Just Landed</h4>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-text-primary">New Arrivals</h2>
          </div>
          <Link to="/products?cat=new" className="text-brand-contrast font-semibold tracking-widest uppercase text-[10px] border-b border-brand-contrast pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">
            See All New →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {[
            { id: 1, name: 'Linen Oversized Blazer', price: '8,500', cat: 'Women', img: '/images/collection_women.png' },
            { id: 2, name: 'Wool Blend Overcoat', price: '14,200', cat: 'Men', img: '/images/collection_men.png' },
            { id: 3, name: 'Silk Wrap Midi Dress', price: '11,900', cat: 'Women', img: '/images/hero_banner.png' },
            { id: 4, name: 'Slim Tapered Chinos', price: '6,800', cat: 'Men', img: '/images/collection_men.png' },
          ].map((dish) => (
            <div key={dish.id} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-6 aspect-[3/4] bg-brand-secondary">
                <img src={dish.img} alt={dish.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <button className="absolute bottom-0 left-0 right-0 bg-brand-primary text-white py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 font-bold text-[10px] tracking-widest uppercase">
                  Quick View
                </button>
              </div>
              <div className="text-center">
                <h4 className="text-brand-gold font-sans text-[10px] font-bold tracking-[0.2em] uppercase mb-2">{dish.cat}</h4>
                <h3 className="font-serif text-lg text-text-primary mb-2">{dish.name}</h3>
                <p className="text-text-muted font-sans text-sm tracking-widest">PKR {dish.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* WHY LUXE */}
        <div className="mt-48 mb-20 text-center">
          <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-2">Our Promise</h4>
          <h2 className="font-serif text-4xl md:text-6xl font-light text-text-primary">Why Choose LUXE</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: '✦', title: 'Premium Fabric', desc: 'Hand-selected natural and sustainable fabrics from global mills.' },
            { icon: '↩', title: 'Easy Returns', desc: 'Free 30-day returns with no questions asked, ever.' },
            { icon: '⚡', title: 'Fast Delivery', desc: 'Same-day dispatch for orders placed before 2pm.' },
            { icon: '◎', title: 'Authentic Quality', desc: 'Every piece is quality-checked before leaving our warehouse.' },
          ].map((v, i) => (
            <div key={i} className="text-center p-10 bg-bg-card border border-border-muted hover:border-brand-gold transition-all duration-500">
              <div className="text-4xl text-brand-gold mb-8">{v.icon}</div>
              <h3 className="font-serif text-xl text-text-primary mb-4 tracking-wide">{v.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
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
        <Route path="/about" element={<About />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
