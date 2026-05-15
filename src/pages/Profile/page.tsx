import { useNavigate } from 'react-router-dom'
import { showToast } from '../../components/Navbar/page'

export default function Profile() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('currentUser') || '{"name": "Guest User", "email": "guest@example.com"}')

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    showToast('Logged out successfully')
    navigate('/login')
  }

  return (
    <main className="min-h-screen bg-bg-main py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-4">Member Area</h4>
          <h1 className="font-serif text-5xl md:text-7xl text-text-primary font-light">Your Profile</h1>
        </div>

        <div className="bg-bg-card border border-border-muted shadow-sm overflow-hidden">
          {/* PROFILE HEADER */}
          <div className="p-8 md:p-16 border-b border-border-muted flex flex-col md:flex-row items-center gap-12 bg-brand-secondary/30">
            <div className="w-40 h-40 bg-brand-accent rounded-full flex items-center justify-center text-6xl text-brand-gold border border-brand-gold/20 font-serif shadow-inner">
              {user.name.charAt(0)}
            </div>
            <div className="text-center md:text-left space-y-4">
              <h2 className="text-4xl font-serif text-text-primary tracking-wide italic">{user.name}</h2>
              <p className="text-text-muted text-sm font-bold tracking-widest uppercase pb-6">{user.email}</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <button className="bg-brand-primary text-white px-10 py-3 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-lg">Edit Profile</button>
                <button className="border border-brand-contrast bg-transparent text-brand-contrast hover:bg-brand-primary hover:text-white px-10 py-3 text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* DETAILS SECTION */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-10 md:p-16 border-b md:border-b-0 md:border-r border-border-muted space-y-10">
              <h3 className="font-serif text-xl text-text-primary uppercase tracking-widest border-b border-border-muted pb-4 inline-block">Account Details</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-end border-b border-border-muted/50 pb-2">
                  <span className="text-text-muted text-[10px] uppercase font-bold tracking-widest">Username</span>
                  <span className="text-text-primary text-xs font-bold tracking-wider italic">{user.name.toLowerCase().replace(' ', '_')}</span>
                </div>
                <div className="flex justify-between items-end border-b border-border-muted/50 pb-2">
                  <span className="text-text-muted text-[10px] uppercase font-bold tracking-widest">Join Date</span>
                  <span className="text-text-primary text-xs font-bold tracking-wider italic">October 2025</span>
                </div>
                <div className="flex justify-between items-end border-b border-border-muted/50 pb-2">
                  <span className="text-text-muted text-[10px] uppercase font-bold tracking-widest">Membership</span>
                  <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">Gold Member</span>
                </div>
              </div>
            </div>

            <div className="p-10 md:p-16 space-y-10">
              <h3 className="font-serif text-xl text-text-primary uppercase tracking-widest border-b border-border-muted pb-4 inline-block">Preferences</h3>
              <div className="space-y-6">
                <label className="flex items-center gap-4 cursor-pointer group">
                  <input type="checkbox" className="w-5 h-5 accent-brand-gold cursor-pointer" defaultChecked />
                  <span className="text-text-secondary text-[10px] font-bold tracking-widest uppercase group-hover:text-brand-gold transition-colors">Email Newsletter</span>
                </label>
                <label className="flex items-center gap-4 cursor-pointer group">
                  <input type="checkbox" className="w-5 h-5 accent-brand-gold cursor-pointer" defaultChecked />
                  <span className="text-text-secondary text-[10px] font-bold tracking-widest uppercase group-hover:text-brand-gold transition-colors">Order Status Updates</span>
                </label>
                <label className="flex items-center gap-4 cursor-pointer group">
                  <input type="checkbox" className="w-5 h-5 accent-brand-gold cursor-pointer" />
                  <span className="text-text-secondary text-[10px] font-bold tracking-widest uppercase group-hover:text-brand-gold transition-colors">SMS Notifications</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* RECENT ACTIVITY MOCK */}
        <div className="mt-20">
          <h3 className="font-serif text-2xl text-text-primary mb-8 uppercase tracking-widest">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'Order Placed', date: '2 days ago', details: 'Order #LX-9921' },
              { action: 'Review Submitted', date: '1 week ago', details: 'Linen Blazer' },
              { action: 'Password Changed', date: '2 weeks ago', details: 'Security update' }
            ].map((activity, i) => (
              <div key={i} className="flex justify-between items-center bg-bg-card p-8 border border-border-muted shadow-sm hover:border-brand-gold transition-all duration-300 group">
                <div>
                  <h4 className="text-sm font-bold tracking-widest uppercase text-text-primary mb-1 group-hover:text-brand-gold transition-colors">{activity.action}</h4>
                  <p className="text-text-muted text-[10px] uppercase font-bold tracking-widest">{activity.details}</p>
                </div>
                <span className="text-text-muted text-[10px] font-bold tracking-widest uppercase italic">{activity.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
