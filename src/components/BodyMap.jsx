import HotspotOverlay from './HotspotOverlay.jsx'

const VIEW_LABELS = { front: '正面', back: '背面' }

export default function BodyMap({ view, onViewChange, onRegionClick }) {
  const imgSrc =
    view === 'front'
      ? '/images/body/body-front.svg'
      : '/images/body/body-back.svg'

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

      <div className="body-map__image-container" style={{ position: 'relative' }}>
        <img
          src={imgSrc}
          alt={`人體${VIEW_LABELS[view]}肌肉圖`}
          className="body-map__svg"
          draggable={false}
        />
        <HotspotOverlay view={view} onRegionClick={onRegionClick} />
      </div>
    </div>
  )
}
