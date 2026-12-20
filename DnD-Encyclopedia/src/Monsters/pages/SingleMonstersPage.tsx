import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../../Shared/styles/main.css";
import { getMonsterDetail, type MonsterDetail } from "../api/MonsterApi";
import StatsComponent from "../components/StatsComponent.tsx";
import SpecialStatsComponent from "../components/SpecialStatsComponent";
import ActionsComponent from "../components/ActionComponent";

export default function SingleMonstersPage() {
  const { index } = useParams();
  const [item, setItem] = useState<MonsterDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!index) return;

    getMonsterDetail(index)
      .then((data) => {
        setItem(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        setIsLoading(false);
        setError(err instanceof Error ? err.message : "Failed to load monster");
      });
  }, [index]);

  if (isLoading) {
    return (
      <section className="detail-page" aria-busy="true">
        <p className="loading-handler">Loading...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="detail-page" role="alert">
        <p className="list-status">{error}</p>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="detail-page">
        <p className="list-status">Monster not found</p>
      </section>
    );
  }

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
