import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import './PhilosophySection.css'

const PILLARS = [
  { icon: '茶', title: 'Slow Brews', body: 'Loose-leaf, stone-ground, and steeped the long way. Real tea, then bubbles.' },
  { icon: '手', title: 'Hand-folded', body: 'Every wanton, every kimbap, rolled at the counter through the day.' },
  { icon: '夕', title: 'Evening Light', body: 'Designed to be loitered in — soft warm light, low playlist, no rush.' },
]

export default function PhilosophySection() {
  return (
    <section className="section section--ink philosophy">
      <div className="philosophy__lantern philosophy__lantern--1" aria-hidden="true" />
      <div className="philosophy__lantern philosophy__lantern--2" aria-hidden="true" />

      <div className="container container--narrow">
        <motion.div
          className="section-head section-head--center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>Our Kitchen</span>
          <h2>
            Honest cooking, slow tea
            <br />
            <span className="hero__title-italic" style={{ color: 'var(--amber-light)' }}>
              and golden hour every day.
            </span>
          </h2>
        </motion.div>

        <div className="philosophy__grid">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              className="pillar"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <div className="pillar__char">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="philosophy__cta"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Link to="/story" className="btn btn--ghost-light btn--lg">
            Read our story <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
