import { hotspots } from '../data/hotspots.js'

export default function HotspotOverlay({ view, onRegionClick }) {
  const zones = hotspots[view] ?? []

  return (
    <div className="hotspot-overlay-root" style={{ position: 'absolute', inset: 0 }}>
      {zones.map((spot) => (
        <div
          key={spot.id}
          className="hotspot"
          style={{
            position: 'absolute',
            top: spot.top,
            left: spot.left,
            width: spot.width,
            height: spot.height,
          }}
          onClick={() => onRegionClick(spot.regionId)}
          title={spot.label}
          aria-label={spot.label}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onRegionClick(spot.regionId)}
        />
      ))}
    </div>
  )
}
