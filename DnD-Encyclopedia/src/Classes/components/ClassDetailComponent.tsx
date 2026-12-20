import type { ClassDetail } from "../api/ClassesApi";

type ClassCoreProps = {
  item: ClassDetail;
};

export default function ClassCoreComponent({ item }: ClassCoreProps) {
  return (
    <div className="detail-box">
      <h2>Stats</h2>
      <div className="stats-row">
        <p className="Hightlight">Hit die:</p>
        <p>d{item.hit_die}</p>
      </div>
      <p>
        <span className="Hightlight">Saving throws:</span>
        {item.saving_throws.map((s) => s.name).join(", ") || "none"}
      </p>
      <p>
        <span className="Hightlight">Subclasses:</span>
        {item.subclasses.map((s) => s.name).join(", ") || "none"}
      </p>
      {item.multi_classing?.prerequisites &&
        item.multi_classing.prerequisites.length > 0 && (
          <p>
            <span className="Hightlight">Multiclassing:</span>
            {item.multi_classing.prerequisites
              .map((p) => `${p.ability_score.name} ${p.minimum_score}`)
              .join(", ")}
          </p>
        )}
      {(item.multi_classing?.proficiencies?.length ?? 0) > 0 && (
        <p>
          <span className="Hightlight">Multiclass proficiencies:</span>
          {item.multi_classing?.proficiencies?.map((p) => p.name).join(", ")}
        </p>
      )}
    </div>
  );
}
