import ItemsPageListComponent from "../../Shared/components/ItemsPageListComponent";
import { getMonster, type Monster } from "../api/MonsterApi";

function MonsterPage() {
  return (
    <ItemsPageListComponent<Monster>
      basePath="/monster"
      fetcher={getMonster}
    />
  );
}
export default MonsterPage;
