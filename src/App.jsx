import { useState } from 'react'
import BodyMap from './components/BodyMap.jsx'
import MuscleSelector from './components/MuscleSelector.jsx'

export default function App() {
  const [view, setView] = useState('front')
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [selectedMuscle, setSelectedMuscle] = useState(null)

  return (
    <div>
      <h1>Muscle Relief App</h1>
      <p>Region: {selectedRegion ?? '(none)'} | Muscle: {selectedMuscle ?? '(none)'}</p>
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
    </div>
  )
}
