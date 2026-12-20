import RootLayout from "./RootLayout";
import HydrateFallback from "./Shared/components/routes/HydrateFallback";
import NotFoundPage from "./Shared/components/routes/NotFoundPage";
import ClassesPage from "./Classes/pages/ClassesPage.tsx";
import { GuestRoute } from "./Shared/components/routes/GuestRoute";
import { ProtectedRoute } from "./Shared/components/routes/ProtectedRoute";
import MonsterPage from "./Monsters/pages/MonsterPage";
import SpellsPage from "./Spells/pages/SpellsPage";
import EquipmentPage from "./Equipment/pages/EquipmentPage";
import SingleMonstersPage from "./Monsters/pages/SingleMonstersPage";
import SingleSpellsPage from "./Spells/pages/SingleSpellsPage";
import SingleClassesPage from "./Classes/pages/SingleClassPage";
import SingleEquipmentPage from "./Equipment/pages/SingleEquipmentPage";
import AuthPage from "./Auth/Pages/AuthPage";

export const routes = [
  {
    path: "/",
    Component: RootLayout,
    HydrateFallback,
    children: [
      {
        Component: GuestRoute,
        children: [{ path: "auth", Component: AuthPage }],
      },
      {
        Component: ProtectedRoute,
        children: [
          { index: true, Component: MonsterPage },
          { path: "monster", Component: MonsterPage },
          { path: "spells", Component: SpellsPage },
          { path: "classes", Component: ClassesPage },
          { path: "equipment", Component: EquipmentPage },
          { path: "monster/:index", Component: SingleMonstersPage },
          { path: "spell/:index", Component: SingleSpellsPage },
          { path: "class/:index", Component: SingleClassesPage },
          { path: "equipment/:index", Component: SingleEquipmentPage },
        ],
      },
    ],
  },
  { path: "*", Component: NotFoundPage },
];
