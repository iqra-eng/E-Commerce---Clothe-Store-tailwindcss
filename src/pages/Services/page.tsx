import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <>
      {/* HERO STRIP */}
        <div className="bg-brand-primary py-32 px-6 text-center border-b border-border-muted">
          <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.3em] uppercase mb-6 animate-fade-in">EST. 2020</h4>
          <h1 className="text-white font-serif text-5xl md:text-7xl font-light tracking-[0.05em] mb-8">Our Story</h1>
          <p className="text-brand-accent/60 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            Born from a belief that fashion should be both beautiful and responsible — LUXE was founded to bring premium, minimalist clothing to the modern wardrobe.
          </p>
        </div>

        <main className="max-w-7xl mx-auto py-24 md:py-32 px-6">

          {/* MISSION */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-48">
            <div className="relative aspect-[4/5] overflow-hidden group">
              <img src="/images/hero_banner.png" alt="Our mission" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 border-[20px] border-white/10 m-6"></div>
            </div>
            <div className="space-y-10">
              <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase">Our Mission</h4>
              <h2 className="font-serif text-4xl md:text-6xl text-text-primary leading-tight">Minimal Impact.<br /><span className="italic">Maximum Style.</span></h2>
              <div className="space-y-6 text-text-secondary leading-relaxed">
                <p>We believe clothing is an expression of identity — and it shouldn't cost the planet. Every LUXE piece is designed with longevity in mind, using sustainably sourced materials and ethical production partners.</p>
                <p>From our atelier in Karachi to your wardrobe, each garment passes through rigorous quality checks. We produce in limited runs to minimise waste and maintain exclusivity.</p>
              </div>
              <Link to="/products" className="inline-block">
                <button className="px-10 py-5 bg-transparent border border-brand-contrast text-brand-contrast hover:bg-brand-primary hover:text-white transition-all duration-500 font-bold tracking-widest uppercase text-[10px]">
                  Explore the Collection
                </button>
              </Link>
            </div>
          </div>

          {/* SERVICES CARDS */}
          <div className="mb-20">
            <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-2">What We Offer</h4>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-text-primary">Our Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-48">
            {[
              { icon: '✦', title: 'Premium Quality', desc: 'Hand-selected fabrics from certified mills in Europe and Asia. Every seam is inspected before dispatch.' },
              { icon: '⚡', title: 'Fast Delivery', desc: 'Orders placed before 2pm are dispatched same day. Nationwide delivery within 2–4 business days.' },
              { icon: '↩', title: 'Easy Returns', desc: 'Changed your mind? Return within 30 days, no questions asked. Full refund guaranteed.' },
              { icon: '◎', title: 'Personal Styling', desc: 'Book a free 30-min virtual styling session with our in-house fashion experts.' },
            ].map((s, i) => (
              <div key={i} className="bg-bg-card p-10 border border-border-muted hover:border-brand-gold transition-all duration-500 group">
                <div className="text-3xl text-brand-gold mb-8 group-hover:scale-125 transition-transform">{s.icon}</div>
                <h3 className="font-serif text-xl text-text-primary mb-4 uppercase tracking-widest">{s.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed italic">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* STATS STRIP */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-20 bg-brand-secondary border-y border-border-muted mb-48">
            {[
              { num: '50K+', label: 'Happy Customers' },
              { num: '200+', label: 'Products' },
              { num: '6', label: 'Years in Fashion' },
              { num: '98%', label: 'Satisfaction Rate' },
            ].map((s, i) => (
              <div key={i} className="text-center space-y-2">
                <h1 className="font-serif text-4xl md:text-6xl text-brand-contrast">{s.num}</h1>
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-gold">{s.label}</h4>
              </div>
            ))}
          </div>

          {/* SUSTAINABILITY */}
          <div className="mb-20">
            <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-2">Our Commitment</h4>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-text-primary">Sustainability</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-48">
            {[
              { icon: '🌿', title: 'Eco Fabrics', desc: 'Over 70% of our materials are organic, recycled, or sustainably certified.' },
              { icon: '🏭', title: 'Ethical Factories', desc: 'All production partners are audited annually for fair wages and safe conditions.' },
              { icon: '📦', title: 'Minimal Packaging', desc: '100% recyclable packaging. We\'ve eliminated single-use plastic.' },
            ].map((s, i) => (
              <div key={i} className="bg-brand-primary p-12 text-center group border border-transparent hover:border-brand-gold transition-all duration-500">
                <div className="text-4xl mb-8 group-hover:rotate-12 transition-transform inline-block">{s.icon}</div>
                <h3 className="font-serif text-xl text-white mb-4 uppercase tracking-widest">{s.title}</h3>
                <p className="text-brand-accent/60 text-sm leading-relaxed italic">{s.desc}</p>
              </div>
            ))}
          </div>

        {/* CTA */}
        <div className="bg-brand-secondary py-24 px-10 text-center border border-border-muted">
          <h2 className="font-serif text-4xl md:text-6xl text-text-primary mb-8 leading-tight">Ready to explore the collection?</h2>
          <p className="text-text-muted text-lg md:text-xl font-light mb-12 max-w-xl mx-auto italic">Discover pieces crafted to last a lifetime, designed for the way you live.</p>
          <Link to="/products">
            <button className="px-16 py-6 bg-brand-primary text-white font-bold text-xs tracking-[0.4em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-2xl">
              Shop Now →
            </button>
          </Link>
        </div>

      </main>
    </>
  )
}
