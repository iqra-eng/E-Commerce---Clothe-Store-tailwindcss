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
    <div className="page auth-page">
      <div className="form-container">
        <div className="form-header">
          <h4>Welcome Back</h4>
          <h2>Sign In to LUXE</h2>
          <p>Don't have an account? <Link to="/signup" className="auth-link">Create one</Link></p>
        </div>

        <form id="login-form" onSubmit={handleLogin}>
          <div>
            <label htmlFor="login-email">Email Address</label>
            <input type="email" id="login-email" placeholder="you@example.com" required
              value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label htmlFor="login-password">Password</label>
            <input type="password" id="login-password" placeholder="Enter your password" required
              value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <div className="remember-row">
            <label className="remember-label">
              <input type="checkbox" className="checkbox-auto"
                checked={remember} onChange={e => setRemember(e.target.checked)} />
              Remember me
            </label>
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>
          <button type="submit" className="lg-button btn-full">Sign In</button>
        </form>

        <div className="or-divider">
          <div className="or-line"></div>
          <span className="or-text">OR</span>
          <div className="or-line"></div>
        </div>

        <div className="social-btns">
          <button className="border-button btn-full" type="button"
            onClick={() => showToast('Google login coming soon')}>
            <span>G</span> Continue with Google
          </button>
        </div>
      </div>
    </div>
  )
}
