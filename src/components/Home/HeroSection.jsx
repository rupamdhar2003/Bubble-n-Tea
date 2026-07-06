import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, ArrowRight, Clock } from 'lucide-react'
import './HeroSection.css'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__lantern hero__lantern--big" />
        <div className="hero__lantern hero__lantern--small" />
        <BubbleField />
      </div>

      <div className="container hero__inner">
        <motion.div
          className="hero__copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="eyebrow">Salt Lake, Kolkata &middot; Est. 2021</span>

          <h1 className="hero__title">
            An evening in the
            <br />
            <span className="hero__title-italic">Far East,</span>{' '}
            <span className="script hero__script">poured slow.</span>
          </h1>

          <p className="lead hero__lead">
            Bubble tea steeped from loose-leaf. Hand-folded wantons. Bibimbap that still sizzles.
            A small cafe of carefully made Asian comfort food, built for long afternoons.
          </p>

          <div className="hero__cta">
            <Link to="/menu" className="btn btn--primary btn--lg">
              See the menu <ArrowRight size={18} />
            </Link>
            <Link to="/visit" className="btn btn--ghost btn--lg">
              Reserve a table
            </Link>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-row">
              <Star size={14} fill="currentColor" />
              <strong>4.6</strong>
              <span>&middot; 810 dining reviews</span>
            </div>
            <div className="hero__meta-row">
              <Star size={14} fill="currentColor" />
              <strong>4.3</strong>
              <span>&middot; 1,007 delivery reviews</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero__art"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <HeroDrinkArt />
        </motion.div>
      </div>

      <div className="hero__corner-mark" aria-hidden="true">
        <Clock size={12} />
        <span>Open now &middot; 10am — 10pm</span>
      </div>
    </section>
  )
}

function HeroDrinkArt() {
  return (
    <div className="drink-art">
      <svg viewBox="0 0 360 460" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="lid" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FAF3E7" />
            <stop offset="100%" stopColor="#D4A574" />
          </radialGradient>
          <linearGradient id="cupGloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
          </linearGradient>
          <linearGradient id="tea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B4513" />
            <stop offset="50%" stopColor="#A0522D" />
            <stop offset="100%" stopColor="#5A1F08" />
          </linearGradient>
          <radialGradient id="cupShadow" cx="50%" cy="100%" r="60%">
            <stop offset="0%" stopColor="rgba(26,15,8,0.5)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        <g className="steam">
          <path d="M150 60 Q 145 40 155 25 Q 165 10 158 -5" stroke="#FAF3E7" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.4" />
          <path d="M185 55 Q 180 35 192 18 Q 200 5 196 -8" stroke="#FAF3E7" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3" />
          <path d="M215 65 Q 222 45 215 28 Q 208 12 218 0" stroke="#FAF3E7" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.35" />
        </g>

        <path d="M85 110 L 95 410 Q 96 425 110 425 L 250 425 Q 264 425 265 410 L 275 110 Z" fill="url(#tea)" />
        <path d="M85 110 L 95 410 Q 96 425 110 425 L 250 425 Q 264 425 265 410 L 275 110 Z" fill="url(#cupGloss)" opacity="0.6" />

        <ellipse cx="180" cy="110" rx="95" ry="14" fill="#FAF3E7" opacity="0.9" />
        <ellipse cx="180" cy="110" rx="95" ry="14" fill="none" stroke="#D4A574" strokeWidth="1.5" />
        <ellipse cx="180" cy="115" rx="88" ry="11" fill="#5A1F08" opacity="0.6" />

        <path d="M 90 110 Q 180 30 270 110 Z" fill="url(#lid)" opacity="0.18" />
        <path d="M 90 110 Q 180 30 270 110" fill="none" stroke="#D4A574" strokeWidth="2" opacity="0.5" />

        <rect x="170" y="20" width="14" height="120" rx="2" fill="#C2410C" />
        <rect x="173" y="20" width="3" height="120" fill="rgba(255,255,255,0.35)" />

        {Array.from({ length: 18 }).map((_, i) => {
          const cx = 110 + (i % 6) * 28 + (i % 2 ? 8 : 0)
          const cy = 280 + Math.floor(i / 6) * 40
          const r = 7 + (i % 3)
          return <circle key={i} cx={cx} cy={cy} r={r} fill="#1A0F08" />
        })}
        {Array.from({ length: 8 }).map((_, i) => (
          <circle key={`hl-${i}`} cx={108 + i * 22} cy={283 + (i % 2) * 38} r="2" fill="rgba(212,165,116,0.6)" />
        ))}

        <rect x="100" y="195" width="160" height="40" rx="4" fill="rgba(250,243,231,0.92)" />
        <text x="180" y="218" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="16" fontWeight="500" fill="#1A0F08" letterSpacing="0.5">
          BUBBLE <tspan fill="#C2410C" fontStyle="italic">N</tspan> TEA
        </text>
        <text x="180" y="231" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="6" fill="#8B4513" letterSpacing="3">
          ASIAN CAFE &middot; KOLKATA
        </text>

        <ellipse cx="180" cy="445" rx="120" ry="10" fill="url(#cupShadow)" />
      </svg>
    </div>
  )
}

function BubbleField() {
  const bubbles = Array.from({ length: 6 }).map((_, i) => ({
    left: `${10 + i * 15}%`,
    size: 8 + (i % 3) * 5,
    delay: i * 1.6,
    duration: 10 + (i % 3) * 2,
  }))
  return (
    <div className="bubble-field" aria-hidden="true">
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="bubble"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
