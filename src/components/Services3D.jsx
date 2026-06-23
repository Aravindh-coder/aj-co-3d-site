import { motion } from 'framer-motion'

const WA = 'https://wa.me/919976491145'

const services = [
  { icon: '📱', title: 'Screen Repair', desc: 'OEM-grade replacements with 6-month warranty', price: 'From ₹500' },
  { icon: '🔋', title: 'Battery Replacement', desc: 'Original cells, guaranteed capacity restoration', price: 'From ₹999' },
  { icon: '💧', title: 'Water Damage', desc: 'Ultrasonic cleaning & component recovery', price: 'From ₹1500' },
  { icon: '⚙️', title: 'Software Fix', desc: 'Flashing, unlocking, virus removal, data recovery', price: 'From ₹299' },
  { icon: '🔌', title: 'Charging Port', desc: 'Fast-charge port replacement, same day', price: 'From ₹799' },
  { icon: '📸', title: 'Camera Repair', desc: 'Lens, sensor & OIS module repair', price: 'From ₹1200' },
  { icon: '🔊', title: 'Speaker / Mic', desc: 'Crystal-clear audio restoration', price: 'From ₹499' },
  { icon: '🛡️', title: 'Back Glass Repair', desc: 'Laser removal & original glass fitting', price: 'From ₹1800' },
]

function bookService(title) {
  const msg = `Hi AJ & Co! I want to book an appointment for: ${title}. Please let me know availability.`
  window.open(`${WA}?text=${encodeURIComponent(msg)}`, '_blank')
}

export default function Services3D() {
  return (
    <section className="cinematic-bg" style={{ minHeight: '100vh', padding: '80px 20px', zIndex: 10, position: 'relative' }}>
      <motion.h2 className="section-title"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}>
        Our Services
      </motion.h2>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 24 }}>
        {services.map((s, i) => (
          <motion.div key={i} className="card-dark"
            initial={{ opacity: 0, y: 80, rotateX: -25, scale: 0.85 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ delay: i * 0.08, duration: 0.65, type: 'spring', stiffness: 80 }}
            whileHover={{
              scale: 1.06,
              borderColor: 'rgba(0,255,204,0.7)',
              boxShadow: '0 0 35px rgba(0,255,204,0.25), 0 0 80px rgba(184,134,11,0.1)',
              y: -6
            }}
            style={{ padding: 28, textAlign: 'center', transformStyle: 'preserve-3d', perspective: 1000 }}
          >
            {/* glass shatter overlay on hover */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              style={{
                position: 'absolute', inset: 0, borderRadius: 12, pointerEvents: 'none',
                background: 'linear-gradient(135deg, rgba(200,240,255,0.04) 0%, rgba(0,255,200,0.03) 50%, transparent 100%)',
                border: '1px solid rgba(0,255,200,0.15)',
              }}
            />
            <motion.div
              initial={{ scale: 1 }}
              whileInView={{ scale: [1, 1.3, 1] }}
              transition={{ delay: i * 0.08 + 0.2, duration: 0.4 }}
              className="glass-icon" style={{ margin: "0 auto 14px" }}>
              {s.icon}
            </motion.div>
            <h3 style={{ fontFamily: 'Orbitron,sans-serif', color: '#b8860b', marginBottom: 8, fontSize: '0.95rem', letterSpacing: '0.05em' }}>{s.title}</h3>
            <p style={{ color: '#777', fontSize: '0.88rem', marginBottom: 14, lineHeight: 1.65 }}>{s.desc}</p>
            <div style={{ color: '#ffd700', fontFamily: 'Orbitron,sans-serif', fontWeight: 700, marginBottom: 18, fontSize: '0.88rem' }}>{s.price}</div>
            <button className="btn-whatsapp" style={{ width: '100%', padding: 10, fontSize: '0.75rem' }} onClick={() => bookService(s.title)}>
              💬 Book on WhatsApp
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
