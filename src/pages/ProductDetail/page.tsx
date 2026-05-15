import { useState } from 'react'
import { Link } from 'react-router-dom'
import { showToast } from '../../components/Navbar/page'

const images = [
  '/images/collection_women.png',
  '/images/hero_banner.png',
  '/images/collection_men.png',
]

const sizes = ['XS', 'S', 'M', 'L', 'XL']
const colors = [
  { name: 'Sand Beige', hex: '#e8dcc8' },
  { name: 'Ivory White', hex: '#f4f2ee' },
  { name: 'Slate Grey', hex: '#6b6b6b' },
  { name: 'Deep Black', hex: '#1a1a1a' },
]

function addToCart(item: { id: string; name: string; price: number; size: string; color: string; qty: number }) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  const index = cart.findIndex((c: { id: string; size: string }) => c.id === item.id && c.size === item.size)
  if (index > -1) cart[index].qty += item.qty
  else cart.push(item)
  localStorage.setItem('cart', JSON.stringify(cart))
  window.dispatchEvent(new Event('cartUpdated'))
  showToast('Item added to cart')
}

export default function ProductDetail() {
  const [mainImg, setMainImg] = useState(images[0])
  const [selSize, setSelSize] = useState('M')
  const [selColor, setSelColor] = useState('Sand Beige')
  const [qty, setQty] = useState(1)

  const handleAddToCart = () => {
    addToCart({ id: 'p1', name: 'Linen Oversized Blazer', price: 8500, size: selSize, color: selColor, qty })
  }

  return (
    <main className="max-w-7xl mx-auto py-24 md:py-32 px-6">
      <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted mb-12">
        <Link to="/" className="hover:text-brand-gold">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-brand-gold">Shop</Link>
        <span>/</span>
        <Link to="/products?cat=women" className="hover:text-brand-gold">Women</Link>
        <span>/</span>
        <span className="text-text-primary">Linen Oversized Blazer</span>
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
        {/* IMAGES */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-brand-secondary aspect-[4/5] overflow-hidden shadow-sm">
            <img src={mainImg} alt="Linen Oversized Blazer" className="w-full h-full object-cover transition-all duration-700 hover:scale-105" />
          </div>
          <div className="flex gap-4">
            {images.map((img, i) => (
              <div
                key={i}
                className={`w-24 h-32 cursor-pointer bg-brand-secondary border-2 transition-all ${mainImg === img ? 'border-brand-gold' : 'border-transparent opacity-60 hover:opacity-100'}`}
                onClick={() => setMainImg(img)}
              >
                <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* DETAILS */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-6">
            <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase">Women · New Arrival</h4>
            <h1 className="font-serif text-4xl md:text-6xl text-text-primary leading-tight">Linen Oversized Blazer</h1>
            <div className="flex items-center gap-6">
              <span className="font-serif text-3xl text-text-primary tracking-wider">PKR 8,500</span>
              <span className="text-[9px] font-bold tracking-[0.2em] uppercase px-3 py-1 bg-green-status/10 text-green-status border border-green-status/20">In Stock</span>
            </div>
          </div>

          <div className="h-px bg-border-muted"></div>

          <p className="text-text-secondary text-sm md:text-base leading-relaxed italic">
            A relaxed, oversized blazer in 100% pure linen. Perfect for layering over tailored pieces or wearing as statement outerwear. Features single-button closure, patch pockets, and a fully lined interior.
          </p>

          {/* COLOR */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Colour: <span className="text-text-primary font-bold italic ml-2">{selColor}</span></h4>
            <div className="flex gap-4">
              {colors.map(c => (
                <div key={c.name}
                  className={`w-10 h-10 rounded-full cursor-pointer border-2 transition-all p-0.5 ${selColor === c.name ? 'border-brand-gold scale-110 shadow-md' : 'border-border-muted hover:border-brand-gold'}`}
                  title={c.name}
                  onClick={() => setSelColor(c.name)}
                >
                  <div className="w-full h-full rounded-full" style={{ background: c.hex }}></div>
                </div>
              ))}
            </div>
          </div>

          {/* SIZE */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Size: <span className="text-text-primary font-bold italic ml-2">{selSize}</span></h4>
              <a href="#" className="text-[10px] font-bold tracking-widest uppercase text-brand-gold border-b border-brand-gold hover:text-brand-contrast hover:border-brand-contrast transition-all">Size Guide ↗</a>
            </div>
            <div className="flex flex-wrap gap-3">
              {sizes.map(s => (
                <button key={s} type="button"
                  className={`w-14 h-14 flex items-center justify-center text-xs font-bold tracking-widest uppercase border transition-all
                    ${selSize === s ? 'bg-brand-primary text-white border-brand-primary shadow-lg' : 'bg-white text-text-secondary border-border-muted hover:border-brand-gold'}
                  `}
                  onClick={() => setSelSize(s)}>
                  {s}
                </button>
              ))}
              <button type="button" className="w-14 h-14 flex items-center justify-center text-xs font-bold tracking-widest uppercase border border-border-muted bg-brand-secondary text-text-muted/30 cursor-not-allowed" disabled>XXL</button>
            </div>
          </div>

          {/* QUANTITY */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Quantity</h4>
            <div className="inline-flex items-center border border-border-muted bg-white">
              <button className="px-6 py-4 hover:bg-brand-secondary transition-colors text-lg" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <input className="w-16 text-center text-sm font-bold outline-none" type="number" value={qty} min={1} readOnly />
              <button className="px-6 py-4 hover:bg-brand-secondary transition-colors text-lg" onClick={() => setQty(q => q + 1)}>+</button>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-6">
            <button
              className="flex-grow bg-brand-primary text-white py-6 font-bold text-xs tracking-[0.3em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-xl"
              type="button"
              onClick={handleAddToCart}
            >
              Add to Bag 🛍
            </button>
            <button
              className="w-16 h-16 border border-border-muted flex items-center justify-center text-xl hover:bg-brand-secondary transition-colors"
              type="button"
              onClick={() => showToast('Added to wishlist ♥')}
            >
              ♥
            </button>
          </div>

          {/* DETAILS CARD */}
          <div className="bg-brand-secondary p-8 border border-border-muted space-y-6">
            <h4 className="text-[10px] font-bold tracking-widest uppercase text-text-primary border-b border-border-muted pb-4">Product Details</h4>
            <ul className="space-y-4">
              {[
                '100% Pure Linen',
                'Fully lined interior',
                'Single-button closure with patch pockets',
                'Dry clean recommended',
                'Made in Portugal',
              ].map(d => (
                <li key={d} className="flex items-center gap-4 text-xs text-text-secondary italic">
                  <span className="text-brand-gold">✦</span> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="mt-48 flex flex-col md:flex-row justify-between items-end gap-6 mb-16 border-b border-border-muted pb-8">
        <div>
          <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-2">You May Also Like</h4>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-text-primary">Related Products</h2>
        </div>
        <Link to="/products" className="text-brand-contrast font-semibold tracking-widest uppercase text-[10px] border-b border-brand-contrast pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
        {[
          { name: 'Silk Wrap Midi Dress', price: '11,900', img: '/images/collection_women.png' },
          { name: 'Linen Wide Trousers', price: '4,800', img: '/images/hero_banner.png' },
          { name: 'Cashmere Turtleneck', price: '5,200', img: '/images/collection_women.png' },
        ].map((p, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="relative overflow-hidden mb-6 aspect-[3/4] bg-brand-secondary">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="text-center">
              <h4 className="text-brand-gold font-sans text-[10px] font-bold tracking-[0.2em] uppercase mb-2">Women</h4>
              <h3 className="font-serif text-lg text-text-primary mb-2 uppercase tracking-wide group-hover:text-brand-gold transition-colors">{p.name}</h3>
              <p className="text-text-muted font-sans text-sm tracking-widest uppercase">PKR {p.price}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
