import { useState } from 'react'
import { Link } from 'react-router-dom'
import { showToast } from '../../components/Navbar/page'

interface Order {
  id: string
  date: string
  products: string
  total: string
  payment: string
  status: string
  badgeClass: string
}

const allOrders: Order[] = [
  { id: '#LX-00241', date: '28 Apr 2026', products: 'Linen Blazer, Silk Scarf', total: 'PKR 12,400', payment: 'Card', status: 'Processing', badgeClass: 'badge-warning' },
  { id: '#LX-00238', date: '21 Apr 2026', products: 'Wool Blend Overcoat', total: 'PKR 14,200', payment: 'COD', status: 'Shipped', badgeClass: 'badge-info' },
  { id: '#LX-00229', date: '14 Apr 2026', products: 'Silk Wrap Dress, Trousers', total: 'PKR 19,700', payment: 'Card', status: 'Delivered', badgeClass: 'badge-success' },
  { id: '#LX-00215', date: '02 Apr 2026', products: 'Slim Tapered Chinos', total: 'PKR 6,800', payment: 'Card', status: 'Delivered', badgeClass: 'badge-success' },
  { id: '#LX-00199', date: '18 Mar 2026', products: 'Cashmere Turtleneck', total: 'PKR 9,500', payment: 'Card', status: 'Returned', badgeClass: 'badge-danger' },
  { id: '#LX-00187', date: '05 Mar 2026', products: 'Oxford Shirt × 2, Belt', total: 'PKR 18,300', payment: 'COD', status: 'Delivered', badgeClass: 'badge-success' },
  { id: '#LX-00172', date: '18 Feb 2026', products: 'Leather Biker Jacket', total: 'PKR 18,500', payment: 'Card', status: 'Cancelled', badgeClass: 'badge-muted' },
]

