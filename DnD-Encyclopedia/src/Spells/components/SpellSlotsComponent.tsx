import type { SpellDetail } from "../api/SpellApi";


type SpellClassesProps = {
  item: SpellDetail;
};

export default function SpellSlotsComponent({ item }: SpellClassesProps) {
  const damageSlots = item.damage?.[0]?.damage_at_slot_level;

  return (
    <div className="detail-box">
      <h2>Slots and type</h2>
      <p>
        <span className="Hightlight">Classes:</span>
        {item.classes.map((c) => c.name).join(", ") || "none"}
      </p>
      <p>
        <span className="Hightlight">Subclasses:</span>
        {item.subclasses.map((s) => s.name).join(", ") || "none"}
      </p>
      {item.damage?.[0]?.damage_type?.name && (
        <p>
          <span className="Hightlight">Damage type:</span>
          {item.damage[0].damage_type.name}
        </p>
      )}
      {damageSlots && (
        <div className="stats-row">
          {Object.entries(damageSlots).map(([slot, dice]) => (
            <span className="stats-row-item" key={slot}>
              <p className="Hightlight">Slot {slot}:</p>
              <p>{dice}</p>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
