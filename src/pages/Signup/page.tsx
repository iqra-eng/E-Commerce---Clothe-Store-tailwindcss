import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { showToast } from '../../components/Navbar/page'

export default function Signup() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '', confirm: ''
  })
  const [agreed, setAgreed] = useState(false)
  const navigate = useNavigate()

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirm) {
      showToast('Passwords do not match.', 'error')
      return
    }
    if (!form.firstName || !form.lastName || !form.email || !form.password || !agreed) {
      showToast('Please fill in all required fields.', 'error')
      return
    }
    showToast('Account created! Redirecting…')
    setTimeout(() => navigate('/dashboard'), 1400)
  }

  return (
    <div className="min-h-screen bg-bg-main flex items-center justify-center px-6 py-20">
      <div className="max-w-2xl w-full bg-bg-card p-10 md:p-16 border border-border-muted shadow-sm space-y-10">
        <div className="text-center">
          <h4 className="text-brand-gold font-sans text-[10px] font-bold tracking-[0.2em] uppercase mb-4">Join LUXE</h4>
          <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-3">Create Your Account</h2>
          <p className="text-text-muted text-xs">
            Already have an account? <Link to="/login" className="text-brand-gold hover:underline">Sign in</Link>
          </p>
        </div>

        <form onSubmit={handleSignup} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">First Name</label>
              <input 
                type="text" 
                placeholder="Iqra" 
                required
                value={form.firstName} 
                onChange={set('firstName')}
                className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Last Name</label>
              <input 
                type="text" 
                placeholder="Ahmed" 
                required
                value={form.lastName} 
                onChange={set('lastName')}
                className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Email Address</label>
            <input 
              type="email" 
              placeholder="you@example.com" 
              required
              value={form.email} 
              onChange={set('email')}
              className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Phone Number</label>
            <input 
              type="tel" 
              placeholder="+92 300 0000000"
              value={form.phone} 
              onChange={set('phone')}
              className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Password</label>
              <input 
                type="password" 
                placeholder="Minimum 8 characters" 
                required
                value={form.password} 
                onChange={set('password')}
                className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Confirm Password</label>
              <input 
                type="password" 
                placeholder="Re-enter your password" 
                required
                value={form.confirm} 
                onChange={set('confirm')}
                className="w-full bg-brand-secondary border border-border-muted px-4 py-3 text-xs outline-none focus:border-brand-gold transition-all"
              />
            </div>
          </div>
          <div className="flex items-start gap-3 py-2">
            <input 
              type="checkbox" 
              className="mt-1 w-4 h-4 accent-brand-gold" 
              required
              checked={agreed} 
              onChange={e => setAgreed(e.target.checked)} 
            />
            <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted leading-relaxed">
              I agree to the <a href="#" className="text-brand-gold hover:underline">Terms of Service</a> and{' '}
              <a href="#" className="text-brand-gold hover:underline">Privacy Policy</a>
            </label>
          </div>
          <button type="submit" className="w-full bg-brand-primary text-white py-5 font-bold text-xs tracking-[0.3em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-xl">
            Create Account
          </button>
        </form>
      </div>
    </div>
  )
}
