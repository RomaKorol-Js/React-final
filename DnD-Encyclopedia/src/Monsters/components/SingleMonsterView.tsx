import type { MonsterDetail } from '../api/MonsterApi'
import ActionsComponent from './ActionComponent'
import SpecialStatsComponent from './SpecialStatsComponent'
import StatsComponent from './StatsComponent'

export default function SingleMonsterView({ item }: { item: MonsterDetail }) {
  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>
        <p className="detail-sub">
          {item.size} {item.type} · {item.alignment}
        </p>

        <div className="detail-grid">
          <StatsComponent item={item} />
          <SpecialStatsComponent item={item} />
        </div>

        <ActionsComponent item={item} />
      </div>
    </section>
  )
}
