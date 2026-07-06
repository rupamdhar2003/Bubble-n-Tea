import { useEffect, useMemo, useState } from 'react'
import PageTransition from '../components/PageTransition.jsx'
import MenuHeroSection from '../components/Menu/MenuHeroSection.jsx'
import MenuFilterBar from '../components/Menu/MenuFilterBar.jsx'
import MenuList from '../components/Menu/MenuList.jsx'
import { menu, allCategories } from '../data/menu.js'

const TOTAL_ALL = menu.flatMap(g => g.categories).reduce((s, c) => s + c.items.length, 0)

export default function Menu() {
  const [query, setQuery] = useState('')
  const [diet, setDiet] = useState('all')
  const [bestsellerOnly, setBestsellerOnly] = useState(false)
  const [activeSlug, setActiveSlug] = useState(allCategories[0]?.slug)

  // Same group → categories → items filtering as before.
  const filteredCats = useMemo(() => {
    const q = query.trim().toLowerCase()
    return menu.map(g => ({
      ...g,
      categories: g.categories
        .map(c => ({
          ...c,
          items: c.items.filter(i => {
            if (diet === 'veg' && !i.veg) return false
            if (diet === 'nonveg' && i.veg) return false
            if (bestsellerOnly && !i.bestseller) return false
            if (q) {
              const hay = `${i.name} ${i.desc || ''} ${c.name}`.toLowerCase()
              if (!hay.includes(q)) return false
            }
            return true
          }),
        }))
        .filter(c => c.items.length > 0),
    })).filter(g => g.categories.length > 0)
  }, [query, diet, bestsellerOnly])

  // Flatten to just the categories that have at least one matching item.
  // Each one is tagged with its parent group so we can show "Beverages › Boba".
  const visibleCats = useMemo(
    () => filteredCats.flatMap(g => g.categories.map(c => ({ ...c, group: g.group }))),
    [filteredCats],
  )

  // If filters knock the active category out, jump to the first available one.
  useEffect(() => {
    if (visibleCats.length === 0) return
    if (!visibleCats.some(c => c.slug === activeSlug)) {
      setActiveSlug(visibleCats[0].slug)
    }
  }, [visibleCats, activeSlug])

  const activeCat = visibleCats.find(c => c.slug === activeSlug) ?? null
  const totalShown = visibleCats.reduce((s, c) => s + c.items.length, 0)

  const resetFilters = () => {
    setQuery('')
    setDiet('all')
    setBestsellerOnly(false)
  }

  return (
    <PageTransition>
      <MenuHeroSection />
      <MenuFilterBar
        query={query}
        setQuery={setQuery}
        diet={diet}
        setDiet={setDiet}
        bestsellerOnly={bestsellerOnly}
        setBestsellerOnly={setBestsellerOnly}
        totalShown={totalShown}
        totalAll={TOTAL_ALL}
        categories={visibleCats}
        activeSlug={activeSlug}
        onTabClick={setActiveSlug}
      />
      <MenuList
        activeCat={activeCat}
        onReset={resetFilters}
        hasFilters={query !== '' || diet !== 'all' || bestsellerOnly}
      />
    </PageTransition>
  )
}
