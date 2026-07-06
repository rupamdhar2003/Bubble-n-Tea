import { motion } from 'framer-motion'
import './TimelineSection.css'

const TIMELINE = [
  { year: '2021', title: 'A small stall, a big idea', body: 'A husband-and-wife counter in Salt Lake selling four kinds of bubble tea and one bowl of bibimbap. Lines formed within a fortnight.' },
  { year: '2022', title: 'The kitchen grew', body: 'We added our hand-folded wantons, six ramen broths and a tiny dessert case. Saturdays sold out by 8 PM.' },
  { year: '2023', title: 'A proper room', body: 'Moved into GC-15 — warm lights, a long counter, a playlist that leans toward late afternoon.' },
  { year: 'Today', title: 'Two hundred small joys', body: '200+ dishes across drinks, mains, pasta and pantry. Same hands, same fold.' },
]

export default function TimelineSection() {
  return (
    <section className="section section--ink about-timeline">
      <div className="about-timeline__lantern" aria-hidden="true" />
      <div className="container container--narrow">
        <div className="section-head section-head--center">
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>How we got here</span>
          <h2 style={{ color: 'var(--paper-warm)' }}>From a stall<br />to a long afternoon.</h2>
        </div>

        <ol className="timeline">
          {TIMELINE.map((t, i) => (
            <motion.li
              key={t.year}
              className="timeline__item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="timeline__year">{t.year}</div>
              <div className="timeline__body">
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
