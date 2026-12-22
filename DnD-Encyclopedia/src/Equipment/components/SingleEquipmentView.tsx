import EquipmentStatsComponent from './EquipmentStatsComponent'
import EquipmentCategoriesComponent from './EquipmentsCategoriesComponent'
import EquipmentDetailsBoxComponent from './EquipmentDetailsBoxComponent'
import type { EquipmentDetail } from '../api/EquipmentApi'

export default function SingleEquipmentView({
  item,
}: {
  item: EquipmentDetail
}) {
  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>
        <p className="detail-sub">{item.equipment_category.name}</p>

        <div className="detail-grid">
          <EquipmentStatsComponent item={item} />
          <EquipmentCategoriesComponent item={item} />
        </div>

        <EquipmentDetailsBoxComponent item={item} />
      </div>
    </section>
  )
}
