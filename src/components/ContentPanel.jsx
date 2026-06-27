import contentRaw from '../data/content.md?raw'
import { parseContent } from '../data/loader.js'
import StretchCard from './StretchCard.jsx'
import MassageCard from './MassageCard.jsx'
import CheckCard from './CheckCard.jsx'

const ALL_CONTENT = parseContent(contentRaw)

export default function ContentPanel({ muscleId, muscleTitle }) {
  if (!muscleId) {
    return <div className="content-panel content-panel--empty" />
  }

  const items = ALL_CONTENT[muscleId] ?? []
  const checks = items.filter((item) => item.type === 'check')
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

      {checks.length > 0 && (
        <section className="content-panel__section">
          <h3 className="content-panel__section-title">自我檢測</h3>
          <div className="content-panel__cards">
            {checks.map((item, i) => (
              <CheckCard key={i} {...item} />
            ))}
          </div>
        </section>
      )}

      {stretches.length > 0 && (
        <section className="content-panel__section">
          <h3 className="content-panel__section-title">拉筋動作</h3>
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
