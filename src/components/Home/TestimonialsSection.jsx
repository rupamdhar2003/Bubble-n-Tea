import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import './TestimonialsSection.css'

const PRESS = [
  { author: 'Aanya M.', text: 'The matcha is properly grassy and the wantons swim in the best chilli oil I\'ve had outside Sichuan. Salt Lake\'s best secret.' },
  { author: 'Rishi K.', text: 'Brownie bubble shake is criminal. I ordered three. I am not okay.' },
  { author: 'Sara D.', text: 'It feels like an evening in Seoul without leaving Salt Lake — warm lights, soft jazz and bibimbap that actually sizzles.' },
]

export default function TestimonialsSection() {
  return (
    <section className="section testimonials section--paper-deep">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Word of mouth</span>
          <h2>What folks say after.</h2>
        </div>

        <div className="testimonials__grid">
          {PRESS.map((t, i) => (
            <motion.figure
              key={t.author}
              className="quote-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Quote size={28} className="quote-card__mark" />
              <blockquote>{t.text}</blockquote>
              <figcaption>
                <div className="quote-card__avatar">{t.author.charAt(0)}</div>
                <div>
                  <strong>{t.author}</strong>
                  <span><Star size={11} fill="currentColor" /> Verified diner</span>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
