import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { showToast } from '../../components/Navbar/page'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const navigate = useNavigate()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      showToast('Please fill in all required fields.', 'error')
      return
    }
    showToast('Logging you in…')
    setTimeout(() => navigate('/dashboard'), 1200)
  }

  return (
    <div className="min-h-screen bg-bg-main flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full bg-bg-card p-10 md:p-16 border border-border-muted shadow-sm space-y-10">
        <div className="text-center">
          <h4 className="text-brand-gold font-sans text-[10px] font-bold tracking-[0.2em] uppercase mb-4">Welcome Back</h4>
          <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-3">Sign In to LUXE</h2>
          <p className="text-text-muted text-xs">
            Don't have an account? <Link to="/signup" className="text-brand-gold hover:underline">Create one</Link>
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Email Address</label>
            <input 
              type="email" 
              placeholder="you@example.com" 
              required
              value={email} 
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-brand-secondary border border-border-muted px-4 py-4 text-xs outline-none focus:border-brand-gold transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Password</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              required
              value={password} 
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-brand-secondary border border-border-muted px-4 py-4 text-xs outline-none focus:border-brand-gold transition-all"
            />
          </div>
          <div className="flex justify-between items-center text-[10px] font-bold tracking-widest uppercase">
            <label className="flex items-center gap-2 cursor-pointer text-text-secondary">
              <input 
                type="checkbox" 
                className="w-4 h-4 accent-brand-gold"
                checked={remember} 
                onChange={e => setRemember(e.target.checked)} 
              />
              Remember me
            </label>
            <a href="#" className="text-brand-gold hover:underline">Forgot password?</a>
          </div>
          <button type="submit" className="w-full bg-brand-primary text-white py-5 font-bold text-xs tracking-[0.3em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-xl">
            Sign In
          </button>
        </form>

        <div className="flex items-center gap-4 py-4">
          <div className="h-px flex-grow bg-border-muted"></div>
          <span className="text-[10px] font-bold tracking-widest uppercase text-text-muted">OR</span>
          <div className="h-px flex-grow bg-border-muted"></div>
        </div>

        <div>
          <button 
            className="w-full border border-border-muted py-5 flex items-center justify-center gap-3 text-text-primary text-[10px] font-bold tracking-widest uppercase hover:bg-brand-secondary transition-all" 
            type="button"
            onClick={() => showToast('Google login coming soon')}
          >
            <span className="text-brand-gold text-lg">G</span> Continue with Google
          </button>
        </div>
      </div>
    </div>
  )
}
