import { motion } from 'framer-motion'
import CinematicBG from '../components/CinematicBG'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  return (
    <div>
      <CinematicBG />
      <section className="cinematic-bg" style={{ minHeight: '100vh', padding: '120px 20px 80px', zIndex: 10, position: 'relative' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ textAlign: 'center', marginBottom: 50 }}>
          <h1 className="section-title">Get in Touch</h1>
          <p style={{ color: '#777', fontSize: '1rem', fontFamily: 'Rajdhani,sans-serif' }}>We reply on WhatsApp within minutes · Open 9 AM – 9 PM daily</p>
        </motion.div>
        <ContactForm />
        <div style={{ maxWidth: 580, margin: '40px auto 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[
            { label: 'Address', val: 'No.610 TNHB Ayapakkam, Chennai 600077' },
            { label: 'Phone', val: '99764 91145' },
            { label: 'Hours', val: '9 AM – 9 PM, Every Day' },
            { label: 'WhatsApp', val: 'wa.me/919976491145' },
          ].map(item => (
            <div key={item.label} className="card-dark" style={{ padding: '18px 20px' }}>
              <div style={{ fontFamily: 'Orbitron,sans-serif', color: '#b8860b', fontSize: '0.65rem', letterSpacing: '0.1em', marginBottom: 6 }}>{item.label}</div>
              <div style={{ color: '#ccc', fontSize: '0.9rem' }}>{item.val}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
