import ItemsPageListComponent from "../../Shared/components/ItemsPageListComponent";
import { getClass, type Class } from "../api/ClassesApi";

function ClassPage() {
  return (
    <ItemsPageListComponent<Class>
      title="Class"
      basePath="/class"
      fetcher={getClass}
    />
  );
}
export default ClassPage;
