import type { EquipmentDetail } from "../api/EquipmentApi";

type EquipmentDetailsBoxProps = {
  item: EquipmentDetail;
};

export default function EquipmentDetailsBoxComponent({
  item,
}: EquipmentDetailsBoxProps) {
  return (
    <div className="detail-box">
      <h2>Description</h2>
      {(item.desc?.length ?? 0) === 0 ? (
        <p>none</p>
      ) : (
        <ul className="detail-list">
          {item.desc?.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      )}

      {(item.special?.length ?? 0) > 0 && (
        <>
          <h2>Special</h2>
          <ul className="detail-list">
            {item.special?.map((line, i) => (
              <li key={i}>
                <span className="Hightlight">Note: </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {(item.contents?.length ?? 0) > 0 && (
        <>
          <h2>Contents</h2>
          <ul className="detail-list">
            {item.contents?.map((entry, i) => (
              <li key={i}>
                <span className="Hightlight">{entry.item.name}: </span>
                <span>{entry.quantity}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
