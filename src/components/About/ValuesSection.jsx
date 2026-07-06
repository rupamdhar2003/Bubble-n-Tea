import { motion } from 'framer-motion'
import './ValuesSection.css'

const VALUES = [
  {
    char: '茶',
    title: 'Tea, first.',
    body: 'Real, loose-leaf, slow-steeped. The bubbles came after — and they\'re great — but the tea is why we opened the doors.',
  },
  {
    char: '手',
    title: 'By hand, every day.',
    body: 'Wantons folded at the counter through the day. Kimbap rolled fresh. Sapo rice from clay pots. We don\'t do shortcuts.',
  },
  {
    char: '客',
    title: 'For the long sit.',
    body: 'Built for the second cup, the third refill, the conversation that won\'t end. Stay as long as you like.',
  },
  {
    char: '味',
    title: 'Honest flavour.',
    body: 'No false fanciness. Korean spicy is properly spicy. Vietnamese coffee is properly bitter. Matcha is properly grassy.',
  },
]

export default function ValuesSection() {
  return (
    <section className="section about-values">
      <div className="container">
        <motion.div
          className="section-head section-head--center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">What we believe</span>
          <h2>Four small ideas<br />we keep coming back to.</h2>
        </motion.div>

        <div className="values-grid">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              className="value-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="value-card__char">{v.char}</div>
              <div>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
