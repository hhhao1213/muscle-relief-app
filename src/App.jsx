import { useState } from 'react'
import musclesRaw from './data/muscles.md?raw'
import { parseMuscles } from './data/loader.js'
import BodyMap from './components/BodyMap.jsx'
import MuscleSelector from './components/MuscleSelector.jsx'
import ContentPanel from './components/ContentPanel.jsx'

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

  return (
    <div>
      <h1>Muscle Relief App</h1>
      <BodyMap
        view={view}
        onViewChange={setView}
        onRegionClick={(regionId) => {
          setSelectedRegion(regionId)
          setSelectedMuscle(null)
        }}
      />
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
  )
}
