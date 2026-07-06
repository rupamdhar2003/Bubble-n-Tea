import { motion } from 'framer-motion'
import { Calendar, Clock, Users, ArrowRight } from 'lucide-react'
import './ReservationForm.css'

const OCCASIONS = ['A casual catch-up', 'Birthday', 'Date night', 'Work / team', 'Something else']
const TIMES = ['10:30', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00']
const GUESTS = ['1','2','3','4','5','6','7','8','9','10+']

export default function ReservationForm({ form, errors, onChange, onSubmit }) {
  return (
    <motion.div
      className="contact-form-wrap"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="contact-form-head">
        <span className="eyebrow">Reserve a table</span>
        <h2>Tell us a little, we'll take it from there.</h2>
      </div>

      <form onSubmit={onSubmit} className="contact-form" noValidate>
        <div className="form-row">
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              type="text"
              className="input"
              value={form.name}
              onChange={(e) => onChange('name', e.target.value)}
              placeholder="Aanya Mukherjee"
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className="field__error">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              type="tel"
              className="input"
              value={form.phone}
              onChange={(e) => onChange('phone', e.target.value)}
              placeholder="+91 98765 43210"
              aria-invalid={!!errors.phone}
            />
            {errors.phone && <span className="field__error">{errors.phone}</span>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="input"
            value={form.email}
            onChange={(e) => onChange('email', e.target.value)}
            placeholder="you@email.com"
            aria-invalid={!!errors.email}
          />
          {errors.email && <span className="field__error">{errors.email}</span>}
        </div>

        <div className="form-row form-row--3">
          <div className="field">
            <label htmlFor="date"><Calendar size={12} /> Date</label>
            <input
              id="date"
              type="date"
              className="input"
              value={form.date}
              onChange={(e) => onChange('date', e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              aria-invalid={!!errors.date}
            />
            {errors.date && <span className="field__error">{errors.date}</span>}
          </div>
          <div className="field">
            <label htmlFor="time"><Clock size={12} /> Time</label>
            <select id="time" className="select" value={form.time} onChange={(e) => onChange('time', e.target.value)} aria-invalid={!!errors.time}>
              <option value="">Pick a time</option>
              {TIMES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.time && <span className="field__error">{errors.time}</span>}
          </div>
          <div className="field">
            <label htmlFor="guests"><Users size={12} /> Guests</label>
            <select id="guests" className="select" value={form.guests} onChange={(e) => onChange('guests', e.target.value)}>
              {GUESTS.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>

        <div className="field">
          <label>What's the occasion?</label>
          <div className="occasion-grid">
            {OCCASIONS.map(o => (
              <button
                key={o}
                type="button"
                className={`occasion ${form.occasion === o ? 'is-active' : ''}`}
                onClick={() => onChange('occasion', o)}
              >
                {o}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="notes">Anything else? (Allergies, seating preference, surprise)</label>
          <textarea
            id="notes"
            className="textarea"
            value={form.notes}
            onChange={(e) => onChange('notes', e.target.value)}
            placeholder="A window seat would be lovely…"
          />
        </div>

        <button type="submit" className="btn btn--amber btn--lg contact-form__submit">
          Hold my table <ArrowRight size={18} />
        </button>
        <p className="contact-form__fineprint">
          We confirm reservations within an hour, between 10 AM and 9 PM. For same-day reservations within
          the hour, please call us instead.
        </p>
      </form>
    </motion.div>
  )
}
