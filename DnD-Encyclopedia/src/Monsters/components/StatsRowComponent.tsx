import type { MonsterDetail } from "../api/MonsterApi";

type MonsterDetailProps = {
  item: MonsterDetail;
};

export default function StatsRowComponent({ item }: MonsterDetailProps) {
  return (
    <div className="stats-row">
      <div className="stats-row-item">
        <span>
          <p className="Hightlight">STR &nbsp;</p>
          <p>{item.strength}</p>
        </span>
        <span>
          <p className="Hightlight">DEX &nbsp;</p>
          <p>{item.dexterity}</p>
        </span>
        <span>
          <div className="Hightlight">CON &nbsp;</div>
          <div>{item.constitution}</div>
        </span>
        <span>
          <div className="Hightlight">INT &nbsp;</div>
          <div>{item.intelligence}</div>
        </span>
        <span>
          <div className="Hightlight">WIS &nbsp;</div>
          <div>{item.wisdom}</div>
        </span>
        <span>
          <div className="Hightlight">CHA &nbsp;</div>
          <div>{item.charisma}</div>
        </span>
      </div>
    </div>
  );
}
