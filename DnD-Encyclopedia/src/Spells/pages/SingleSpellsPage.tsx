import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../../shared/styles/main.css";
import { getSpellDetail, type SpellDetail } from "../api/SpellApi";
import SpellStatsComponent from "../components/SpellStatsComponent";
import SpellSlotsComponent from "../components/SpellSlotsComponent";
import SpellDescriptionComponent from "../components/SpellDescriptionComponent";

export default function SingleSpellsPage() {
  const { index } = useParams();
  const [item, setItem] = useState<SpellDetail | null>(null);

  useEffect(() => {
    if (!index) return;
    getSpellDetail(index).then(setItem);
  }, [index]);

  if (!item) return <p>Loading...</p>;

  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>
        <p className="detail-sub">
          Level {item.level} {item.school.name}
        </p>

        <div className="detail-grid">
          <SpellStatsComponent item={item} />
          <SpellSlotsComponent item={item} />
        </div>

        <SpellDescriptionComponent item={item} />
      </div>
    </section>
  );
}
