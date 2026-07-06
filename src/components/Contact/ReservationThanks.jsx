import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import './ReservationThanks.css'

export default function ReservationThanks({ form, onReset }) {
  return (
    <section className="contact-thanks">
      <motion.div
        className="container container--narrow contact-thanks__inner"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-thanks__check">
          <Check size={42} strokeWidth={2.5} />
        </div>
        <span className="script" style={{ fontSize: '2.2rem' }}>thank you, {form.name.split(' ')[0]}</span>
        <h2 className="contact-thanks__title">Your seat is being held.</h2>
        <p className="lead">
          We've noted: <strong>{form.guests} {form.guests === '1' ? 'guest' : 'guests'}</strong> on{' '}
          <strong>{new Date(form.date).toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' })}</strong>{' '}
          at <strong>{form.time}</strong>.
          We'll WhatsApp a confirmation to <strong>{form.phone}</strong> within an hour.
        </p>
        <p className="contact-thanks__note">
          If you don't hear back, call us directly — <a href="tel:+913344074002">+91 33 4407 4002</a>.
        </p>
        <button className="btn btn--primary btn--lg" onClick={onReset}>
          Make another reservation
        </button>
      </motion.div>
    </section>
  )
}
