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
    <main className="max-w-7xl mx-auto py-24 md:py-32 px-6">
      <div className="mb-20">
        <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-4 text-center">Review & Checkout</h4>
        <h1 className="font-serif text-5xl md:text-7xl font-light text-text-primary text-center">Shopping Bag</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* CART ITEMS */}
        <div className="lg:col-span-2 space-y-12">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border-muted">
                  <th className="pb-6 text-left text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted">Product</th>
                  <th className="pb-6 text-center text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted">Size</th>
                  <th className="pb-6 text-center text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted">Price</th>
                  <th className="pb-6 text-center text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted">Qty</th>
                  <th className="pb-6 text-right text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border-b border-border-muted group">
                    <td className="py-10">
                      <div className="flex items-center gap-6">
                        <div className="w-24 h-32 bg-brand-secondary overflow-hidden">
                          <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-serif text-lg text-text-primary uppercase tracking-wide">{item.name}</h3>
                          <button 
                            className="text-[10px] font-bold tracking-widest uppercase text-brand-gold hover:text-brand-primary transition-colors"
                            onClick={() => removeItem(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="py-10 text-center font-sans text-sm text-text-secondary">{item.size}</td>
                    <td className="py-10 text-center font-sans text-sm text-text-secondary">PKR {item.price.toLocaleString()}</td>
                    <td className="py-10 text-center">
                      <div className="inline-flex items-center border border-border-muted bg-white">
                        <button className="px-3 py-1 hover:bg-brand-secondary transition-colors" onClick={() => updateQty(item.id, -1)}>−</button>
                        <span className="w-10 text-center text-xs font-bold">{item.qty}</span>
                        <button className="px-3 py-1 hover:bg-brand-secondary transition-colors" onClick={() => updateQty(item.id, 1)}>+</button>
                      </div>
                    </td>
                    <td className="py-10 text-right font-sans text-sm font-bold text-text-primary">PKR {(item.price * item.qty).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-between items-center pt-8 border-t border-border-muted">
            <Link to="/products" className="text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold transition-all border-b border-border-muted pb-1">
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-brand-secondary p-10 md:p-12 border border-border-muted h-fit space-y-10">
          <h3 className="font-serif text-2xl text-text-primary border-b border-border-muted pb-6">Order Summary</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between text-xs font-bold tracking-widest uppercase text-text-muted">
              <span>Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
              <span>PKR {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xs font-bold tracking-widest uppercase text-green-status">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-xs font-bold tracking-widest uppercase text-brand-gold">
              <span>Seasonal Discount</span>
              <span>– PKR {discount.toLocaleString()}</span>
            </div>
          </div>

          <div className="border-t border-border-muted pt-8 flex justify-between items-end">
            <div>
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted mb-1">Total Amount</h4>
              <h2 className="font-serif text-3xl text-text-primary uppercase tracking-wider">PKR {total.toLocaleString()}</h2>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="Promo code" 
                value={promo} 
                onChange={e => setPromo(e.target.value)}
                className="flex-grow bg-white border border-border-secondary px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all"
              />
              <button className="px-6 py-3 bg-brand-primary text-white text-[10px] font-bold tracking-widest uppercase hover:bg-brand-gold transition-all" onClick={applyPromo}>
                Apply
              </button>
            </div>
            <button className="w-full bg-brand-primary text-white py-5 font-bold text-xs tracking-[0.3em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-xl" onClick={() => showToast('Proceeding to checkout…')}>
              Checkout →
            </button>
            <p className="text-center text-[10px] font-bold tracking-[0.1em] uppercase text-text-muted flex items-center justify-center gap-2">
              🔒 SECURE SSL CHECKOUT · FREE 30-DAY RETURNS
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
