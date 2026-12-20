import RootLayout from "./RootLayout.js";
import HydrateFallback from "./Shared/components/routes/HydrateFallback.js";
import NotFoundPage from "./Shared/components/routes/NotFoundPage.js";
import ClassesPage from "./Classes/pages/ClassesPage.js";
import { GuestRoute } from "./Shared/components/routes/GuestRoute.js";
import { ProtectedRoute } from "./Shared/components/routes/ProtectedRoute.js";
import MonsterPage from "./Monsters/pages/MonsterPage.js";
import SpellsPage from "./Spells/pages/SpellsPage.js";
import EquipmentPage from "./Equipment/pages/EquipmentPage.js";
import SingleMonstersPage from "./Monsters/pages/SingleMonstersPage.js";
import SingleSpellsPage from "./Spells/pages/SingleSpellsPage.js";
import SingleClassesPage from "./Classes/pages/SingleClassPage.js";
import SingleEquipmentPage from "./Equipment/pages/SingleEquipmentPage.js";
import AuthPage from "./Auth/Pages/AuthPage.js";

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
