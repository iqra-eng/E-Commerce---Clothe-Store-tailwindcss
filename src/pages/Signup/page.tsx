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
    <div className="page auth-page">
      <div className="form-container signup-form-container">
        <div className="form-header">
          <h4>Join LUXE</h4>
          <h2>Create Your Account</h2>
          <p>Already have an account? <Link to="/login" className="auth-link">Sign in</Link></p>
        </div>

        <form id="signup-form" onSubmit={handleSignup}>
          <div className="form-row">
            <div className="form-row-col">
              <label htmlFor="first-name">First Name</label>
              <input type="text" id="first-name" placeholder="Iqra" required
                value={form.firstName} onChange={set('firstName')} />
            </div>
            <div className="form-row-col">
              <label htmlFor="last-name">Last Name</label>
              <input type="text" id="last-name" placeholder="Ahmed" required
                value={form.lastName} onChange={set('lastName')} />
            </div>
          </div>
          <div>
            <label htmlFor="signup-email">Email Address</label>
            <input type="email" id="signup-email" placeholder="you@example.com" required
              value={form.email} onChange={set('email')} />
          </div>
          <div>
            <label htmlFor="signup-phone">Phone Number</label>
            <input type="tel" id="signup-phone" placeholder="+92 300 0000000"
              value={form.phone} onChange={set('phone')} />
          </div>
          <div>
            <label htmlFor="signup-password">Password</label>
            <input type="password" id="signup-password" placeholder="Minimum 8 characters" required
              value={form.password} onChange={set('password')} />
          </div>
          <div>
            <label htmlFor="signup-confirm">Confirm Password</label>
            <input type="password" id="signup-confirm" placeholder="Re-enter your password" required
              value={form.confirm} onChange={set('confirm')} />
          </div>
          <div className="terms-row">
            <input type="checkbox" id="agree-terms" className="checkbox-auto" required
              checked={agreed} onChange={e => setAgreed(e.target.checked)} />
            <label htmlFor="agree-terms" className="terms-label">
              I agree to the <a href="#" className="auth-link">Terms of Service</a> and{' '}
              <a href="#" className="auth-link">Privacy Policy</a>
            </label>
          </div>
          <button type="submit" className="lg-button btn-full">Create Account</button>
        </form>
      </div>
    </div>
  )
}
