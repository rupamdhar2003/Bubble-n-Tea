import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Mail, Instagram, Facebook } from 'lucide-react'
import './ContactInfo.css'

export default function ContactInfo() {
  return (
    <motion.aside
      className="contact-info"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.15 }}
    >
      <div className="contact-info__card">
        <span className="eyebrow">Salt Lake outlet</span>
        <h3>The cafe</h3>

        <div className="contact-info__row">
          <MapPin size={16} />
          <div>
            <strong>GC-15, Ground Floor</strong>
            <p>1A Cross Road, Sector 3,<br />Salt Lake, Kolkata 700106</p>
          </div>
        </div>

        <div className="contact-info__row">
          <Clock size={16} />
          <div>
            <strong>Hours</strong>
            <p>10 AM &mdash; 10 PM, every day</p>
          </div>
        </div>

        <div className="contact-info__row">
          <Phone size={16} />
          <div>
            <strong>Call us</strong>
            <p><a href="tel:+913344074002">+91 33 4407 4002</a></p>
          </div>
        </div>

        <div className="contact-info__row">
          <Mail size={16} />
          <div>
            <strong>Email</strong>
            <p><a href="mailto:hello@bubblentea.cafe">hello@bubblentea.cafe</a></p>
          </div>
        </div>

        <div className="contact-info__socials">
          <a href="https://instagram.com" className="contact-info__social" aria-label="Instagram">
            <Instagram size={16} /> @bubblenteacafe
          </a>
          <a href="https://facebook.com" className="contact-info__social" aria-label="Facebook">
            <Facebook size={16} /> /bubblenteacafe
          </a>
        </div>
      </div>

      <div className="contact-info__map" aria-hidden="true">
        <MapCard />
      </div>

      <div className="contact-info__delivery">
        <h4>Or have it delivered.</h4>
        <p>We're on Zomato and Swiggy — 60-70 minute window across Salt Lake & New Town.</p>
        <div className="contact-info__delivery-cta">
          <a href="https://zomato.com" className="btn btn--ghost">Zomato</a>
          <a href="https://swiggy.com" className="btn btn--ghost">Swiggy</a>
        </div>
      </div>
    </motion.aside>
  )
}

function MapCard() {
  return (
    <svg viewBox="0 0 600 360" xmlns="http://www.w3.org/2000/svg" className="contact-map">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(43, 24, 16, 0.06)" strokeWidth="1" />
        </pattern>
        <linearGradient id="lakeG2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5A7A6A" />
          <stop offset="100%" stopColor="#2D4A3E" />
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="#EBD7BC" />
      <rect width="600" height="360" fill="url(#grid)" />

      <path d="M 0 100 Q 200 90 380 110 T 600 100" stroke="#FAF3E7" strokeWidth="14" fill="none" />
      <path d="M 0 240 Q 250 250 420 230 T 600 240" stroke="#FAF3E7" strokeWidth="10" fill="none" />
      <path d="M 150 0 Q 130 150 180 250 T 165 360" stroke="#FAF3E7" strokeWidth="10" fill="none" />
      <path d="M 420 0 Q 440 130 400 250 T 425 360" stroke="#FAF3E7" strokeWidth="10" fill="none" />

      <path d="M 0 100 Q 200 90 380 110 T 600 100" stroke="#1A0F08" strokeWidth="1" fill="none" opacity="0.15" strokeDasharray="2 4" />

      <ellipse cx="290" cy="180" rx="140" ry="80" fill="url(#lakeG2)" opacity="0.55" />
      <text x="290" y="186" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontSize="16" fill="#FAF3E7" opacity="0.7">
        Salt Lake
      </text>

      <circle cx="100" cy="80" r="3" fill="#1A0F08" opacity="0.4" />
      <text x="100" y="68" fontSize="9" textAnchor="middle" fill="#5A1F08" opacity="0.5">CC2</text>

      <circle cx="500" cy="280" r="3" fill="#1A0F08" opacity="0.4" />
      <text x="500" y="270" fontSize="9" textAnchor="middle" fill="#5A1F08" opacity="0.5">SEC V</text>

      <g transform="translate(290 180)">
        <circle r="60" fill="#C2410C" opacity="0.12">
          <animate attributeName="r" values="40;65;40" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.18;0;0.18" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle r="30" fill="#C2410C" opacity="0.25" />
        <g transform="translate(0 -10)">
          <path d="M 0 -22 C -14 -22 -22 -12 -22 0 C -22 16 0 34 0 34 C 0 34 22 16 22 0 C 22 -12 14 -22 0 -22 Z" fill="#C2410C" />
          <circle cy="-3" r="7" fill="#FAF3E7" />
        </g>
        <text y="55" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="14" fontWeight="500" fill="#1A0F08">
          Bubble N Tea
        </text>
        <text y="70" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9" fill="#5A1F08" letterSpacing="2">
          GC-15 · SECTOR 3
        </text>
      </g>
    </svg>
  )
}
