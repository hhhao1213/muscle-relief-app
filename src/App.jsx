import { useState } from 'react'
import BodyMap from './components/BodyMap.jsx'

export default function App() {
  const [view, setView] = useState('front')
  const [selectedRegion, setSelectedRegion] = useState(null)

  return (
    <div>
      <h1>Muscle Relief App</h1>
      <p>Selected region: {selectedRegion ?? '(none)'}</p>
      <BodyMap
        view={view}
        onViewChange={setView}
        onRegionClick={setSelectedRegion}
      />
    </div>
  )
}
