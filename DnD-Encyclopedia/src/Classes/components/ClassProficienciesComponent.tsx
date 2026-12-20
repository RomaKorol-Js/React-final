import type { ClassDetail } from "../api/ClassesApi";

type ClassProficienciesProps = {
  item: ClassDetail;
};

export default function ClassProficienciesComponent({
  item,
}: ClassProficienciesProps) {
  return (
    <div className="detail-box">
      <h2>Proficiencies &amp; Equipment</h2>
      <p>
        <span className="Hightlight">Proficiencies: </span>
        {item.proficiencies.map((p) => p.name).join(", ") || "none"}
      </p>
      {item.starting_equipment.length > 0 && (
        <ul className="detail-list">
          {item.starting_equipment.map((entry, i) => (
            <li key={i}>
              <span className="Hightlight">{entry.equipment.name}: </span>
              <span>{entry.quantity}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
