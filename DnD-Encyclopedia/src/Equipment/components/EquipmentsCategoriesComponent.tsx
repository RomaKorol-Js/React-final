import type { EquipmentDetail } from "../api/EquipmentApi";

type EquipmentCategoriesProps = {
  item: EquipmentDetail;
};

export default function EquipmentCategoriesComponent({
  item,
}: EquipmentCategoriesProps) {
  return (
    <div className="detail-box">
      <h2>Categories</h2>
      <p>
        <span className="Hightlight">Category: </span>
        {item.equipment_category.name}
      </p>
      {item.gear_category && (
        <p>
          <span className="Hightlight">Gear category: </span>
          {item.gear_category.name}
        </p>
      )}
      {item.category_range && (
        <p>
          <span className="Hightlight">Category range: </span>
          {item.category_range}
        </p>
      )}
      {item.weapon_category && (
        <p>
          <span className="Hightlight">Weapon category: </span>
          {item.weapon_category}
        </p>
      )}
      {item.weapon_range && (
        <p>
          <span className="Hightlight">Weapon range: </span>
          {item.weapon_range}
        </p>
      )}
      <p>
        <span className="Hightlight">Equipment categories: </span>
        {(item.equipment_categories ?? []).map((c) => c.name).join(", ") ||
          "none"}
      </p>
      {(item.properties?.length ?? 0) > 0 && (
        <p>
          <span className="Hightlight">Properties: </span>
          {item.properties?.map((p) => p.name).join(", ")}
        </p>
      )}
    </div>
  );
}
