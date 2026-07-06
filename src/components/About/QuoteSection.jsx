import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import './QuoteSection.css'

export default function QuoteSection() {
  return (
    <section className="about-quote">
      <div className="container container--narrow">
        <motion.figure
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
        >
          <Quote size={42} className="about-quote__mark" />
          <blockquote>
            We weren't trying to make a restaurant. We wanted a room where Korean spicy ramen tastes like
            Korean spicy ramen — and where you can sit for three hours over one matcha and nobody asks
            you to leave.
          </blockquote>
          <figcaption>
            <span className="script">&mdash; the founders</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
