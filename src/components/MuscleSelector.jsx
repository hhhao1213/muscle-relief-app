import musclesRaw from '../data/muscles.md?raw'
import { parseMuscles } from '../data/loader.js'

const ALL_REGIONS = parseMuscles(musclesRaw)

export default function MuscleSelector({ regionId, selectedMuscleId, onMuscleSelect }) {
  if (!regionId) {
    return (
      <div className="muscle-selector muscle-selector--empty">
        <p>點擊左側人體圖，選擇疼痛部位</p>
      </div>
    )
  }

  const region = ALL_REGIONS.find((r) => r.id === regionId)

  if (!region) {
    return (
      <div className="muscle-selector muscle-selector--empty">
        <p>找不到對應肌肉資料</p>
      </div>
    )
  }

  return (
    <div className="muscle-selector">
      <h2 className="muscle-selector__title">{region.title}</h2>
      <div className="muscle-selector__chips">
        {region.muscles.map((muscle) => (
          <button
            key={muscle.id}
            className={`chip${selectedMuscleId === muscle.id ? ' chip--active' : ''}`}
            onClick={() => onMuscleSelect(muscle.id)}
          >
            {muscle.title}
          </button>
        ))}
      </div>
    </div>
  )
}
