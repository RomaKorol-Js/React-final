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

## Diagram from mermaid to show data flow

```mermaid
flowchart
  API5e[(dnd5eapi.co)] -->|JSON| MonsterApi
  MonsterApi -->|Monster| MonsterPage
  MonsterPage --> ItemsPageListComponent
  MonsterApi -->|MonsterDetail| DetailPage
  DetailPage --> StatsComponent
  DetailPage --> SpecialStatsComponent
  DetailPage --> ActionsComponent

  API5e -->|JSON| EquipmentApi
  EquipmentApi -->|Equipment| EquipmentPage
  EquipmentPage --> ItemsPageListComponent
  EquipmentApi -->|EquipmentDetails| SingleEquipmentPage
  SingleEquipmentPage --> EquipmentDetailsBoxComponent
  SingleEquipmentPage --> EquipmentsCategoriesComponent
  SingleEquipmentPage --> EquipmentStatsComponent

  API5e -->|JSON| ClassApi
  ClassApi -->|Class| ClassPage
  ClassPage --> ItemsPageListComponent
  ClassApi -->|ClassDetails| SingleClassPage
  SingleClassPage --> ClassDetailsBoxComponent
  SingleClassPage --> ClassCategoriesComponent
  SingleClassPage --> ClassStatsComponent

  API5e -->|JSON| SpellApi
  SpellApi -->|Spell| SpellPage
  SpellPage --> ItemsPageListComponent
  SpellApi -->|SpellDetails| SingleSpellPage
  SingleSpellPage --> SpellDescriptionComponent
  SingleSpellPage --> SpellSlotsComponent
  SingleSpellPage --> SpellStatsComponent

  Postgres[(DnD-Encyclopedia-Backend)] -->|JSON| authApi
  authApi --> useAuth
  useAuth --> LoginForm[LoginForm]
  useAuth --> RegisterForm[RegisterForm]
  useAuth --> RootLayout[RootLayout]
  useAuth --> GuestRoute[GuestRoute]
  useAuth --> ProtectedRoute
  useAuth -->|auth request| authApi
```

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

(прейдеться українською оскільки обгрунтовувати щось англійською буде складно як мені так і тому хто читатиме)

## Обґрунтування обраних патернів проєктування в React

1:Структура файлів - Було обрано функцією та типом файлу, для легшої роботи із компонентами, оскільки стандартний за типом файлу, зробив би роботу із однією сторінкою довшою,коли в поточній структурі якщо я хочу знайти щось для нашої сторінки, тож було вирішено що все що стосується певної теми як от авторизація, заклинання буде йти в одну папку, але для того щоб в цій папці не було хаосу, я вирішив що також варто також сортувати його за типом

2:Розділення на компоненти - Було обрано рішення для сторінок Single[item] що певні частини в return будуть написані в окремих компонентах оскільки сторінка виглядала занадто великою та складною розбиття її на менші компоненти дозволило нам спростити її, та полегшити подальші зміни 

3:Один компонент для всіх листів (ItemsPageListComponent) - У нас було 4 ідентичні сторінки що приймали ідентичні дані лише із різними назвами, тож щоб зафіксувати єдиний стиль та функціонал та дизайн для них всіх був створений цей компонент 

4:Hook useAuth - був створений оскільки в нашій задачі нам варто було використовувати деякі значення повторно як от перевірка чи автентифіковані користувачі, або вихід та вхід, у зручному виді де ми можемо швидко знайти всі потрібні функції