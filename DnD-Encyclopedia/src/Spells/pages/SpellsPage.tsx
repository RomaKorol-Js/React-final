import ItemsPageListComponent from "../../Shared/components/ItemsPageListComponent";
import { getSpell, type Spell } from "../api/SpellApi";

function SpellsPage() {
  return (
    <ItemsPageListComponent<Spell>
      title="Spells"
      basePath="/spell"
      fetcher={getSpell}
    />
  );
}

export default SpellsPage;
