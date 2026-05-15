import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <>
      {/* HERO STRIP */}
      <div className="services-hero">
        <h4>EST. 2020</h4>
        <h1>Our Story</h1>
        <p>Born from a belief that fashion should be both beautiful and responsible — LUXE was founded to bring premium, minimalist clothing to the modern wardrobe.</p>
      </div>

      <main className="page">

        {/* MISSION */}
        <div className="mission-layout">
          <div className="mission-img-col">
            <img src="/images/hero_banner.png" alt="Our mission" className="mission-img" />
          </div>
          <div className="mission-text-col">
            <h4 className="mission-tag">Our Mission</h4>
            <h2>Minimal Impact. Maximum Style.</h2>
            <p>We believe clothing is an expression of identity — and it shouldn't cost the planet. Every LUXE piece is designed with longevity in mind, using sustainably sourced materials and ethical production partners.</p>
            <p>From our atelier in Karachi to your wardrobe, each garment passes through rigorous quality checks. We produce in limited runs to minimise waste and maintain exclusivity.</p>
            <Link to="/products"><button className="border-button mission-btn">Explore the Collection</button></Link>
          </div>
        </div>

        {/* SERVICES CARDS */}
        <div className="section-header">
          <div><h4>What We Offer</h4><h2>Our Services</h2></div>
        </div>

        <div className="card-container">
          <div className="card service-card">
            <div className="service-card-inner">
              <div className="service-icon">✦</div>
              <h3>Premium Quality</h3>
              <p>Hand-selected fabrics from certified mills in Europe and Asia. Every seam is inspected before dispatch.</p>
            </div>
          </div>
          <div className="card service-card">
            <div className="service-card-inner">
              <div className="service-icon">⚡</div>
              <h3>Fast Delivery</h3>
              <p>Orders placed before 2pm are dispatched same day. Nationwide delivery within 2–4 business days.</p>
            </div>
          </div>
          <div className="card service-card">
            <div className="service-card-inner">
              <div className="service-icon">↩</div>
              <h3>Easy Returns</h3>
              <p>Changed your mind? Return within 30 days, no questions asked. Full refund guaranteed.</p>
            </div>
          </div>
          <div className="card service-card">
            <div className="service-card-inner">
              <div className="service-icon">◎</div>
              <h3>Personal Styling</h3>
              <p>Book a free 30-min virtual styling session with our in-house fashion experts.</p>
            </div>
          </div>
        </div>

        {/* STATS STRIP */}
        <div className="stats-strip">
          <div className="stats-strip-item">
            <h1 className="stats-strip-num">50K+</h1>
            <h4>Happy Customers</h4>
          </div>
          <div className="stats-strip-item">
            <h1 className="stats-strip-num">200+</h1>
            <h4>Products</h4>
          </div>
          <div className="stats-strip-item">
            <h1 className="stats-strip-num">6</h1>
            <h4>Years in Fashion</h4>
          </div>
          <div className="stats-strip-item">
            <h1 className="stats-strip-num">98%</h1>
            <h4>Satisfaction Rate</h4>
          </div>
        </div>

        {/* SUSTAINABILITY */}
        <div className="section-header">
          <div><h4>Our Commitment</h4><h2>Sustainability</h2></div>
        </div>
        <div className="card-container">
          <div className="card sustain-card">
            <div className="sustain-card-inner">
              <h3>🌿 Eco Fabrics</h3>
              <p>Over 70% of our materials are organic, recycled, or sustainably certified.</p>
            </div>
          </div>
          <div className="card sustain-card">
            <div className="sustain-card-inner">
              <h3>🏭 Ethical Factories</h3>
              <p>All production partners are audited annually for fair wages and safe conditions.</p>
            </div>
          </div>
          <div className="card sustain-card">
            <div className="sustain-card-inner">
              <h3>📦 Minimal Packaging</h3>
              <p>100% recyclable packaging. We've eliminated single-use plastic across all operations.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="services-cta">
          <h2>Ready to explore the collection?</h2>
          <p>Discover pieces crafted to last a lifetime, designed for the way you live.</p>
          <Link to="/products"><button className="lg-button">Shop Now →</button></Link>
        </div>

      </main>
    </>
  )
}
