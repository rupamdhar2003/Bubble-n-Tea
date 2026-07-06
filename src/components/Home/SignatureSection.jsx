import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import './SignatureSection.css'

export default function SignatureSection() {
  return (
    <section className="section signature">
      <div className="container">
        <div className="signature__grid">
          <motion.div
            className="signature__art"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="signature__art-inner">
              <WantonArt />
            </div>
            <div className="signature__art-meta">
              <span className="script" style={{ color: 'var(--gold)' }}>house specialty</span>
              <p>Steam-folded daily &mdash; from 11am.</p>
            </div>
          </motion.div>

          <motion.div
            className="signature__copy"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Wanton Rush</span>
            <h2>Eighteen ways to fold the perfect parcel.</h2>
            <p className="lead">
              Steamed in chilli oil, fried with plum sauce, stir-fried with garlic.
              Chicken, pork, prawn, tofu — each fold made through the day so what reaches
              the table still smells of the steamer.
            </p>

            <ul className="signature__list">
              <li><Sparkles size={16} /> 18 preparations across veg & non-veg</li>
              <li><Sparkles size={16} /> Hand-folded — no shortcuts</li>
              <li><Sparkles size={16} /> Bestseller: Steam Wonton in Chilli Oil</li>
            </ul>

            <Link to="/menu" className="btn btn--primary">
              Explore Wanton Rush <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function WantonArt() {
  return (
    <svg viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg" className="wanton-svg">
      <defs>
        <radialGradient id="bowlG" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#3D1F0A" />
          <stop offset="100%" stopColor="#1A0F08" />
        </radialGradient>
        <radialGradient id="oilG" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#E8A57A" />
          <stop offset="60%" stopColor="#C2410C" />
          <stop offset="100%" stopColor="#8B2D08" />
        </radialGradient>
      </defs>

      <ellipse cx="180" cy="200" rx="160" ry="140" fill="url(#bowlG)" />
      <ellipse cx="180" cy="190" rx="155" ry="130" fill="url(#oilG)" />
      <ellipse cx="180" cy="185" rx="140" ry="115" fill="#C2410C" opacity="0.85" />

      {[
        { x: 180, y: 170, r: 0, scale: 1.1 },
        { x: 100, y: 200, r: -25, scale: 0.95 },
        { x: 240, y: 215, r: 30, scale: 1 },
        { x: 130, y: 130, r: -15, scale: 0.85 },
        { x: 220, y: 130, r: 20, scale: 0.85 },
        { x: 80, y: 150, r: -40, scale: 0.7 },
      ].map((w, i) => (
        <g key={i} transform={`translate(${w.x} ${w.y}) rotate(${w.r}) scale(${w.scale})`}>
          <ellipse cx="0" cy="0" rx="40" ry="28" fill="#F5E6D3" />
          <ellipse cx="0" cy="0" rx="38" ry="26" fill="#E8C89C" />
          <path d="M -30 -10 Q -15 -25 0 -18 Q 15 -25 30 -10 Q 25 5 0 0 Q -25 5 -30 -10 Z" fill="#D4A574" opacity="0.7" />
          <path d="M -20 -5 Q 0 -15 20 -5" stroke="#8B4513" strokeWidth="1.5" fill="none" opacity="0.5" />
          <circle cx="-15" cy="3" r="2" fill="#C2410C" opacity="0.8" />
          <circle cx="14" cy="-2" r="1.5" fill="#C2410C" opacity="0.8" />
        </g>
      ))}

      {Array.from({ length: 30 }).map((_, i) => {
        const angle = (i * 360 / 30) * (Math.PI / 180)
        const dist = 80 + (i % 3) * 25
        const x = 180 + Math.cos(angle) * dist
        const y = 200 + Math.sin(angle) * (dist * 0.75)
        return <circle key={i} cx={x} cy={y} r="2" fill={i % 3 === 0 ? '#5A7A6A' : '#F5E6D3'} opacity="0.85" />
      })}

      <g transform="rotate(-25 180 200)">
        <rect x="240" y="20" width="6" height="180" rx="2" fill="#8B4513" />
        <rect x="252" y="10" width="6" height="190" rx="2" fill="#3D1F0A" />
      </g>
    </svg>
  )
}
