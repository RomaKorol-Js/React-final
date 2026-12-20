import type { EquipmentDetail } from "../api/EquipmentApi";

type EquipmentStatsProps = {
  item: EquipmentDetail;
};

export default function EquipmentStatsComponent({ item }: EquipmentStatsProps) {
  return (
    <div className="detail-box">
      <h2>Stats</h2>
      <div className="stats-row">
        <span className="stats-row-item">
          <div className="Hightlight">Cost:</div>
          <div>
            {item.cost.quantity} {item.cost.unit}
          </div>
        </span>
        <span className="stats-row-item">
          <div className="Hightlight">Weight:</div>
          <div>{item.weight !== undefined ? `${item.weight} lb` : "none"}</div>
        </span>
      </div>

      {item.armor_class && (
        <p>
          <span className="Hightlight">Armor class: </span>
          {[
            item.armor_class.base,
            item.armor_class.dex_bonus && "DEX",
            item.armor_class.max_bonus && `max ${item.armor_class.max_bonus}`,
          ]
            .filter(Boolean)
            .join(" and ")}
        </p>
      )}
      {item.damage && (
        <p>
          <span className="Hightlight">Damage:</span>
          {item.damage.damage_dice} ({item.damage.damage_type.name})
        </p>
      )}
      {item.two_handed_damage && (
        <p>
          <span className="Hightlight">Two-handed damage:</span>
          {item.two_handed_damage.damage_dice} (
          {item.two_handed_damage.damage_type.name})
        </p>
      )}
      {(item.range?.normal || item.range?.long) && (
        <p>
          <span className="Hightlight">Range: </span>
          {[item.range.normal, item.range.long].filter(Boolean).join(" / ")} ft
        </p>
      )}
    </div>
  );
}