export default function Orders() {
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')

  const filtered = allOrders.filter(o => {
    const matchStatus = !statusFilter || o.status === statusFilter
    const matchSearch = !search || o.id.toLowerCase().includes(search.toLowerCase()) || o.products.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  const getActions = (order: Order) => {
    if (order.status === 'Processing') return (
      <>
        <button className="tiny-button" type="button" onClick={() => showToast('Order details opened')}>Details</button>
        <button className="tiny-button border-button" type="button" onClick={() => showToast('Order cancellation requested', 'error')}>Cancel</button>
      </>
    )
    if (order.status === 'Shipped') return (
      <>
        <button className="tiny-button" type="button" onClick={() => showToast('Tracking info opened')}>Track</button>
        <button className="tiny-button border-button" type="button" onClick={() => showToast('Support ticket created')}>Support</button>
      </>
    )
    if (order.status === 'Delivered') return (
      <>
        <button className="tiny-button" type="button" onClick={() => showToast('Leave a review')}>Review</button>
        <button className="tiny-button border-button" type="button" onClick={() => showToast('Reorder placed!')}>Reorder</button>
      </>
    )
    if (order.status === 'Returned') return (
      <button className="tiny-button" type="button" onClick={() => showToast('Refund status: Processed')}>Refund</button>
    )
    return (
      <button className="tiny-button border-button" type="button" onClick={() => showToast('Reorder placed!')}>Reorder</button>
    )
  }

  return (
    <main className="max-w-7xl mx-auto py-24 md:py-32 px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-20 pb-10 border-b border-border-muted">
        <div className="text-center md:text-left">
          <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-4">Account</h4>
          <h1 className="font-serif text-5xl text-text-primary mb-3">My Orders</h1>
        </div>
        <Link to="/dashboard" className="text-brand-contrast font-semibold tracking-widest uppercase text-[10px] border-b border-brand-contrast pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">
          ← Back to Dashboard
        </Link>
      </div>

      {/* FILTER BAR */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <select 
          value={statusFilter} 
          onChange={e => setStatusFilter(e.target.value)}
          className="bg-brand-secondary border border-border-muted px-6 py-4 text-[10px] font-bold tracking-widest uppercase outline-none focus:border-brand-gold transition-all appearance-none cursor-pointer"
        >
          <option value="">All Statuses</option>
          <option>Processing</option>
          <option>Shipped</option>
          <option>Delivered</option>
          <option>Returned</option>
          <option>Cancelled</option>
        </select>
        <select className="bg-brand-secondary border border-border-muted px-6 py-4 text-[10px] font-bold tracking-widest uppercase outline-none focus:border-brand-gold transition-all appearance-none cursor-pointer">
          <option>Last 3 months</option>
          <option>Last 6 months</option>
          <option>This Year</option>
          <option>All Time</option>
        </select>
        <input 
          type="text" 
          placeholder="Search order ID or product…" 
          value={search} 
          onChange={e => setSearch(e.target.value)}
          className="bg-brand-secondary border border-border-muted px-6 py-4 text-xs outline-none focus:border-brand-gold transition-all"
        />
      </div>

      {/* ORDERS TABLE */}
      <div className="overflow-x-auto mb-20 border border-border-muted bg-white shadow-sm">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-brand-primary text-white">
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Order ID</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Date</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Products</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Total</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Payment</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Status</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-muted">
            {filtered.map(order => (
              <tr key={order.id} className="hover:bg-brand-secondary transition-colors group">
                <td className="px-8 py-8 font-sans text-xs font-bold text-text-primary tracking-widest uppercase">{order.id}</td>
                <td className="px-8 py-8 font-sans text-xs text-text-muted italic">{order.date}</td>
                <td className="px-8 py-8 font-sans text-xs text-text-secondary max-w-[300px] break-words leading-relaxed">{order.products}</td>
                <td className="px-8 py-8 font-sans text-xs font-bold text-text-primary">{order.total}</td>
                <td className="px-8 py-8 font-sans text-xs text-text-muted">{order.payment}</td>
                <td className="px-8 py-8">
                  <span className={`text-[9px] font-bold tracking-widest uppercase px-3 py-1 bg-white border border-border-muted shadow-sm
                    ${order.status === 'Processing' ? 'text-amber-600' : ''}
                    ${order.status === 'Shipped' ? 'text-blue-600' : ''}
                    ${order.status === 'Delivered' ? 'text-green-status' : ''}
                    ${order.status === 'Returned' ? 'text-red-600' : ''}
                    ${order.status === 'Cancelled' ? 'text-text-muted' : ''}
                  `}>
                    {order.status}
                  </span>
                </td>
                <td className="px-8 py-8">
                  <div className="flex gap-4">
                    {order.status === 'Processing' && (
                      <>
                        <button className="text-[10px] font-bold tracking-widest uppercase text-brand-gold hover:text-brand-primary transition-colors border-b border-brand-gold" onClick={() => showToast('Order details opened')}>Details</button>
                        <button className="text-[10px] font-bold tracking-widest uppercase text-red-500 hover:text-red-700 transition-colors border-b border-red-500" onClick={() => showToast('Order cancellation requested', 'error')}>Cancel</button>
                      </>
                    )}
                    {order.status === 'Shipped' && (
                      <>
                        <button className="text-[10px] font-bold tracking-widest uppercase text-brand-gold hover:text-brand-primary transition-colors border-b border-brand-gold" onClick={() => showToast('Tracking info opened')}>Track</button>
                        <button className="text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-primary transition-colors border-b border-border-muted" onClick={() => showToast('Support ticket created')}>Support</button>
                      </>
                    )}
                    {order.status === 'Delivered' && (
                      <>
                        <button className="text-[10px] font-bold tracking-widest uppercase text-brand-gold hover:text-brand-primary transition-colors border-b border-brand-gold" onClick={() => showToast('Leave a review')}>Review</button>
                        <button className="text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-primary transition-colors border-b border-border-muted" onClick={() => showToast('Reorder placed!')}>Reorder</button>
                      </>
                    )}
                    {(order.status === 'Returned' || order.status === 'Cancelled') && (
                      <button className="text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-primary transition-colors border-b border-border-muted" onClick={() => showToast('Action performed!')}>Reorder</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center gap-4">
        {[1, 2, 3].map(p => (
          <button 
            key={p} 
            className={`w-10 h-10 flex items-center justify-center text-[10px] font-bold tracking-widest uppercase border transition-all
              ${p === 1 ? 'bg-brand-primary text-white border-brand-primary' : 'bg-white text-text-secondary border-border-muted hover:border-brand-gold'}
            `}
          >
            {p}
          </button>
        ))}
        <button className="px-6 h-10 flex items-center justify-center text-[10px] font-bold tracking-widest uppercase border border-border-muted hover:border-brand-gold bg-white text-text-secondary transition-all">
          Next →
        </button>
      </div>
    </main>
  )
}
