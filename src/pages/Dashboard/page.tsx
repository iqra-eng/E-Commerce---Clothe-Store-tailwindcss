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
    <main className="page">

      {/* WELCOME BAR */}
      <div className="welcome-bar">
        <div>
          <h4>Welcome back</h4>
          <h1>Iqra Ahmed</h1>
          <p className="member-note">Member since January 2025 &nbsp;·&nbsp; <span className="gold">Gold Member</span></p>
        </div>
        <a href="#profile-section"><button className="border-button sm-button">Edit Profile</button></a>
      </div>

      {/* STATS */}
      <div className="stats-bar">
        <div className="stat-card"><span>Total Orders</span><span>24</span></div>
        <div className="stat-card"><span>Pending</span><span>3</span></div>
        <div className="stat-card"><span>Delivered</span><span>19</span></div>
        <div className="stat-card"><span>Total Spent</span><span>PKR 184K</span></div>
        <div className="stat-card"><span>Wishlist Items</span><span>7</span></div>
      </div>

      {/* RECENT ORDERS */}
      <div className="section-header">
        <div><h4>Activity</h4><h2>Recent Orders</h2></div>
        <Link to="/orders" className="link-button">View All Orders →</Link>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Order ID</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#LX-00241</td><td>28 Apr 2026</td><td>Linen Blazer, Silk Scarf</td><td>PKR 12,400</td>
              <td><span className="badge badge-warning">Processing</span></td>
              <td><Link to="/orders"><button className="tiny-button border-button">Details</button></Link></td>
            </tr>
            <tr>
              <td>#LX-00238</td><td>21 Apr 2026</td><td>Wool Overcoat</td><td>PKR 14,200</td>
              <td><span className="badge badge-info">Shipped</span></td>
              <td><Link to="/orders"><button className="tiny-button border-button">Track</button></Link></td>
            </tr>
            <tr>
              <td>#LX-00229</td><td>14 Apr 2026</td><td>Silk Wrap Dress, Trousers</td><td>PKR 19,700</td>
              <td><span className="badge badge-success">Delivered</span></td>
              <td><Link to="/orders"><button className="tiny-button border-button">Review</button></Link></td>
            </tr>
            <tr>
              <td>#LX-00215</td><td>02 Apr 2026</td><td>Slim Chinos</td><td>PKR 6,800</td>
              <td><span className="badge badge-success">Delivered</span></td>
              <td><Link to="/orders"><button className="tiny-button border-button">Review</button></Link></td>
            </tr>
            <tr>
              <td>#LX-00199</td><td>18 Mar 2026</td><td>Cashmere Turtleneck</td><td>PKR 9,500</td>
              <td><span className="badge badge-danger">Returned</span></td>
              <td><Link to="/orders"><button className="tiny-button border-button">Details</button></Link></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* PROFILE SECTION */}
      <div id="profile-section" className="section-header profile-section-header">
        <div><h4>Account</h4><h2>Profile Settings</h2></div>
      </div>

      <div className="profile-forms">
        <div className="form-container profile-form-card">
          <h3 className="profile-form-title">Personal Info</h3>
          <form onSubmit={saveProfile}>
            <div><label>First Name</label><input type="text" value={profile.fname} required onChange={setP('fname')} /></div>
            <div><label>Last Name</label><input type="text" value={profile.lname} required onChange={setP('lname')} /></div>
            <div><label>Email</label><input type="email" value={profile.email} required onChange={setP('email')} /></div>
            <div><label>Phone</label><input type="tel" value={profile.phone} onChange={setP('phone')} /></div>
            <button type="submit" className="sm-button btn-save">Save Changes</button>
          </form>
        </div>

        <div className="form-container profile-form-card">
          <h3 className="profile-form-title">Shipping Address</h3>
          <form onSubmit={saveProfile}>
            <div><label>Street Address</label><input type="text" placeholder="House #5, Street 12" value={address.line} onChange={setA('line')} /></div>
            <div><label>City</label><input type="text" placeholder="Karachi" value={address.city} onChange={setA('city')} /></div>
            <div className="addr-row">
              <div className="addr-col">
                <label>Province</label>
                <div className="select-container">
                  <select value={address.province} onChange={setA('province')}>
                    <option>Sindh</option><option>Punjab</option><option>KPK</option><option>Balochistan</option>
                  </select>
                </div>
              </div>
              <div className="addr-col">
                <label>Postal Code</label>
                <input type="text" placeholder="75500" value={address.zip} onChange={setA('zip')} />
              </div>
            </div>
            <button type="submit" className="sm-button btn-save">Save Address</button>
          </form>
        </div>
      </div>

    </main>
  )
}
