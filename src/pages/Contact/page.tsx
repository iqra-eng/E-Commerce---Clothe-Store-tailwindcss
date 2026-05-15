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
      <div className="page-hero-banner">
        <h4>GET IN TOUCH</h4>
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Whether it's a question about an order, a styling query, or just a hello — our team is here.</p>
      </div>

      <main className="page">
        <div className="split-layout-wide">

          {/* CONTACT FORM */}
          <div className="form-col">
            <div className="form-container form-container-flush">
              <h3 className="form-section-title">Send a Message</h3>
              <form id="contact-form" onSubmit={handleContact}>
                <div className="form-row">
                  <div className="form-row-col">
                    <label htmlFor="c-fname">First Name</label>
                    <input type="text" id="c-fname" placeholder="Iqra" required value={form.fname} onChange={set('fname')} />
                  </div>
                  <div className="form-row-col">
                    <label htmlFor="c-lname">Last Name</label>
                    <input type="text" id="c-lname" placeholder="Ahmed" required value={form.lname} onChange={set('lname')} />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-email">Email Address</label>
                  <input type="email" id="c-email" placeholder="you@example.com" required value={form.email} onChange={set('email')} />
                </div>
                <div>
                  <label htmlFor="c-phone">Phone (optional)</label>
                  <input type="tel" id="c-phone" placeholder="+92 300 0000000" value={form.phone} onChange={set('phone')} />
                </div>
                <div>
                  <label htmlFor="c-subject">Subject</label>
                  <div className="select-container">
                    <select id="c-subject" value={form.subject} onChange={set('subject')}>
                      <option>Order Enquiry</option>
                      <option>Return / Refund</option>
                      <option>Product Question</option>
                      <option>Styling Advice</option>
                      <option>Partnership / Press</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="c-message">Your Message</label>
                  <textarea id="c-message" placeholder="Tell us how we can help…" rows={5} required
                    value={form.message} onChange={set('message')}></textarea>
                </div>
                <button type="submit" className="lg-button btn-full">Send Message →</button>
              </form>
            </div>
          </div>

          {/* CONTACT INFO CARDS */}
          <div className="info-cards-col">
            <div className="card card-full">
              <div className="card-inner-pad">
                <h3>📍 Visit Us</h3>
                <p>LUXE Flagship Store<br />45-B, Zamzama Boulevard<br />Phase 5, DHA, Karachi, Pakistan</p>
                <p className="text-muted-sm">Mon – Sat: 10am – 9pm<br />Sunday: 12pm – 7pm</p>
              </div>
            </div>
            <div className="card card-full">
              <div className="card-inner-pad">
                <h3>📞 Call Us</h3>
                <p><a href="tel:+922135740000" className="text-gold-link">+92 21 3574 0000</a></p>
                <p className="text-muted-sm">Available Mon–Sat, 9am – 8pm</p>
              </div>
            </div>
            <div className="card card-full">
              <div className="card-inner-pad">
                <h3>✉ Email Us</h3>
                <p><a href="mailto:hello@luxe.pk" className="text-gold-link">hello@luxe.pk</a></p>
                <p><a href="mailto:support@luxe.pk" className="text-muted-link">support@luxe.pk</a></p>
                <p className="text-muted-sm">We respond within 24 hours.</p>
              </div>
            </div>
            <div className="card card-full">
              <div className="card-inner-pad">
                <h3>🔗 Follow LUXE</h3>
                <div className="social-links">
                  <a href="#" className="social-link">Instagram</a>
                  <a href="#" className="social-link">Facebook</a>
                  <a href="#" className="social-link">Pinterest</a>
                  <a href="#" className="social-link">TikTok</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="section-header section-header-mt">
          <div><h4>Common Questions</h4><h2>FAQ</h2></div>
        </div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div className="faq-item" key={i}>
              <button className="border-button faq-btn" type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <span>{faq.q}</span>
                <span>{openFaq === i ? '−' : '+'}</span>
              </button>
              <div className={`faq-body${openFaq === i ? ' open' : ''}`}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>

      </main>
    </>
  )
}
