import contentRaw from '../data/content.md?raw'
import { parseContent } from '../data/loader.js'
import StretchCard from './StretchCard.jsx'
import MassageCard from './MassageCard.jsx'

const ALL_CONTENT = parseContent(contentRaw)

export default function ContentPanel({ muscleId, muscleTitle }) {
  if (!muscleId) {
    return (
      <div className="content-panel content-panel--empty">
        <p>選擇肌肉後，這裡會顯示對應的伸展與按摩方式</p>
      </div>
    )
  }

  const items = ALL_CONTENT[muscleId] ?? []
  const stretches = items.filter((item) => item.type === 'stretch')
  const massages = items.filter((item) => item.type === 'massage')

  if (items.length === 0) {
    return (
      <div className="content-panel content-panel--empty">
        <p>此肌肉目前尚無緩解內容，請稍後再查</p>
      </div>
    )
  }

  return (
    <div className="content-panel">
      <h2 className="content-panel__title">{muscleTitle} 緩解方式</h2>

      {stretches.length > 0 && (
        <section className="content-panel__section">
          <h3 className="content-panel__section-title">伸展動作</h3>
          <div className="content-panel__cards">
            {stretches.map((item, i) => (
              <StretchCard key={i} {...item} />
            ))}
          </div>
        </section>
      )}

      {massages.length > 0 && (
        <section className="content-panel__section">
          <h3 className="content-panel__section-title">按摩手法</h3>
          <div className="content-panel__cards">
            {massages.map((item, i) => (
              <MassageCard key={i} {...item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
