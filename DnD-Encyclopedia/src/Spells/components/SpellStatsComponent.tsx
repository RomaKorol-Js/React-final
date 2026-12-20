import type { SpellDetail } from "../api/SpellApi";

type SpellCastingProps = {
  item: SpellDetail;
};

function SpellStatsComponent({ item }: SpellCastingProps) {
  return (
    <div className="detail-box">
      <h2>Spell stats</h2>
      <p>
        <span className="Hightlight">Casting time:</span>
        {item.casting_time}
      </p>
      <p>
        <span className="Hightlight">Range:</span>
        {item.range}
      </p>
      <p>
        <span className="Hightlight">Duration:</span>
        {item.duration}
      </p>
      <p>
        <span className="Hightlight">Components:</span>
        {item.components.join(", ") || "none"}
      </p>
      {item.material && (
        <p>
          <span className="Hightlight">Material:</span>
          {item.material}
        </p>
      )}
      <p>
        <span className="Hightlight">Concentration:</span>
        {item.concentration ? "Yes" : "No"}
      </p>
      <p>
        <span className="Hightlight">Ritual:</span>
        {item.ritual ? "Yes" : "No"}
      </p>
      {item.area_of_effect && (
        <p>
          <span className="Hightlight">Area of effect:</span>
          {item.area_of_effect.type} ({item.area_of_effect.size} ft)
        </p>
      )}
      {item.dc && (
        <p>
          <span className="Hightlight">Save DC:</span>
          {item.dc.dc_type.name} ({item.dc.dc_success})
        </p>
      )}
      {item.attack_type && (
        <p>
          <span className="Hightlight">Attack type:</span>
          {item.attack_type}
        </p>
      )}
    </div>
  );
}

export default SpellStatsComponent;
