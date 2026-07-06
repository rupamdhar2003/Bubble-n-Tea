import { motion } from 'framer-motion'
import { Star, Sparkles } from 'lucide-react'
import './ItemCard.css'

export default function ItemCard({ item, index }) {
  return (
    <motion.article
      className="item"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.3) }}
    >
      <div className="item__head">
        <span className={`veg-mark veg-mark--${item.veg ? 'veg' : 'nonveg'}`} aria-label={item.veg ? 'Veg' : 'Non-veg'} />
        {item.bestseller && (
          <span className="item__badge">
            <Sparkles size={11} /> Bestseller
          </span>
        )}
      </div>

      <h3 className="item__name">{item.name}</h3>

      {item.desc && <p className="item__desc">{item.desc}</p>}

      <div className="item__foot">
        <span className="item__price">₹{item.price}</span>
        {item.rating && (
          <span className="item__rating">
            <Star size={12} fill="currentColor" />
            <strong>{item.rating.toFixed(1)}</strong>
            <em>({item.ratingCount})</em>
          </span>
        )}
      </div>
    </motion.article>
  )
}
