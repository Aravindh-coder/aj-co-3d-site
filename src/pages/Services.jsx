import CinematicBG from '../components/CinematicBG'
import Services3D from '../components/Services3D'
import ContactForm from '../components/ContactForm'
import { motion } from 'framer-motion'

export default function Services() {
  return (
    <div>
      <CinematicBG />
      <div style={{ paddingTop: 80 }}>
        <Services3D />
        <section className="cinematic-bg" style={{ padding: '80px 20px', zIndex: 10, position: 'relative' }}>
          <motion.h2 className="section-title" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>Book a Service</motion.h2>
          <ContactForm />
        </section>
      </div>
    </div>
  )
}
