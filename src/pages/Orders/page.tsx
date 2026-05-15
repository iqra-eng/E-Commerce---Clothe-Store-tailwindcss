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
    <main className="page">
      <div className="orders-page-header">
        <div><h4>Account</h4><h1>My Orders</h1></div>
        <Link to="/dashboard" className="link-button">← Back to Dashboard</Link>
      </div>

      {/* FILTER BAR */}
      <div className="filter-bar">
        <div className="select-container filter-select">
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="">All Statuses</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Returned</option>
            <option>Cancelled</option>
          </select>
        </div>
        <div className="select-container filter-select">
          <select>
            <option>Last 3 months</option>
            <option>Last 6 months</option>
            <option>This Year</option>
            <option>All Time</option>
          </select>
        </div>
        <input type="text" placeholder="Search order ID or product…" className="search-input"
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* ORDERS TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Order ID</th><th>Date</th><th>Products</th><th>Total</th><th>Payment</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(order => (
              <tr key={order.id}>
                <td><strong>{order.id}</strong></td>
                <td>{order.date}</td>
                <td className="td-wrap">{order.products}</td>
                <td>{order.total}</td>
                <td>{order.payment}</td>
                <td><span className={`badge ${order.badgeClass}`}>{order.status}</span></td>
                <td className="td-actions">{getActions(order)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="pagination">
        <button className="border-button tiny-button pagination-active" type="button">1</button>
        <button className="border-button tiny-button" type="button">2</button>
        <button className="border-button tiny-button" type="button">3</button>
        <button className="border-button tiny-button" type="button">Next →</button>
      </div>
    </main>
  )
}
