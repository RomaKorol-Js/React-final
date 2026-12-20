import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../../Shared/styles/main.css";
import { getClassDetail, type ClassDetail } from "../api/ClassesApi";
import ClassCoreComponent from "../components/ClassDetailComponent";
import ClassProficienciesComponent from "../components/ClassProficienciesComponent";
import ClassSpellComponent from "../components/ClassSpellComponent";

export default function SingleClassesPage() {
  const { index } = useParams();
  const [item, setItem] = useState<ClassDetail | null>(null);

  useEffect(() => {
    if (!index) return;
    getClassDetail(index).then(setItem);
  }, [index]);

  if (!item) return <p>Loading...</p>;

  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>

        <div className="detail-grid">
          <ClassCoreComponent item={item} />
          <ClassProficienciesComponent item={item} />
        </div>
        <ClassSpellComponent item={item} />
      </div>
    </section>
  );
}
