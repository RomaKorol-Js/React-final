import RootLayout from "./RootLayout.jsx";
import HydrateFallback from "./shared/components/HydrateFallback.jsx";
import NotFoundPage from "./shared/components/NotFoundPage.jsx";

export const routes = [
  {
    path: "/",
    Component: RootLayout,
    HydrateFallback,
  },
  { path: "*", Component: NotFoundPage },
];
