import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, ArrowRight } from 'lucide-react'
import { bestsellers } from '../../data/menu.js'
import './BestsellersSection.css'

const FEATURED = [
  { name: 'Matcha Bubble Tea', tag: 'Signature', from: '#5A7A6A', to: '#2D4A3E', accent: '#D4A574' },
  { name: 'Original Thai Tea', tag: 'Bestseller', from: '#E8A57A', to: '#C2410C', accent: '#FAF3E7' },
  { name: 'Brownie Bubble Shake', tag: 'Crowd Favourite', from: '#8B4513', to: '#3D1F0A', accent: '#E8C89C' },
  { name: 'Korean Chicken Wings', tag: 'Spicy & Sweet', from: '#C2410C', to: '#5A1F08', accent: '#F5B57B' },
  { name: 'Chicken Bibimbap', tag: 'Slow Bowl', from: '#A0432C', to: '#2B1810', accent: '#D4A574' },
  { name: 'Mozzarella Corn Dog', tag: 'Street-style', from: '#D4A574', to: '#8B4513', accent: '#FAF3E7' },
]

export default function BestsellersSection() {
  return (
    <section className="section dusk-bg">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">House Bestsellers</span>
          <h2>The ones you'll come back for.</h2>
          <p className="lead">
            Picked from {bestsellers.length} bestsellers across the menu — the dishes our regulars order with their eyes closed.
          </p>
        </motion.div>

        <div className="bestsellers__grid">
          {FEATURED.map((item, i) => (
            <motion.div
              key={item.name}
              className="best-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
            >
              <div
                className="best-card__art"
                style={{ background: `radial-gradient(circle at 50% 35%, ${item.from}, ${item.to})` }}
              >
                <BestArt accent={item.accent} variant={i} />
                <span className="best-card__tag">{item.tag}</span>
              </div>
              <div className="best-card__body">
                <h4>{item.name}</h4>
                <div className="best-card__meta">
                  <span><Star size={13} fill="currentColor" /> 4.{6 + (i % 4)}</span>
                  <Link to="/menu" className="best-card__link">View on menu <ArrowRight size={14} /></Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bestsellers__cta">
          <Link to="/menu" className="btn btn--amber btn--lg">
            Browse the full menu <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

function BestArt({ accent, variant }) {
  const v = variant % 6
  if (v === 0 || v === 1 || v === 2) {
    return (
      <svg viewBox="0 0 200 200" className="best-art">
        <ellipse cx="100" cy="170" rx="60" ry="6" fill="rgba(26,15,8,0.25)" />
        <path d="M55 60 L 62 160 Q 63 170 73 170 L 127 170 Q 137 170 138 160 L 145 60 Z" fill={accent} opacity="0.9" />
        <ellipse cx="100" cy="60" rx="45" ry="7" fill={accent} />
        <ellipse cx="100" cy="62" rx="42" ry="5" fill="rgba(26,15,8,0.4)" />
        <rect x="96" y="22" width="8" height="50" rx="2" fill="#1A0F08" opacity="0.7" />
        {[0, 1, 2, 3, 4].map(i => (
          <circle key={i} cx={75 + (i % 3) * 22 + (i > 2 ? 11 : 0)} cy={130 + (i > 2 ? 18 : 0)} r="5" fill="#1A0F08" />
        ))}
      </svg>
    )
  }
  if (v === 3) {
    return (
      <svg viewBox="0 0 200 200" className="best-art">
        {[0, 1, 2].map(i => (
          <g key={i} transform={`translate(${40 + i * 35} ${70 + i * 8}) rotate(${i * 15})`}>
            <ellipse cx="40" cy="40" rx="38" ry="20" fill={accent} />
            <ellipse cx="40" cy="38" rx="32" ry="14" fill="rgba(26,15,8,0.25)" />
            <circle cx="60" cy="35" r="3" fill={accent} opacity="0.8" />
          </g>
        ))}
      </svg>
    )
  }
  if (v === 4) {
    return (
      <svg viewBox="0 0 200 200" className="best-art">
        <path d="M 30 90 Q 100 80 170 90 L 160 150 Q 100 175 40 150 Z" fill={accent} />
        <path d="M 38 95 Q 100 88 162 95 L 156 140 Q 100 158 44 140 Z" fill="rgba(26,15,8,0.35)" />
        <circle cx="78" cy="115" r="9" fill={accent} />
        <circle cx="100" cy="105" r="8" fill={accent} />
        <circle cx="125" cy="118" r="9" fill={accent} />
        <ellipse cx="100" cy="86" rx="60" ry="4" fill={accent} opacity="0.7" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 200 200" className="best-art">
      <rect x="92" y="20" width="14" height="35" rx="2" fill="#8B4513" />
      <rect x="60" y="55" width="80" height="120" rx="40" fill={accent} />
      <path d="M70 80 Q 80 85 70 95 Q 80 100 72 110 Q 82 115 73 125" stroke="rgba(26,15,8,0.3)" strokeWidth="2" fill="none" />
      <path d="M125 75 Q 135 80 127 90 Q 137 95 128 105 Q 138 110 130 120" stroke="rgba(26,15,8,0.3)" strokeWidth="2" fill="none" />
    </svg>
  )
}
