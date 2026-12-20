import ItemsPageListComponent from "../../Shared/components/ItemsPageListComponent";
import { getEquipment, type Equipment } from "../api/EquipmentApi";

function EquipmentPage() {
  return (
    <ItemsPageListComponent<Equipment>
      title="Equipment"
      basePath="/equipment"
      fetcher={getEquipment}
    />
  );
}

export default EquipmentPage;
