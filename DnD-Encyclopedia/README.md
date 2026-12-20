# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

## Project info. That final project for course of React

That project will containe easy way to search info for DnD, no matter what it is spell, monster, class, equipment

To use project
use `cd DnD-Encyclopedia`
then use `npm run dev`
and in other page of terminal use `cd DnD-Encyclopedia-Backend`
then use `nodemon index.js`

and in the end go to the link `http://localhost:5173/` or link to vercel `https://dnd-encyclopedia.vercel.app/equipment`

Project use Api from `https://www.dnd5eapi.co/`

## Diagram from mermaid for to show our components

```mermaid
flowchart TD
  App --> RootLayout

  RootLayout --> AuthPage
  AuthPage --> LoginForm
  AuthPage --> RegisterForm

  RootLayout --> ClassesPage
  ClassesPage --> ItemsPageListComponent["ItemsPageListComponent × N"]

  RootLayout --> SingleClassPage
  SingleClassPage --> ClassDetailComponent
  SingleClassPage --> ClassProficienciesComponent
  SingleClassPage --> ClassSpellComponent

  RootLayout --> EquipmentPage
  EquipmentPage --> ItemsPageListComponent

  RootLayout --> SingleEquipmentPage
  SingleEquipmentPage --> EquipmentDetailsBoxComponent
  SingleEquipmentPage --> EquipmentsCategoriesComponent
  SingleEquipmentPage --> EquipmentStatsComponent

  RootLayout --> MonsterPage
  MonsterPage --> ItemsPageListComponent

  RootLayout --> SingleMonstersPage
  SingleMonstersPage --> ActionComponent
  SingleMonstersPage --> SpecialStatsComponent
  SingleMonstersPage --> StatsComponent
  SingleMonstersPage --> StatsRowComponent

  RootLayout --> SpellsPage
  SpellsPage --> ItemsPageListComponent

  RootLayout --> SingleSpellsPage
  SingleSpellsPage --> SpellDescriptionComponent
  SingleSpellsPage --> SpellSlotsComponent
  SingleSpellsPage --> SpellStatsComponent
```
