import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { showToast } from '../../components/Navbar/page'

interface Product {
  id: string
  name: string
  category: string
  price: number
  originalPrice?: number
  tag: string
  img: string
}

const allProducts: Product[] = [
  { id: 'p1', name: 'Linen Oversized Blazer', category: 'women', price: 8500, tag: 'Women · New', img: '/images/collection_women.png' },
  { id: 'p2', name: 'Wool Blend Overcoat', category: 'men', price: 14200, tag: 'Men · New', img: '/images/collection_men.png' },
  { id: 'p3', name: 'Silk Wrap Midi Dress', category: 'women', price: 11900, tag: 'Women', img: '/images/hero_banner.png' },
  { id: 'p4', name: 'Slim Tapered Chinos', category: 'men', price: 6800, tag: 'Men', img: '/images/collection_men.png' },
  { id: 'p5', name: 'Cashmere Turtleneck', category: 'women', price: 5200, originalPrice: 9500, tag: 'Women · Sale', img: '/images/collection_women.png' },
  { id: 'p6', name: 'Oxford Button Shirt', category: 'men', price: 7400, tag: 'Men', img: '/images/collection_men.png' },
  { id: 'p7', name: 'Linen Wide Trousers', category: 'women', price: 4800, originalPrice: 7200, tag: 'Women · Sale', img: '/images/hero_banner.png' },
  { id: 'p8', name: 'Leather Biker Jacket', category: 'men', price: 18500, tag: 'Men · New', img: '/images/collection_men.png' },
]

function addToCart(item: { id: string; name: string; price: number; size: string }) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  const index = cart.findIndex((c: { id: string; size: string }) => c.id === item.id && c.size === item.size)
  if (index > -1) cart[index].qty += 1
  else cart.push({ ...item, qty: 1 })
  localStorage.setItem('cart', JSON.stringify(cart))
  window.dispatchEvent(new Event('cartUpdated'))
  showToast('Item added to cart')
}

export default function Products() {
  const [searchParams] = useSearchParams()
  const [catFilter, setCatFilter] = useState('')
  const [sortBy, setSortBy] = useState('featured')

  useEffect(() => {
    const cat = searchParams.get('cat') || ''
    setCatFilter(cat)
  }, [searchParams])

  const filtered = allProducts
    .filter(p => !catFilter || p.category === catFilter || (catFilter === 'new' && p.tag.includes('New')) || (catFilter === 'sale' && p.tag.includes('Sale')))
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      return 0
    })

  return (
    <main className="max-w-7xl mx-auto py-24 md:py-32 px-6">
      <div className="mb-20 text-center">
        <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-4">Browse</h4>
        <h1 className="font-serif text-5xl md:text-7xl font-light text-text-primary">All Products</h1>
      </div>

      {/* FILTER PANEL */}
      <div className="flex flex-wrap items-center justify-center gap-8 mb-20 bg-brand-secondary p-8 md:p-12 border border-border-muted">
        <div className="flex flex-col gap-2 min-w-[160px]">
          <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Category</label>
          <select 
            value={catFilter} 
            onChange={e => setCatFilter(e.target.value)}
            className="bg-white border border-border-secondary px-4 py-3 text-xs font-bold tracking-widest uppercase outline-none focus:border-brand-gold transition-all"
          >
            <option value="">All</option>
            <option value="women">Women</option>
            <option value="men">Men</option>
            <option value="new">New Arrivals</option>
            <option value="sale">Sale</option>
          </select>
        </div>
        <div className="flex flex-col gap-2 min-w-[160px]">
          <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Sort By</label>
          <select 
            value={sortBy} 
            onChange={e => setSortBy(e.target.value)}
            className="bg-white border border-border-secondary px-4 py-3 text-xs font-bold tracking-widest uppercase outline-none focus:border-brand-gold transition-all"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
        <div className="flex flex-col gap-2 min-w-[160px]">
          <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Size</label>
          <select className="bg-white border border-border-secondary px-4 py-3 text-xs font-bold tracking-widest uppercase outline-none focus:border-brand-gold transition-all">
            <option value="">All Sizes</option>
            <option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>XXL</option>
          </select>
        </div>
        <div className="flex items-end h-full">
          <span className="text-[10px] font-bold tracking-widest uppercase text-brand-gold italic">
            Showing {filtered.length} products
          </span>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {filtered.map(product => (
          <div className="group cursor-pointer" key={product.id}>
            <div className="relative overflow-hidden mb-6 aspect-[3/4] bg-brand-secondary shadow-sm hover:shadow-xl transition-all duration-700">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-[8px] font-bold tracking-[0.2em] uppercase shadow-sm">
                {product.tag}
              </div>
              <button 
                className="absolute inset-x-0 bottom-0 bg-brand-primary text-white py-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 font-bold text-[10px] tracking-[0.2em] uppercase"
                onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, size: 'M' })}
              >
                Add to Bag
              </button>
            </div>
            <div className="text-center">
              <h3 className="font-serif text-lg text-text-primary mb-2 group-hover:text-brand-gold transition-colors">{product.name}</h3>
              {product.originalPrice ? (
                <div className="flex justify-center items-center gap-3">
                  <span className="text-text-muted line-through text-xs italic">PKR {product.originalPrice.toLocaleString()}</span>
                  <strong className="text-brand-gold font-sans text-sm tracking-widest uppercase">PKR {product.price.toLocaleString()}</strong>
                </div>
              ) : (
                <p className="text-text-muted font-sans text-sm tracking-widest uppercase">PKR {product.price.toLocaleString()}</p>
              )}
              <div className="mt-6 flex justify-center gap-4">
                <Link to="/product-detail" className="text-[10px] font-bold tracking-widest uppercase text-text-secondary border-b border-border-muted hover:border-brand-gold transition-all">
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* LOAD MORE */}
      <div className="mt-32 text-center">
        <button 
          className="px-12 py-5 bg-transparent border border-brand-contrast text-brand-contrast hover:bg-brand-primary hover:text-white transition-all duration-500 font-bold tracking-[0.2em] uppercase text-[10px]"
          onClick={() => showToast('Loading more products…')}
        >
          Load More Designs
        </button>
      </div>
    </main>
  )
}
