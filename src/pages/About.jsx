import { motion } from 'framer-motion'
import CinematicBG from '../components/CinematicBG'

const WA = 'https://wa.me/919976491145'

const stats = [
  { num: '10+', label: 'Years Experience' },
  { num: '15K+', label: 'Devices Repaired' },
  { num: '4.9 ★', label: 'Customer Rating' },
  { num: '1 Day', label: 'Avg Turnaround' },
]

const sections = [
  { title: 'Our Mission', body: 'To offer world-class mobile repair and accessories at fair, transparent prices with a no-nonsense warranty on every job.' },
  { title: 'Our Team', body: 'Our certified technicians have handled everything from shattered OLED panels to deep water-damage recovery.' },
  { title: 'Why Choose Us', body: 'We use only genuine or OEM-quality parts. We give you a quote before we touch anything. If we cannot fix it, you do not pay.' },
  { title: 'Visit Us', body: 'No.610 TNHB Ayapakkam, Chennai 600077. Open every day, 9 AM to 9 PM. Walk in or WhatsApp us first for faster service.' },
]

export default function About() {
  return (
    <div>
      <CinematicBG />
      <div className="cinematic-bg" style={{ minHeight: '100vh', padding: '120px 20px 80px', zIndex: 10, position: 'relative' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ textAlign: 'center', marginBottom: 65 }}>
            <h1 className="section-title">Who We Are</h1>
            <p style={{ color: '#777', fontSize: '1.1rem', lineHeight: 1.9, maxWidth: 660, margin: '0 auto' }}>
              AJ and Co was born from a simple belief — every person deserves a phone that works perfectly. We started as a small repair bench in Ayapakkam and grew into Chennai's most trusted mobile service destination.
            </p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 20, marginBottom: 60 }}>
            {stats.map((s, i) => (
              <motion.div key={s.label} className="card-dark"
                initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                style={{ padding: 28, textAlign: 'center' }}>
                <div style={{ fontFamily: 'Orbitron,sans-serif', fontSize: '1.8rem', fontWeight: 900, background: 'linear-gradient(135deg,#b8860b,#ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.num}</div>
                <div style={{ color: '#666', fontSize: '0.82rem', marginTop: 8 }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
          {sections.map((sec, i) => (
            <motion.div key={sec.title} className="card-dark"
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              style={{ padding: '30px 34px', marginBottom: 20 }}>
              <h3 style={{ fontFamily: 'Orbitron,sans-serif', color: '#b8860b', marginBottom: 12, fontSize: '0.92rem' }}>{sec.title}</h3>
              <p style={{ color: '#888', lineHeight: 1.9 }}>{sec.body}</p>
            </motion.div>
          ))}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} style={{ textAlign: 'center', marginTop: 50 }}>
            <button className="btn-whatsapp" style={{ padding: '14px 36px', fontSize: '0.9rem' }} onClick={() => window.open(WA, '_blank')}>
              💬 Chat With Us on WhatsApp
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
