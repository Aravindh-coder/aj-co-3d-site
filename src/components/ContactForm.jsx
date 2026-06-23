import { motion } from 'framer-motion'
import { useState } from 'react'

const WA = 'https://wa.me/919976491145'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', device: '', issue: '' })
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = () => {
    if (!form.name || !form.issue) { alert('Please fill your name and describe the issue.'); return }
    const msg = `Hello AJ & Co!\n\nName: ${form.name}\nPhone: ${form.phone}\nDevice: ${form.device}\nIssue: ${form.issue}\n\nPlease help me!`
    window.open(`${WA}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  const inputStyle = {
    width: '100%', padding: '12px 16px', borderRadius: 8, marginBottom: 16,
    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(184,134,11,0.3)',
    color: '#e0e0ff', fontFamily: 'Rajdhani,sans-serif', fontSize: '1rem', outline: 'none',
  }

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
      className="card-dark"
      style={{ maxWidth: 580, margin: '0 auto', padding: '40px 36px' }}>
      <h3 style={{ fontFamily: 'Orbitron,sans-serif', color: '#b8860b', marginBottom: 28, textAlign: 'center', fontSize: '1rem', letterSpacing: '0.08em' }}>
        Book a Service Appointment
      </h3>
      <input name="name" placeholder="Your Name *" value={form.name} onChange={handleChange} style={inputStyle} />
      <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} style={inputStyle} />
      <input name="device" placeholder="Device Model (e.g. iPhone 14)" value={form.device} onChange={handleChange} style={inputStyle} />
      <textarea name="issue" placeholder="Describe your issue *" value={form.issue} onChange={handleChange} rows={4}
        style={{ ...inputStyle, resize: 'vertical', marginBottom: 22 }} />
      <button className="btn-whatsapp" style={{ width: '100%', padding: 14, fontSize: '0.85rem' }} onClick={handleSubmit}>
        💬 Send to WhatsApp — We Reply Instantly
      </button>
      <p style={{ color: '#444', fontSize: '0.78rem', textAlign: 'center', marginTop: 14 }}>
        Clicking above opens WhatsApp with your message pre-filled
      </p>
    </motion.div>
  )
}
