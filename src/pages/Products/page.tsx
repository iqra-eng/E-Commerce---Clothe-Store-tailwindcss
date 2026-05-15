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
    <main className="page">
      <div className="products-page-header">
        <h4>Browse</h4>
        <h1>All Products</h1>
      </div>

      {/* FILTER PANEL */}
      <div className="filter-panel">
        <div className="select-container">
          <label className="filter-label">Category</label>
          <select value={catFilter} onChange={e => setCatFilter(e.target.value)}>
            <option value="">All</option>
            <option value="women">Women</option>
            <option value="men">Men</option>
            <option value="new">New Arrivals</option>
            <option value="sale">Sale</option>
          </select>
        </div>
        <div className="select-container">
          <label className="filter-label">Sort By</label>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
        <div className="select-container">
          <label className="filter-label">Size</label>
          <select>
            <option value="">All Sizes</option>
            <option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>XXL</option>
          </select>
        </div>
        <div className="filter-count-wrap">
          <span className="filter-count">Showing {filtered.length} products</span>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div className="card-container">
        {filtered.map(product => (
          <div className="card product-card" key={product.id}>
            <img src={product.img} alt={product.name} />
            <div>
              <h4>{product.tag}</h4>
              <h3>{product.name}</h3>
              {product.originalPrice ? (
                <p>
                  <span className="price-original">PKR {product.originalPrice.toLocaleString()}</span>
                  &nbsp;<strong className="price-sale">PKR {product.price.toLocaleString()}</strong>
                </p>
              ) : (
                <p className="product-price">PKR {product.price.toLocaleString()}</p>
              )}
              <div className="product-card-actions">
                <Link to="/product-detail" className="link-button link-btn-sm">View</Link>
                <button className="tiny-button" type="button"
                  onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, size: 'M' })}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* LOAD MORE */}
      <div className="load-more-wrap">
        <button className="border-button" type="button" onClick={() => showToast('Loading more products…')}>
          Load More Products
        </button>
      </div>
    </main>
  )
}
