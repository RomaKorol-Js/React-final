import type { ClassDetail } from "../api/ClassesApi";

type ClassCoreProps = {
  item: ClassDetail;
};

export default function ClassSpellComponent({ item }: ClassCoreProps) {
  return (
    <div className="detail-box">
      {item.spellcasting && (
        <div className="detail-box">
          <h2>Spellcasting</h2>
          <p>
            <span className="Hightlight">Ability: </span>
            {item.spellcasting.spellcasting_ability.name} (level:
            {item.spellcasting.level})
          </p>
          {item.spellcasting.info.map((entry, i) => (
            <p key={i}>
              <span className="Hightlight">{entry.name}:</span>
              {entry.desc.join(" ")}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
