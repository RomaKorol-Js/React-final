import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../../Shared/styles/main.css";
import { getEquipmentDetail, type EquipmentDetail } from "../api/EquipmentApi";
import EquipmentStatsComponent from "../components/EquipmentStatsComponent";
import EquipmentCategoriesComponent from "../components/EquipmentsCategoriesComponent";
import EquipmentDetailsBoxComponent from "../components/EquipmentDetailsBoxComponent";

export default function SingleEquipmentPage() {
  const { index } = useParams();
  const [item, setItem] = useState<EquipmentDetail | null>(null);
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!index) return;

    getEquipmentDetail(index)
      .then((data) => {
        setItem(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        setIsLoading(false);
        setError(
          err instanceof Error ? err.message : "Failed to load Equipment",
        );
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
        <p className="list-status">Equipment not found</p>
      </section>
    );
  }

  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>
        <p className="detail-sub">{item.equipment_category.name}</p>

        <div className="detail-grid">
          <EquipmentStatsComponent item={item} />
          <EquipmentCategoriesComponent item={item} />
        </div>

        <EquipmentDetailsBoxComponent item={item} />
      </div>
    </section>
  );
}
