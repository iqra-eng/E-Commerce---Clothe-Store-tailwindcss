import { useState } from 'react'
import { showToast } from '../../components/Navbar/page'

export default function Contact() {
  const [form, setForm] = useState({ fname: '', lname: '', email: '', phone: '', subject: 'Order Enquiry', message: '' })
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }))

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.fname || !form.lname || !form.email || !form.message) {
      showToast('Please fill in all required fields.', 'error')
      return
    }
    showToast("Message sent! We'll reply within 24 hours. ✓")
    setForm({ fname: '', lname: '', email: '', phone: '', subject: 'Order Enquiry', message: '' })
  }

  const faqs = [
    { q: 'How long does delivery take?', a: 'Standard delivery takes 2–4 business days nationwide. Express next-day delivery is available for Karachi, Lahore, and Islamabad.' },
    { q: 'What is your return policy?', a: 'We accept returns within 30 days of delivery. Items must be unworn, unwashed, and in original packaging. Refunds are processed within 5–7 business days.' },
    { q: 'Do you ship internationally?', a: 'Currently we ship to Pakistan only. International shipping to UAE, UK and USA is coming in Q3 2026. Sign up to our newsletter to be notified.' },
    { q: 'How do I find my size?', a: "Each product page includes a detailed size guide. Our pieces tend to run true to size. If you're between sizes, we recommend sizing up for an oversized fit or sizing down for a tailored look." },
  ]

  return (
    <>
      {/* PAGE HEADER */}
      <div className="bg-brand-primary py-32 px-6 text-center border-b border-border-muted">
        <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.3em] uppercase mb-6 animate-fade-in">GET IN TOUCH</h4>
        <h1 className="text-white font-serif text-5xl md:text-7xl font-light tracking-[0.05em] mb-8">Contact Us</h1>
        <p className="text-brand-accent/60 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
          We'd love to hear from you. Whether it's a question about an order, a styling query, or just a hello — our team is here.
        </p>
      </div>

      <main className="max-w-7xl mx-auto py-24 md:py-32 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">

          {/* CONTACT FORM */}
          <div className="lg:col-span-7">
            <div className="bg-bg-card p-10 md:p-16 border border-border-muted shadow-sm space-y-12">
              <h3 className="font-serif text-3xl text-text-primary border-b border-border-muted pb-8 uppercase tracking-widest">Send a Message</h3>
              <form onSubmit={handleContact} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">First Name</label>
                    <input type="text" placeholder="Iqra" required value={form.fname} onChange={set('fname')} className="w-full bg-brand-secondary border border-border-muted px-4 py-4 text-xs outline-none focus:border-brand-gold transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Last Name</label>
                    <input type="text" placeholder="Ahmed" required value={form.lname} onChange={set('lname')} className="w-full bg-brand-secondary border border-border-muted px-4 py-4 text-xs outline-none focus:border-brand-gold transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Email Address</label>
                  <input type="email" placeholder="you@example.com" required value={form.email} onChange={set('email')} className="w-full bg-brand-secondary border border-border-muted px-4 py-4 text-xs outline-none focus:border-brand-gold transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Phone (optional)</label>
                  <input type="tel" placeholder="+92 300 0000000" value={form.phone} onChange={set('phone')} className="w-full bg-brand-secondary border border-border-muted px-4 py-4 text-xs outline-none focus:border-brand-gold transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Subject</label>
                  <select value={form.subject} onChange={set('subject')} className="w-full bg-brand-secondary border border-border-muted px-4 py-4 text-xs font-bold tracking-widest uppercase outline-none focus:border-brand-gold transition-all appearance-none cursor-pointer">
                    <option>Order Enquiry</option>
                    <option>Return / Refund</option>
                    <option>Product Question</option>
                    <option>Styling Advice</option>
                    <option>Partnership / Press</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-text-muted">Your Message</label>
                  <textarea placeholder="Tell us how we can help…" rows={5} required value={form.message} onChange={set('message')} className="w-full bg-brand-secondary border border-border-muted px-4 py-4 text-xs outline-none focus:border-brand-gold transition-all resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-primary text-white py-6 font-bold text-xs tracking-[0.3em] uppercase hover:bg-brand-gold transition-all duration-500 shadow-xl">
                  Send Message →
                </button>
              </form>
            </div>
          </div>

          {/* CONTACT INFO CARDS */}
          <div className="lg:col-span-5 space-y-10">
            <div className="bg-bg-card p-10 border border-border-muted hover:border-brand-gold transition-colors group">
              <h3 className="font-serif text-xl text-text-primary mb-6 flex items-center gap-4">
                <span className="text-brand-gold text-2xl group-hover:scale-110 transition-transform">📍</span> Visit Us
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-4">
                LUXE Flagship Store<br />
                45-B, Zamzama Boulevard<br />
                Phase 5, DHA, Karachi, Pakistan
              </p>
              <p className="text-[10px] font-bold tracking-widest uppercase text-text-muted border-t border-border-muted pt-4">
                Mon – Sat: 10am – 9pm<br />
                Sunday: 12pm – 7pm
              </p>
            </div>

            <div className="bg-bg-card p-10 border border-border-muted hover:border-brand-gold transition-colors group">
              <h3 className="font-serif text-xl text-text-primary mb-6 flex items-center gap-4">
                <span className="text-brand-gold text-2xl group-hover:scale-110 transition-transform">📞</span> Call Us
              </h3>
              <p className="mb-4">
                <a href="tel:+922135740000" className="text-brand-contrast font-serif text-lg hover:text-brand-gold transition-colors">+92 21 3574 0000</a>
              </p>
              <p className="text-[10px] font-bold tracking-widest uppercase text-text-muted border-t border-border-muted pt-4">
                Available Mon–Sat, 9am – 8pm
              </p>
            </div>

            <div className="bg-bg-card p-10 border border-border-muted hover:border-brand-gold transition-colors group">
              <h3 className="font-serif text-xl text-text-primary mb-6 flex items-center gap-4">
                <span className="text-brand-gold text-2xl group-hover:scale-110 transition-transform">✉</span> Email Us
              </h3>
              <div className="space-y-2 mb-4">
                <a href="mailto:hello@luxe.pk" className="block text-brand-gold font-serif text-lg hover:underline transition-all">hello@luxe.pk</a>
                <a href="mailto:support@luxe.pk" className="block text-text-muted text-sm hover:text-brand-contrast transition-all italic">support@luxe.pk</a>
              </div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-text-muted border-t border-border-muted pt-4">
                We respond within 24 hours.
              </p>
            </div>

            <div className="bg-bg-card p-10 border border-border-muted hover:border-brand-gold transition-colors group">
              <h3 className="font-serif text-xl text-text-primary mb-6 flex items-center gap-4">
                <span className="text-brand-gold text-2xl group-hover:scale-110 transition-transform">🔗</span> Follow LUXE
              </h3>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {['Instagram', 'Facebook', 'Pinterest', 'TikTok'].map(s => (
                  <a key={s} href="#" className="text-[10px] font-bold tracking-widest uppercase text-text-secondary hover:text-brand-gold transition-colors border-b border-transparent hover:border-brand-gold">
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-48 text-center mb-20">
          <h4 className="text-brand-gold font-sans text-xs font-semibold tracking-[0.2em] uppercase mb-4 text-center">Common Questions</h4>
          <h2 className="font-serif text-4xl md:text-6xl font-light text-text-primary text-center">FAQ</h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq, i) => (
            <div className="border border-border-muted overflow-hidden" key={i}>
              <button 
                className="w-full flex justify-between items-center px-10 py-8 bg-white hover:bg-brand-secondary transition-all text-left" 
                type="button" 
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span className="font-serif text-lg md:text-xl text-text-primary tracking-wide">{faq.q}</span>
                <span className="text-brand-gold text-2xl font-light">{openFaq === i ? '−' : '+'}</span>
              </button>
              <div className={`transition-all duration-500 overflow-hidden ${openFaq === i ? 'max-h-[500px] border-t border-border-muted' : 'max-h-0'}`}>
                <div className="px-10 py-8 bg-brand-secondary">
                  <p className="text-text-muted text-sm leading-relaxed italic">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </main>
    </>
  )
}
