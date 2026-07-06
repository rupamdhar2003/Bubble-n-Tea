import { useEffect, useRef } from 'react'
import { Search, Leaf, Drumstick, Sparkles, X } from 'lucide-react'
import './MenuFilterBar.css'

export default function MenuFilterBar({
  query, setQuery,
  diet, setDiet,
  bestsellerOnly, setBestsellerOnly,
  totalShown, totalAll,
  categories, activeSlug, onTabClick,
}) {
  const tabsRef = useRef(null)

  // When the active tab changes (especially after a filter auto-switch),
  // make sure it's actually in view on mobile's horizontal scroller.
  useEffect(() => {
    const tabs = tabsRef.current
    if (!tabs) return
    const el = tabs.querySelector(`[data-slug="${activeSlug}"]`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [activeSlug])

  return (
    <div className="menu-bar">
      <div className="container menu-bar__inner">
        <div className="menu-bar__search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search a dish, ingredient, mood…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search menu"
          />
          {query && (
            <button className="menu-bar__clear" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </div>

        <div className="menu-bar__filters">
          <Chip active={diet === 'all'} onClick={() => setDiet('all')}>All</Chip>
          <Chip active={diet === 'veg'} onClick={() => setDiet('veg')} accent="veg">
            <Leaf size={13} /> Veg
          </Chip>
          <Chip active={diet === 'nonveg'} onClick={() => setDiet('nonveg')} accent="nonveg">
            <Drumstick size={13} /> Non-veg
          </Chip>
          <Chip active={bestsellerOnly} onClick={() => setBestsellerOnly(v => !v)} accent="best">
            <Sparkles size={13} /> Bestsellers
          </Chip>
        </div>

        <div className="menu-bar__count">
          <strong>{totalShown}</strong> <span>of {totalAll}</span>
        </div>
      </div>

      <div className="container menu-tabs__wrap">
        <div className="menu-tabs" role="tablist" ref={tabsRef}>
          {categories.map(c => (
            <button
              key={c.slug}
              data-slug={c.slug}
              role="tab"
              aria-selected={activeSlug === c.slug}
              className={`menu-tab ${activeSlug === c.slug ? 'is-active' : ''}`}
              onClick={() => onTabClick(c.slug)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Chip({ active, onClick, children, accent }) {
  return (
    <button
      className={`chip ${active ? 'chip--active' : ''} ${accent ? `chip--${accent}` : ''}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  )
}
