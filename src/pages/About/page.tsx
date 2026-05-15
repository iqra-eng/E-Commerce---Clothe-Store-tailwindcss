import { Link } from 'react-router-dom'

export default function About() {
  return (
    <main className="min-h-screen bg-bg-main">
      {/* HERO */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
          src="/images/hero_banner.png" 
          alt="LUXE Craftsmanship" 
          className="absolute inset-0 w-full h-full object-cover opacity-50" 
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 text-center px-6">
          <h4 className="text-brand-gold font-sans text-sm font-semibold tracking-[0.2em] uppercase mb-4">Our Story</h4>
          <h1 className="text-white font-serif text-5xl md:text-7xl font-light tracking-[0.08em]">Beyond the Fabric</h1>
        </div>
      </section>

      {/* MISSION */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-5xl font-normal tracking-[0.06em] text-text-primary mb-8">
              Founded on the principles of <span className="italic text-brand-gold">intentional</span> design.
            </h2>
            <div className="space-y-6 text-text-secondary leading-[1.8]">
              <p>
                At LUXE, we believe that fashion should be a quiet statement of quality, not a loud demand for attention. 
                Started in 2022, our journey began with a simple mission: to create a wardrobe of essentials that transcend trends.
              </p>
              <p>
                Every stitch, button, and silhouette is meticulously considered. We source our textiles from heritage mills 
                that share our commitment to ethical production and environmental stewardship.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 border border-brand-gold translate-x-8 translate-y-8 -z-10 opacity-30"></div>
            <img 
              src="/images/collection_women.png" 
              alt="Design Process" 
              className="w-full h-[500px] object-cover shadow-md"
            />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-brand-secondary py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.14em] uppercase mb-2">Core Philosophy</h4>
            <h2 className="font-serif text-3xl md:text-4xl text-text-primary">What We Stand For</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: 'SUSTAINABILITY', 
                desc: 'We use natural, biodegradable fibers and recycled materials to minimize our footprint.' 
              },
              { 
                title: 'CRAFTSMANSHIP', 
                desc: 'Partnering with master tailors to ensure every garment lasts for a generation.' 
              },
              { 
                title: 'TRANSPARENCY', 
                desc: 'We are open about our supply chain, from the cotton fields to our warehouse.' 
              }
            ].map((v, i) => (
              <div key={i} className="text-center group">
                <div className="w-12 h-px bg-brand-gold mx-auto mb-8 transition-all group-hover:w-24"></div>
                <h3 className="text-text-primary font-sans font-semibold tracking-[0.12em] uppercase mb-4">{v.title}</h3>
                <p className="text-text-muted text-sm px-4">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <h2 className="font-serif text-3xl mb-10">Experience the Collection</h2>
        <Link to="/products">
          <button className="bg-brand-primary text-white px-10 py-4 font-bold text-xs tracking-[0.3em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-xl">
            Shop Essentials
          </button>
        </Link>
      </section>
    </main>
  )
}
