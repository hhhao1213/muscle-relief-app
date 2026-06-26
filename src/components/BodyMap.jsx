import { useEffect, useRef, useState } from 'react'

// SVG viewBox: 513.88721 x 820.68377
// Coordinate boundaries derived from Catalan text label positions in the SVG

function classifyFront(x, y) {
  if (y < 165) return 'neck'
  if (y < 290) {
    if (x < 168 || x > 348) return 'shoulder'
    return 'chest'
  }
  if (y < 500) {
    if (x < 158 || x > 355) return 'arm'
    return 'core'
  }
  if (y < 660) return 'legs'
  return 'legs'
}

function classifyBack(x, y) {
  if (y < 165) return 'neck'
  if (y < 290) {
    if (x < 168 || x > 348) return 'shoulder'
    return 'upper-back'
  }
  if (y < 500) {
    if (x < 158 || x > 355) return 'arm'
    return 'lower-back'
  }
  if (y < 580) return 'glute'
  return 'legs'
}

const VIEW_LABELS = { front: '正面', back: '背面' }

export default function BodyMap({ view, onViewChange, onRegionClick }) {
  const containerRef = useRef(null)
  const [svgContent, setSvgContent] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const url =
      view === 'front'
        ? '/images/body/body-front.svg'
        : '/images/body/body-back.svg'
    fetch(url)
      .then((r) => r.text())
      .then((text) => {
        setSvgContent(text)
        setLoading(false)
      })
  }, [view])

  const handleClick = (e) => {
    const target = e.target
    if (target.tagName.toLowerCase() !== 'path') return

    const svgEl = containerRef.current?.querySelector('svg')
    if (!svgEl) return

    const rect = svgEl.getBoundingClientRect()
    const vb = svgEl.viewBox.baseVal
    const x = ((e.clientX - rect.left) / rect.width) * vb.width
    const y = ((e.clientY - rect.top) / rect.height) * vb.height

    const classify = view === 'front' ? classifyFront : classifyBack
    const regionId = classify(x, y)
    if (regionId) onRegionClick(regionId)
  }

  return (
    <div className="body-map">
      <div className="body-map__toggle">
        {['front', 'back'].map((v) => (
          <button
            key={v}
            className={`toggle-btn${view === v ? ' toggle-btn--active' : ''}`}
            onClick={() => onViewChange(v)}
          >
            {VIEW_LABELS[v]}
          </button>
        ))}
      </div>

      <div
        ref={containerRef}
        className="body-map__inline-svg"
        onClick={handleClick}
      >
        {loading ? (
          <div className="body-map__loading">載入中…</div>
        ) : (
          <div dangerouslySetInnerHTML={{ __html: svgContent }} />
        )}
      </div>
    </div>
  )
}
