import { useState } from 'react'
import { quickAccess } from '../data/quickAccess.js'
import musclesRaw from '../data/muscles.md?raw'
import { parseMuscles } from '../data/loader.js'

const ALL_REGIONS = parseMuscles(musclesRaw)

function getMuscleTitle(muscleId) {
  for (const region of ALL_REGIONS) {
    const muscle = region.muscles.find((m) => m.id === muscleId)
    if (muscle) return muscle.title
  }
  return muscleId
}

export default function QuickAccess({ onMuscleSelect }) {
  const [activeTab, setActiveTab] = useState(quickAccess[0].id)

  const currentTab = quickAccess.find((tab) => tab.id === activeTab)

  return (
    <div className="quick-access">
      <h2 className="quick-access__title">快速入口</h2>

      <div className="quick-access__tabs">
        {quickAccess.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn${activeTab === tab.id ? ' tab-btn--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="quick-access__chips">
        {currentTab?.muscles.map((muscleId) => (
          <button
            key={muscleId}
            className="chip"
            onClick={() => onMuscleSelect(muscleId)}
          >
            {getMuscleTitle(muscleId)}
          </button>
        ))}
      </div>
    </div>
  )
}
