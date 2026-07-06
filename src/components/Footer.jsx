import { Link } from 'react-router-dom'
import { Instagram, Facebook, Phone, MapPin, Clock } from 'lucide-react'
import Logo from './Logo.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__lantern footer__lantern--1" aria-hidden="true" />
      <div className="footer__lantern footer__lantern--2" aria-hidden="true" />

      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo size={48} light />
            <p className="footer__tagline">
              Bubble tea, hand-folded wantons and a slow afternoon in the Far East — served in Salt Lake.
            </p>
            <div className="footer__socials">
              <a href="https://instagram.com" aria-label="Instagram" className="footer__social">
                <Instagram size={18} />
              </a>
              <a href="https://facebook.com" aria-label="Facebook" className="footer__social">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Visit</h4>
            <div className="footer__row"><MapPin size={15} /><span>GC-15, 1A Cross Road,<br />Sector 3, Salt Lake,<br />Kolkata 700106</span></div>
            <div className="footer__row"><Clock size={15} /><span>10 AM &mdash; 10 PM, daily</span></div>
            <div className="footer__row"><Phone size={15} /><a href="tel:+913344074002">+91 33 4407 4002</a></div>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Explore</h4>
            <Link to="/menu" className="footer__link">Full Menu</Link>
            <Link to="/story" className="footer__link">Our Story</Link>
            <Link to="/visit" className="footer__link">Reserve a Table</Link>
            <a href="https://zomato.com" className="footer__link">Order on Zomato</a>
            <a href="https://swiggy.com" className="footer__link">Order on Swiggy</a>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Newsletter</h4>
            <p className="footer__small">
              Monthly menu drops, secret pop-ups and one good poem.
            </p>
            <form className="footer__form" onSubmit={(e) => { e.preventDefault(); alert('Thanks — you\'re on the list.') }}>
              <input type="email" placeholder="your@email.com" required aria-label="Email" />
              <button type="submit">Join</button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Bubble N Tea Asian Cafe. Brewed with care in Kolkata.</p>
          <p className="footer__credits">
            <span className="script" style={{ color: 'var(--gold)' }}>thank you for visiting</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
