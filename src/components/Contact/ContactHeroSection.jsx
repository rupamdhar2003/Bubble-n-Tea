import { motion } from 'framer-motion'
import './ContactHeroSection.css'

export default function ContactHeroSection() {
  return (
    <section className="contact-hero">
      <div className="contact-hero__lantern" aria-hidden="true" />
      <div className="container contact-hero__inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>Visit</span>
          <h1 className="contact-hero__title">
            Come find us in
            <br />
            <span className="hero__title-italic" style={{ color: 'var(--amber-light)' }}>Salt Lake.</span>
          </h1>
          <p className="lead contact-hero__lead">
            Walk in any day — or hold a table ahead for weekends, birthdays and the kind of evening worth planning.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
