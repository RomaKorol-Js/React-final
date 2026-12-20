import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../../shared/styles/main.css";
import { getMonsterDetail, type MonsterDetail } from "../api/MonsterApi";
import StatsComponent from "../components/StatsComponent.tsx";
import SpecialStatsComponent from "../components/SpecialStatsComponent";
import ActionsComponent from "../components/ActionComponent";

export default function SingleMonstersPage() {
  const { index } = useParams();
  const [item, setItem] = useState<MonsterDetail | null>(null);

  useEffect(() => {
    if (!index) return;
    getMonsterDetail(index).then(setItem);
  }, [index]);

  if (!item) return <p>Loading...</p>;

  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>
        <p className="detail-sub">
          {item.size} {item.type} · {item.alignment}
        </p>

        <div className="detail-grid">
          <StatsComponent item={item} />
          <SpecialStatsComponent item={item} />
        </div>

        <ActionsComponent item={item} />
      </div>
    </section>
  );
}
