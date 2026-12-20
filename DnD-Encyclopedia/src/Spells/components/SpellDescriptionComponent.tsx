import type { SpellDetail } from "../api/SpellApi";

type SpellDescriptionProps = {
  item: SpellDetail;
};

export default function SpellDescriptionComponent({
  item,
}: SpellDescriptionProps) {
  return (
    <div className="detail-box">
      <h2>Description</h2>
      <ul className="detail-list">
        {item.desc.map((paragraph, i) => (
          <li key={i}>
            <span className="Hightlight">Part:&nbsp;</span>
            <span>{i + 1}</span>
            <p>{paragraph}</p>
          </li>
        ))}
      </ul>

      {item.higher_level && item.higher_level.length > 0 && (
        <>
          <h2>At Higher Levels</h2>
          <ul className="detail-list">
            {item.higher_level.map((line, i) => (
              <li key={i}>
                <span className="Hightlight">Higher level:</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
