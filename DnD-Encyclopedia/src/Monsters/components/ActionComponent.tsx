import type { MonsterDetail } from "../api/MonsterApi";

type MonsterDetailProps = {
  item: MonsterDetail;
};

function ActionsComponent({ item }: MonsterDetailProps) {
  return (
    <div className="detail-box">
      <h2>Actions</h2>
      {item.actions.length === 0 ? (
        <p>none</p>
      ) : (
        <ul className="detail-list">
          {item.actions.map((action, i) => (
            <li key={i}>
              <span className="Hightlight">{action.name ?? "Action"}:</span>
              <span>{action.desc ?? ""}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ActionsComponent;
