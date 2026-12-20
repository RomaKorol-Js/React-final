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

  useEffect(() => {
    if (!index) return;
    getEquipmentDetail(index).then(setItem);
  }, [index]);

  if (!item) return <p>Loading...</p>;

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
