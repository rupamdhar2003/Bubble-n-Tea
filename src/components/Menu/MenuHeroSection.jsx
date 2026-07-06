import { motion } from 'framer-motion'
import './MenuHeroSection.css'

export default function MenuHeroSection() {
  return (
    <section className="menu-hero">
      <div className="menu-hero__lantern" aria-hidden="true" />
      <div className="container menu-hero__inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>The Menu</span>
          <h1 className="menu-hero__title">
            Two hundred small joys,<br />
            <span className="hero__title-italic" style={{ color: 'var(--amber-light)' }}>made the long way.</span>
          </h1>
          <p className="lead menu-hero__lead">
            Bubble tea, ramen, hand-folded wantons, kimbap, bibimbap, Italian pasta with our Asian fingerprints —
            and a small shelf of desserts. Browse, search, filter; come hungry.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
