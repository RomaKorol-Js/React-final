import type { MonsterDetail } from "../api/MonsterApi";

type MonsterDetailProps = {
  item: MonsterDetail;
};

function SpecialStatsComponent({ item }: MonsterDetailProps) {
  return (
    <div className="detail-box">
      <h2>Special stats</h2>
      <p>
        Senses:
        {[
          item.senses.darkvision && `darkvision ${item.senses.darkvision}`,
          item.senses.blindsight && `blindsight ${item.senses.blindsight}`,
          item.senses.tremorsense && `tremorsense ${item.senses.tremorsense}`,
          item.senses.truesight && `truesight ${item.senses.truesight}`,
          item.senses.passive_perception !== undefined &&
            `passive perception ${item.senses.passive_perception}`,
        ]
          .filter(Boolean)
          .join(" ") || "none"}
      </p>
      <p>Languages: {item.languages || "none"}</p>
      <p>Vulnerabilities: {item.damage_vulnerabilities.join(", ") || "none"}</p>
      <p>Resistances: {item.damage_resistances.join(", ") || "none"}</p>
      <p>Immunities: {item.damage_immunities.join(", ") || "none"}</p>
      <p>
        Condition immunities:
        {item.condition_immunities.map((s) => s.name).join(", ") || "none"}
      </p>
    </div>
  );
}
export default SpecialStatsComponent;
