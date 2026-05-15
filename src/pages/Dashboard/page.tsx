import { useState } from 'react'
import { Link } from 'react-router-dom'
import { showToast } from '../../components/Navbar/page'

export default function Dashboard() {
  const [profile, setProfile] = useState({ fname: 'Iqra', lname: 'Ahmed', email: 'iqra@example.com', phone: '+92 300 1234567' })
  const [address, setAddress] = useState({ line: '', city: '', province: 'Sindh', zip: '' })

  const setP = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setProfile(p => ({ ...p, [field]: e.target.value }))
  const setA = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setAddress(a => ({ ...a, [field]: e.target.value }))

  const saveProfile = (e: React.FormEvent) => { e.preventDefault(); showToast('Changes saved successfully!') }

  return (
    <main className="max-w-7xl mx-auto py-24 md:py-32 px-6">

      {/* WELCOME BAR */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-20 pb-10 border-b border-border-muted">
        <div className="text-center md:text-left">
          <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-4">Welcome back</h4>
          <h1 className="font-serif text-5xl text-text-primary mb-3">Iqra Ahmed</h1>
          <p className="text-text-muted text-sm font-light tracking-wide italic">
            Member since January 2025 &nbsp;·&nbsp; <span className="text-brand-gold font-bold uppercase not-italic">Gold Member</span>
          </p>
        </div>
        <div className="flex gap-4">
          <a href="#profile-section">
            <button className="px-8 py-3 bg-brand-primary text-white text-[10px] font-bold tracking-widest uppercase hover:bg-brand-gold transition-all duration-300">
              Edit Settings
            </button>
          </a>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-24">
        {[
          { label: 'Total Orders', val: '24' },
          { label: 'Pending', val: '3' },
          { label: 'Delivered', val: '19' },
          { label: 'Total Spent', val: 'PKR 184K' },
          { label: 'Wishlist', val: '7' },
        ].map((s, i) => (
          <div key={i} className="bg-brand-secondary p-8 border border-border-muted text-center flex flex-col gap-2 hover:shadow-md transition-shadow">
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-text-muted">{s.label}</span>
            <span className="font-serif text-2xl text-text-primary">{s.val}</span>
          </div>
        ))}
      </div>

      {/* RECENT ORDERS */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-2">Activity</h4>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-text-primary">Recent Orders</h2>
        </div>
        <Link to="/orders" className="text-brand-contrast font-semibold tracking-widest uppercase text-[10px] border-b border-brand-contrast pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">
          View All Orders →
        </Link>
      </div>

      <div className="overflow-x-auto mb-32 border border-border-muted bg-white">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-brand-primary text-white">
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Order ID</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Date</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Items</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Total</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Status</th>
              <th className="px-8 py-5 text-left text-[10px] font-bold tracking-widest uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-muted">
            {[
              { id: '#LX-00241', date: '28 Apr 2026', items: 'Linen Blazer, Silk Scarf', total: 'PKR 12,400', status: 'Processing', color: 'text-amber-600' },
              { id: '#LX-00238', date: '21 Apr 2026', items: 'Wool Overcoat', total: 'PKR 14,200', status: 'Shipped', color: 'text-blue-600' },
              { id: '#LX-00229', date: '14 Apr 2026', items: 'Silk Wrap Dress, Trousers', total: 'PKR 19,700', status: 'Delivered', color: 'text-green-status' },
              { id: '#LX-00215', date: '02 Apr 2026', items: 'Slim Chinos', total: 'PKR 6,800', status: 'Delivered', color: 'text-green-status' },
              { id: '#LX-00199', date: '18 Mar 2026', items: 'Cashmere Turtleneck', total: 'PKR 9,500', status: 'Returned', color: 'text-red-600' },
            ].map((o, i) => (
              <tr key={i} className="hover:bg-brand-secondary transition-colors group">
                <td className="px-8 py-6 font-sans text-xs font-bold text-text-primary tracking-widest uppercase">{o.id}</td>
                <td className="px-8 py-6 font-sans text-xs text-text-muted italic">{o.date}</td>
                <td className="px-8 py-6 font-sans text-xs text-text-secondary">{o.items}</td>
                <td className="px-8 py-6 font-sans text-xs font-bold text-text-primary">{o.total}</td>
                <td className="px-8 py-6">
                  <span className={`text-[9px] font-bold tracking-widest uppercase px-3 py-1 bg-white border border-border-muted shadow-sm ${o.color}`}>{o.status}</span>
                </td>
                <td className="px-8 py-6 text-right">
                  <Link to="/orders" className="text-[10px] font-bold tracking-widest uppercase text-brand-gold hover:text-brand-contrast transition-colors border-b border-brand-gold">
                    Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PROFILE SECTION */}
      <div id="profile-section" className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 border-b border-border-muted pb-8">
        <div>
          <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-2">Account</h4>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-text-primary">Profile Settings</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="bg-bg-card p-10 md:p-12 border border-border-muted shadow-sm space-y-10">
          <h3 className="font-serif text-2xl text-text-primary uppercase tracking-widest border-b border-border-muted pb-6">Personal Info</h3>
          <form onSubmit={saveProfile} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3"><label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">First Name</label><input type="text" value={profile.fname} required onChange={setP('fname')} className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all" /></div>
              <div className="space-y-3"><label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Last Name</label><input type="text" value={profile.lname} required onChange={setP('lname')} className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all" /></div>
            </div>
            <div className="space-y-3"><label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Email</label><input type="email" value={profile.email} required onChange={setP('email')} className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all" /></div>
            <div className="space-y-3"><label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Phone</label><input type="tel" value={profile.phone} onChange={setP('phone')} className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all" /></div>
            <button type="submit" className="w-full bg-brand-primary text-white py-5 font-bold text-[11px] tracking-[0.3em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-xl">Save Changes</button>
          </form>
        </div>

        <div className="bg-bg-card p-10 md:p-12 border border-border-muted shadow-sm space-y-10">
          <h3 className="font-serif text-2xl text-text-primary uppercase tracking-widest border-b border-border-muted pb-6">Shipping Address</h3>
          <form onSubmit={saveProfile} className="space-y-8">
            <div className="space-y-3"><label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Street Address</label><input type="text" placeholder="House #5, Street 12" value={address.line} onChange={setA('line')} className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all" /></div>
            <div className="space-y-3"><label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">City</label><input type="text" placeholder="Karachi" value={address.city} onChange={setA('city')} className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all" /></div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Province</label>
                <select value={address.province} onChange={setA('province')} className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs font-bold tracking-widest uppercase outline-none focus:border-brand-gold transition-all">
                  <option>Sindh</option><option>Punjab</option><option>KPK</option><option>Balochistan</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Postal Code</label>
                <input type="text" placeholder="75500" value={address.zip} onChange={setA('zip')} className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all" />
              </div>
            </div>
            <button type="submit" className="w-full bg-brand-primary text-white py-5 font-bold text-[11px] tracking-[0.3em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-xl">Save Address</button>
          </form>
        </div>
      </div>

    </main>
  )
}
