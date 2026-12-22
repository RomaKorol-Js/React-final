import type { SpellDetail } from '../api/SpellApi'
import SpellDescriptionComponent from './SpellDescriptionComponent'
import SpellSlotsComponent from './SpellSlotsComponent'
import SpellStatsComponent from './SpellStatsComponent'

export default function SingleSpellView({
  item,
}: {
  item: SpellDetail
}) {
  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>
        <p className="detail-sub">
          Level {item.level} {item.school.name}
        </p>

        <div className="detail-grid">
          <SpellStatsComponent item={item} />
          <SpellSlotsComponent item={item} />
        </div>

        <SpellDescriptionComponent item={item} />
      </div>
    </section>
  )
}
