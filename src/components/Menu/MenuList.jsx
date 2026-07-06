import { AnimatePresence, motion } from 'framer-motion'
import ItemCard from './ItemCard.jsx'
import './MenuList.css'

export default function MenuList({ activeCat, onReset, hasFilters }) {
  return (
    <section className="menu-list">
      <div className="container">
        <AnimatePresence mode="wait">
          {activeCat ? (
            <motion.div
              key={activeCat.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="menu-cat"
            >
              <header className="menu-cat__head">
                <span className="menu-cat__group">{activeCat.group}</span>
                <h2>{activeCat.name}</h2>
                {activeCat.blurb && <p className="menu-cat__blurb">{activeCat.blurb}</p>}
                <span className="menu-cat__count">
                  {activeCat.items.length} {activeCat.items.length === 1 ? 'dish' : 'dishes'}
                </span>
              </header>

              <div className="menu-cat__grid">
                {activeCat.items.map((item, i) => (
                  <ItemCard key={`${activeCat.slug}-${item.name}`} item={item} index={i} />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="menu-empty"
            >
              <h3>Nothing matches yet.</h3>
              <p>Try a different word, or open the filters up.</p>
              {hasFilters && (
                <button className="btn btn--primary" onClick={onReset}>
                  Reset filters
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
