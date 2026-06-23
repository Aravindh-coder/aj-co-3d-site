import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const WA = 'https://wa.me/919976491145'
const links = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/products', 'Products'], ['/contact', 'Contact']]

export default function NavBar() {
  const loc = useLocation()
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9 }}
      style={{
        position: 'fixed', top: 0, width: '100%', zIndex: 1000,
        background: 'rgba(0,0,8,0.93)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(184,134,11,0.35)',
        padding: '13px 0',
      }}
    >
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <motion.div whileHover={{ scale: 1.05 }}
            style={{ fontFamily: 'Orbitron,sans-serif', fontSize: '1.3rem', fontWeight: 900, background: 'linear-gradient(135deg,#b8860b,#ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            AJ & Co
          </motion.div>
        </Link>
        <ul style={{ display: 'flex', listStyle: 'none', gap: 28, margin: 0, flexWrap: 'wrap' }}>
          {links.map(([path, label]) => (
            <li key={path}>
              <Link to={path} style={{
                textDecoration: 'none',
                fontFamily: 'Orbitron,sans-serif', fontSize: '0.72rem', letterSpacing: '0.1em',
                fontWeight: 700, textTransform: 'uppercase',
                color: loc.pathname === path ? '#ffd700' : '#888',
                borderBottom: loc.pathname === path ? '1px solid #b8860b' : '1px solid transparent',
                paddingBottom: 2, transition: 'color 0.3s'
              }}>{label}</Link>
            </li>
          ))}
        </ul>
        <a href={WA} target="_blank" rel="noreferrer"
          style={{ fontFamily: 'Orbitron,sans-serif', fontSize: '0.72rem', color: '#25D366', textDecoration: 'none', fontWeight: 700, padding: '9px 18px', border: '1px solid #25D366', borderRadius: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
          💬 WhatsApp Us
        </a>
      </div>
    </motion.nav>
  )
}
