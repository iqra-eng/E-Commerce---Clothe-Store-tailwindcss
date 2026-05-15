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
    <main className="page">
      <p className="breadcrumb">
        <Link to="/">Home</Link> &nbsp;/&nbsp;
        <Link to="/products">Shop</Link> &nbsp;/&nbsp;
        <Link to="/products?cat=women">Women</Link> &nbsp;/&nbsp;
        <span>Linen Oversized Blazer</span>
      </p>

      <div className="split-layout-wide">
        {/* IMAGES */}
        <div className="pd-images-col">
          <img src={mainImg} alt="Linen Oversized Blazer" id="main-image" className="pd-main-img" />
          <div className="pd-thumbs">
            {images.map((img, i) => (
              <img key={i} src={img} alt={`View ${i + 1}`}
                className={`pd-thumb${mainImg === img ? ' pd-thumb-active' : ''}`}
                onClick={() => setMainImg(img)} />
            ))}
          </div>
        </div>

        {/* DETAILS */}
        <div className="pd-info-col">
          <div>
            <h4 className="pd-category-tag">Women · New Arrival</h4>
            <h1 className="pd-title">Linen Oversized Blazer</h1>
            <div className="pd-price-row">
              <span className="pd-price">PKR 8,500</span>
              <span className="badge badge-success">In Stock</span>
            </div>
          </div>

          <div className="divider"></div>

          <p>A relaxed, oversized blazer in 100% pure linen. Perfect for layering over tailored pieces or wearing as statement outerwear. Features single-button closure, patch pockets, and a fully lined interior.</p>

          {/* COLOR */}
          <div>
            <h4>Colour: <span className="color-label-inline">{selColor}</span></h4>
            <div className="color-swatches">
              {colors.map(c => (
                <div key={c.name}
                  className={`color-swatch${selColor === c.name ? ' color-swatch-active' : ''}`}
                  style={{ background: c.hex }}
                  title={c.name}
                  onClick={() => setSelColor(c.name)}
                />
              ))}
            </div>
          </div>

          {/* SIZE */}
          <div>
            <h4>Size: <span className="size-label-inline">{selSize}</span></h4>
            <div className="size-btns">
              {sizes.map(s => (
                <button key={s} type="button"
                  className={`tiny-button${selSize === s ? ' size-btn-active' : ' border-button'}`}
                  onClick={() => setSelSize(s)}>
                  {s}
                </button>
              ))}
              <button type="button" className="border-button tiny-button size-btn-disabled" disabled>XXL</button>
            </div>
            <p className="size-guide-link"><a href="#">Size Guide ↗</a></p>
          </div>

          {/* QUANTITY */}
          <div>
            <h4>Quantity</h4>
            <div className="qty-control-lg">
              <button className="qty-minus border-button" type="button" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <input className="qty-input" type="number" value={qty} min={1} readOnly />
              <button className="qty-plus border-button" type="button" onClick={() => setQty(q => q + 1)}>+</button>
            </div>
          </div>

          {/* CTA */}
          <div className="pd-cta-row">
            <button className="lg-button btn-add-to-cart" type="button" onClick={handleAddToCart}>Add to Cart 🛍</button>
            <button className="lg-button border-button" type="button" onClick={() => showToast('Added to wishlist ♥')}>♥</button>
          </div>

          {/* DETAILS CARD */}
          <div className="pd-details-card">
            <h4>Product Details</h4>
            <div className="pd-details-list">
              <p>✓ &nbsp;100% Pure Linen</p>
              <p>✓ &nbsp;Fully lined interior</p>
              <p>✓ &nbsp;Single-button closure with patch pockets</p>
              <p>✓ &nbsp;Dry clean recommended</p>
              <p>✓ &nbsp;Made in Portugal</p>
            </div>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="section-header related-section-header">
        <div><h4>You May Also Like</h4><h2>Related Products</h2></div>
        <Link to="/products" className="link-button">View All →</Link>
      </div>
      <div className="card-container">
        <div className="card related-card">
          <img src="/images/collection_women.png" alt="Silk Wrap Dress" />
          <div><h4>Women</h4><h3>Silk Wrap Midi Dress</h3><p>PKR 11,900</p><Link to="/product-detail">View</Link></div>
        </div>
        <div className="card related-card">
          <img src="/images/hero_banner.png" alt="Linen Trousers" />
          <div><h4>Women</h4><h3>Linen Wide Trousers</h3><p>PKR 4,800</p><Link to="/product-detail">View</Link></div>
        </div>
        <div className="card related-card">
          <img src="/images/collection_women.png" alt="Cashmere" />
          <div><h4>Women</h4><h3>Cashmere Turtleneck</h3><p>PKR 5,200</p><Link to="/product-detail">View</Link></div>
        </div>
      </div>
    </main>
  )
}
