import { motion } from 'framer-motion'
import './AboutHeroSection.css'

export default function AboutHeroSection() {
  return (
    <section className="about-hero">
      <div className="about-hero__lantern" aria-hidden="true" />
      <div className="container about-hero__inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>Our Story</span>
          <h1 className="about-hero__title">
            We opened a small room
            <br />
            <span className="hero__title-italic" style={{ color: 'var(--amber-light)' }}>
              and tried to fill it with afternoons.
            </span>
          </h1>
          <p className="lead about-hero__lead">
            Bubble N Tea began as a stall. Today it's a 60-seater cafe in Salt Lake. The fold, the steep,
            the playlist — everything's stayed the same.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
