import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={{
        background: 'linear-gradient(135deg,#0a0e27,#1a1a3e)',
        borderTop: '2px solid #00ff88',
        padding: '60px 20px 20px',
        zIndex: 10, position: 'relative'
      }}
    >
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
        gap: 40, marginBottom: 40
      }}>
        {[
          { title: 'AJ & Co', lines: ['Premium Mobile Service & Sales', "Chennai's Trusted Shop"] },
          { title: 'Contact', lines: ['📞 99764 91145', '📧 aravindhjoshua99@gmail.com', '📍 No.610 TNHB Ayapakkam, Chennai 77'] },
          { title: 'Hours', lines: ['Mon - Sun: 9:00 AM - 9:00 PM', '24/7 Emergency Support'] },
          { title: 'Follow Us', lines: ['Facebook', 'Instagram', 'WhatsApp'] },
        ].map(sec => (
          <div key={sec.title}>
            <h4 style={{ color:'#00ff88', marginBottom:15 }}>{sec.title}</h4>
            {sec.lines.map(l => <p key={l} style={{ color:'#ccc', lineHeight:1.9 }}>{l}</p>)}
          </div>
        ))}
      </div>
      <div style={{ textAlign:'center', paddingTop:20, borderTop:'1px solid rgba(0,255,136,0.2)', color:'rgba(0,255,136,0.6)' }}>
        © 2024 AJ & Co. All rights reserved.
      </div>
    </motion.footer>
  )
}
