// components/ClassDetailView.tsx (Presentational)
import type { ClassDetail } from '../api/ClassesApi'
import ClassCoreComponent from './ClassDetailComponent'
import ClassProficienciesComponent from './ClassProficienciesComponent'
import ClassSpellComponent from './ClassSpellComponent'

export function SingleClassesView({ item }: { item: ClassDetail }) {
  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>

        <div className="detail-grid">
          <ClassCoreComponent item={item} />
          <ClassProficienciesComponent item={item} />
        </div>
        <ClassSpellComponent item={item} />
      </div>
    </section>
  )
}
