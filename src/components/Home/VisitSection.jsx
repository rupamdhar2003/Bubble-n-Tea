import { Link } from 'react-router-dom'
import { MapPin, Clock, Phone, ArrowRight } from 'lucide-react'
import './VisitSection.css'

export default function VisitSection() {
  return (
    <section className="section visit">
      <div className="container">
        <div className="visit__card">
          <div className="visit__copy">
            <span className="eyebrow">Salt Lake outlet</span>
            <h2>Come for the tea.<br />Stay until the lanterns come on.</h2>
            <p className="lead">
              We're a small room with warm lights, a long counter and a playlist that leans
              toward late afternoon. Walk in any day — or reserve ahead for weekends.
            </p>

            <div className="visit__details">
              <div>
                <MapPin size={18} />
                <div>
                  <strong>Find us</strong>
                  <p>GC-15, 1A Cross Road, Sector 3,<br />Salt Lake, Kolkata 700106</p>
                </div>
              </div>
              <div>
                <Clock size={18} />
                <div>
                  <strong>Open daily</strong>
                  <p>10 AM &mdash; 10 PM</p>
                </div>
              </div>
              <div>
                <Phone size={18} />
                <div>
                  <strong>Call ahead</strong>
                  <p><a href="tel:+913344074002">+91 33 4407 4002</a></p>
                </div>
              </div>
            </div>

            <div className="visit__cta">
              <Link to="/visit" className="btn btn--amber btn--lg">
                Reserve a table <ArrowRight size={18} />
              </Link>
              <Link to="/menu" className="btn btn--ghost">
                See the menu
              </Link>
            </div>
          </div>

          <div className="visit__map" aria-hidden="true">
            <MapMotif />
          </div>
        </div>
      </div>
    </section>
  )
}

function MapMotif() {
  return (
    <svg viewBox="0 0 320 360" className="map-motif" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="dot" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#C2410C" opacity="0.25" />
        </pattern>
        <linearGradient id="lakeG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5A7A6A" />
          <stop offset="100%" stopColor="#2D4A3E" />
        </linearGradient>
      </defs>
      <rect width="320" height="360" fill="url(#dot)" />
      <path d="M 0 80 Q 100 70 180 100 T 320 90" stroke="#1A0F08" strokeWidth="2" fill="none" opacity="0.3" />
      <path d="M 0 200 Q 130 220 220 200 T 320 215" stroke="#1A0F08" strokeWidth="2" fill="none" opacity="0.3" />
      <path d="M 80 0 Q 70 130 100 220 T 90 360" stroke="#1A0F08" strokeWidth="2" fill="none" opacity="0.3" />
      <path d="M 230 0 Q 240 130 220 240 T 230 360" stroke="#1A0F08" strokeWidth="2" fill="none" opacity="0.3" />

      <ellipse cx="160" cy="160" rx="80" ry="50" fill="url(#lakeG)" opacity="0.4" />

      <g transform="translate(160 145)">
        <circle r="38" fill="#C2410C" opacity="0.15" />
        <circle r="26" fill="#C2410C" opacity="0.25" />
        <path d="M 0 -18 C -12 -18 -18 -10 -18 0 C -18 14 0 28 0 28 C 0 28 18 14 18 0 C 18 -10 12 -18 0 -18 Z" fill="#C2410C" />
        <circle cy="-2" r="6" fill="#FAF3E7" />
      </g>
      <text x="160" y="225" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="14" fill="#1A0F08" fontStyle="italic">
        Bubble N Tea
      </text>
      <text x="160" y="244" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#5A1F08" letterSpacing="2">
        SECTOR 3, SALT LAKE
      </text>
    </svg>
  )
}
