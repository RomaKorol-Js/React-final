import RootLayout from "./RootLayout.js";
import HydrateFallback from "./shared/components/HydrateFallback.jsx";
import NotFoundPage from "./shared/components/NotFoundPage.jsx";
import SpellsPage from "./main/pages/spells/SpellsPage.jsx";
import MonsterPage from "./main/pages/monsters/MonsterPage.jsx";
import ClassesPage from "./main/pages/classes/ClassesPage.jsx";
import EquipmentPage from "./main/pages/equipment/EquipmentPage.jsx";
import AuthPage from "./shared/components/Auth/AuthPage.jsx";
export const routes = [
  {
    path: "/",
    Component: RootLayout,
    HydrateFallback,
    children: [
      {
        index: true,
        path: "monsters",
        Component: MonsterPage,
      },
      { path: "spells", Component: SpellsPage },
      {
        path: "classes",
        Component: ClassesPage,
      },
      { path: "equipment", Component: EquipmentPage },
      { path: "Auth", Component: AuthPage },
    ],
  },
  { path: "*", Component: NotFoundPage },
];
