import { useState } from 'react'
import { Link } from 'react-router-dom'
import { showToast } from '../../components/Navbar/page'

interface CartItem {
  id: string
  name: string
  img: string
  size: string
  price: number
  qty: number
}

const initialItems: CartItem[] = [
  { id: '1', name: 'Linen Oversized Blazer', img: '/images/collection_women.png', size: 'M', price: 8500, qty: 1 },
  { id: '2', name: 'Wool Blend Overcoat', img: '/images/collection_men.png', size: 'L', price: 14200, qty: 1 },
  { id: '3', name: 'Silk Wrap Midi Dress', img: '/images/collection_women.png', size: 'S', price: 11900, qty: 2 },
]

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>(initialItems)
  const [promo, setPromo] = useState('')

  const updateQty = (id: string, delta: number) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ))
  }

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id))
    showToast('Item removed from cart')
  }

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === 'LUXE10') showToast('Promo code applied! 10% off.')
    else showToast('Invalid promo code.', 'error')
  }

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const discount = 2000
  const total = subtotal - discount

  return (
    <main className="page">
      <div className="page-header">
        <h4>Review &amp; Checkout</h4>
        <h1>Shopping Cart</h1>
      </div>

      <div className="split-layout">
        {/* CART TABLE */}
        <div className="col-flex-2">
          <div className="table-container">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th><th>Size</th><th>Price</th><th>Qty</th><th>Subtotal</th><th>Remove</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id}>
                    <td>
                      <div className="cart-product-cell">
                        <img src={item.img} alt={item.name} />
                        <span>{item.name}</span>
                      </div>
                    </td>
                    <td>{item.size}</td>
                    <td>PKR {item.price.toLocaleString()}</td>
                    <td>
                      <div className="qty-control">
                        <button className="qty-minus border-button" type="button" onClick={() => updateQty(item.id, -1)}>−</button>
                        <input className="qty-input" type="number" value={item.qty} min={1} readOnly />
                        <button className="qty-plus border-button" type="button" onClick={() => updateQty(item.id, 1)}>+</button>
                      </div>
                    </td>
                    <td>PKR {(item.price * item.qty).toLocaleString()}</td>
                    <td>
                      <button className="tiny-button border-button btn-remove" type="button" onClick={() => removeItem(item.id)}>✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cart-actions">
            <Link to="/products"><button className="border-button sm-button" type="button">← Continue Shopping</button></Link>
            <button className="border-button sm-button" type="button" onClick={() => showToast('Cart updated')}>Update Cart</button>
          </div>
        </div>

        {/* ORDER SUMMARY */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="divider"></div>
          <div className="summary-rows">
            <div className="summary-row">
              <span className="summary-label">Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
              <span>PKR {subtotal.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Shipping</span>
              <span className="text-green">Free</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Discount</span>
              <span className="text-gold-val">– PKR {discount.toLocaleString()}</span>
            </div>
          </div>
          <div className="divider"></div>
          <div className="summary-total">
            <h3>Total</h3>
            <span className="price-display">PKR {total.toLocaleString()}</span>
          </div>
          <div className="promo-row">
            <input type="text" placeholder="Promo code" value={promo} onChange={e => setPromo(e.target.value)} />
            <button className="sm-button border-button" type="button" onClick={applyPromo}>Apply</button>
          </div>
          <button className="lg-button btn-full" type="button" onClick={() => showToast('Proceeding to checkout…')}>
            Checkout →
          </button>
          <p className="secure-note">🔒 Secure checkout · Free returns</p>
        </div>
      </div>
    </main>
  )
}
