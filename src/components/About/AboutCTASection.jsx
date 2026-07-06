import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import './AboutCTASection.css'

export default function AboutCTASection() {
  return (
    <section className="section about-cta">
      <div className="container container--narrow text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="script" style={{ fontSize: '2.2rem' }}>so &mdash;</span>
          <h2 style={{ marginTop: '0.5rem' }}>Come sit. We saved you a seat.</h2>
          <p className="lead" style={{ marginTop: '1rem', marginBottom: '2.5rem' }}>
            The menu is long. The light is warm. Bring someone.
          </p>
          <div className="about-cta__buttons">
            <Link to="/visit" className="btn btn--primary btn--lg">Reserve a table <ArrowRight size={18} /></Link>
            <Link to="/menu" className="btn btn--ghost btn--lg">Browse the menu</Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
