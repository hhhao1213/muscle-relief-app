import { useState } from 'react'
import musclesRaw from './data/muscles.md?raw'
import { parseMuscles } from './data/loader.js'
import BodyMap from './components/BodyMap.jsx'
import MuscleSelector from './components/MuscleSelector.jsx'
import ContentPanel from './components/ContentPanel.jsx'
import QuickAccess from './components/QuickAccess.jsx'

const ALL_REGIONS = parseMuscles(musclesRaw)

function getMuscleTitle(muscleId) {
  for (const region of ALL_REGIONS) {
    const muscle = region.muscles.find((m) => m.id === muscleId)
    if (muscle) return muscle.title
  }
  return muscleId
}

export default function App() {
  const [view, setView] = useState('front')
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [selectedMuscle, setSelectedMuscle] = useState(null)

  function handleRegionClick(regionId) {
    setSelectedRegion(regionId)
    setSelectedMuscle(null)
  }

  function handleQuickAccessSelect(muscleId) {
    setSelectedMuscle(muscleId)
    setSelectedRegion(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-header__title">肌肉疼痛緩解指南</h1>
        <p className="app-header__subtitle">點擊人體圖或快速入口，找到適合你的伸展與按摩方式</p>
      </header>

      <main className="app-main">
        <div className="left-panel">
          <BodyMap
            view={view}
            onViewChange={setView}
            onRegionClick={handleRegionClick}
          />
          <QuickAccess onMuscleSelect={handleQuickAccessSelect} />
        </div>

        <div className="right-panel">
          <MuscleSelector
            regionId={selectedRegion}
            selectedMuscleId={selectedMuscle}
            onMuscleSelect={setSelectedMuscle}
          />
          <ContentPanel
            muscleId={selectedMuscle}
            muscleTitle={selectedMuscle ? getMuscleTitle(selectedMuscle) : null}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p>人體圖來源：Bougé / Wikimedia Commons，授權 CC BY-SA</p>
      </footer>
    </div>
  )
}
