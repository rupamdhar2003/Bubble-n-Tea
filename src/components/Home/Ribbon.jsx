import './Ribbon.css'

const WORDS = ['Bubble Tea', '✦', 'Wantons', '✦', 'Bibimbap', '✦', 'Ramen', '✦', 'Kimbap', '✦', 'Matcha', '✦', 'Pad Thai', '✦', 'Pasta', '✦']

export default function Ribbon() {
  return (
    <div className="ribbon">
      <div className="ribbon__track">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="ribbon__group">
            {WORDS.map((w, j) => (
              <span key={j} className={w === '✦' ? 'ribbon__dot' : 'ribbon__word'}>{w}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
