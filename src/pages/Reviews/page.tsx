import { useState } from 'react'

const testimonials = [
  { 
    id: 1, 
    name: 'Sarah K.', 
    rating: 5, 
    text: 'The quality of the linen blazer is unmatched. It feels premium and the fit is perfect for a professional yet relaxed look.',
    date: 'Jan 12, 2026'
  },
  { 
    id: 2, 
    name: 'Ahmed R.', 
    rating: 5, 
    text: 'Ordered the wool overcoat and it arrived within 2 days. The packaging was beautiful and the coat is incredibly warm.',
    date: 'Dec 28, 2025'
  },
  { 
    id: 3, 
    name: 'Elena G.', 
    rating: 4, 
    text: 'Beautiful minimalist designs. I wish there were more color options for the silk dresses, but the quality is top-notch.',
    date: 'Nov 15, 2025'
  },
  { 
    id: 4, 
    name: 'Marc L.', 
    rating: 5, 
    text: 'The best customer service experience. Had to exchange a size and it was completely seamless. Highly recommend LUXE.',
    date: 'Oct 05, 2025'
  }
]

export default function Reviews() {
  const [formData, setFormData] = useState({ name: '', rating: 5, text: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for your feedback!')
    setFormData({ name: '', rating: 5, text: '' })
  }

  return (
    <main className="min-h-screen bg-bg-main py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h4 className="text-brand-gold font-sans text-sm font-semibold tracking-[0.2em] uppercase mb-4">Guest Book</h4>
          <h1 className="font-serif text-5xl md:text-6xl text-text-primary">Reviews & Feedback</h1>
          <p className="text-text-muted mt-6 max-w-xl mx-auto">Hear from our community about their experience with LUXE essentials.</p>
        </div>

        {/* TESTIMONIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {testimonials.map(t => (
            <div key={t.id} className="bg-bg-card p-10 border border-border-muted hover:border-brand-gold transition-all duration-500 shadow-sm">
              <div className="flex text-brand-gold gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i < t.rating ? '★' : '☆'}</span>
                ))}
              </div>
              <p className="text-text-secondary italic leading-relaxed mb-8 text-lg">"{t.text}"</p>
              <div className="flex justify-between items-center border-t border-border-muted pt-6">
                <h3 className="text-sm font-semibold tracking-wider uppercase">{t.name}</h3>
                <span className="text-text-muted text-xs uppercase tracking-widest">{t.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* REVIEW FORM */}
        <div className="max-w-2xl mx-auto bg-brand-secondary p-12 md:p-16 border border-border-secondary shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-4 uppercase tracking-widest">Share Your Experience</h2>
            <p className="text-text-muted text-xs font-bold tracking-[0.2em] uppercase">Your feedback helps us refine our craftsmanship.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Your Name</label>
              <input 
                type="text" 
                required 
                className="w-full bg-white border border-border-muted px-6 py-4 text-xs outline-none focus:border-brand-gold transition-all"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="Iqra Ahmed"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Rating</label>
              <select 
                className="w-full bg-white border border-border-muted px-6 py-4 text-[10px] font-bold tracking-widest uppercase outline-none focus:border-brand-gold transition-all appearance-none cursor-pointer"
                value={formData.rating}
                onChange={e => setFormData({...formData, rating: parseInt(e.target.value)})}
              >
                <option value="5">5 Stars - Exceptional</option>
                <option value="4">4 Stars - Very Good</option>
                <option value="3">3 Stars - Average</option>
                <option value="2">2 Stars - Poor</option>
                <option value="1">1 Star - Very Poor</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Your Review</label>
              <textarea 
                required 
                rows={5}
                className="w-full bg-white border border-border-muted px-6 py-4 text-xs outline-none focus:border-brand-gold transition-all resize-none"
                value={formData.text}
                onChange={e => setFormData({...formData, text: e.target.value})}
                placeholder="How did our garments feel? Tell us about the quality and fit..."
              />
            </div>
            <button type="submit" className="w-full bg-brand-primary text-white py-6 font-bold text-xs tracking-[0.3em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-xl">
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
