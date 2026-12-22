## Project info. That final project for course of React

Заявлений рівень проекту:B / A

Підсумок виконаних робіт: В цьому проекті було реалізовано авторизацію користувача із перевіркою цих даних через cookie, також було отримано та показано вивід великого масиву даних із сторонього апі із можливістю перегляду окремого продмета та відхилення запитів

To use project
use `cd DnD-Encyclopedia`
then use `npm run dev`
and in other page of terminal use `cd DnD-Encyclopedia-Backend`
then use `nodemon index.js`

and in the end go to the link `http://localhost:5173/` or link to vercel `https://dnd-encyclopedia.vercel.app/`

Project use Api from `https://www.dnd5eapi.co/`

## Diagram from mermaid to show data flow

```mermaid
flowchart
  API5e[(dnd5eapi.co)] -->|JSON| MonsterApi
  MonsterApi -->|Monster| MonsterPage
  MonsterPage --> ItemsPageListComponent
  MonsterPage -->|name| DetailPage
  DetailPage --> StatsComponent
  DetailPage --> SpecialStatsComponent
  DetailPage --> ActionsComponent

  API5e -->|JSON| EquipmentApi
  EquipmentApi -->|Equipment| EquipmentPage
  EquipmentPage --> ItemsPageListComponent
  EquipmentPage -->|name| SingleEquipmentPage
  SingleEquipmentPage --> EquipmentDetailsBoxComponent
  SingleEquipmentPage --> EquipmentsCategoriesComponent
  SingleEquipmentPage --> EquipmentStatsComponent

  API5e -->|JSON| ClassApi
  ClassApi -->|Class| ClassPage
  ClassPage --> ItemsPageListComponent
  ClassPage -->|name| SingleClassPage
  SingleClassPage --> ClassDetailsBoxComponent
  SingleClassPage --> ClassCategoriesComponent
  SingleClassPage --> ClassStatsComponent

  API5e -->|JSON| SpellApi
  SpellApi -->|Spell| SpellPage
  SpellPage --> ItemsPageListComponent
  SpellPage -->|name| SingleSpellPage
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
  useAuth -->|dispatch| store[store]
  store --> useAuth
  store -->|setToken| userMiddleware
  userMiddleware --> |getUserToken| authApi
  userMiddleware -->|setUserData , setUserError , clearUserData| store
  userAction --> userSlicer
  userSlicer --> store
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

## Результат перевірки Axe

auth: Було виправлено помилку що до відсутності h1 тегу, тепер користувач більш явно буде бачити на якій саме формі він

spell/ monster/ сlasses/ equipment/: не було знайдено жодних помилок

[monster/:id:]/[Classes/:id:]/[Equipment/:id:]/[spell/:id]: Було виправлено помилку контрасту та перевірено що різниця між #fe5353 із нашого стилю Hightlight та фону #2b282f дорівнює 4.54, та перевірено кожну сторінку окремо на інші проблеми

## Використання ШІ

Для проекту було використано ШІ Google Gemini(auto) для пошуку інформації як от про те як виконувати схожі задачі(наприклад як використовувати react hook form та zod але ШІ не бачить мій проект і я не сліпо копіюю код а пишу сам) та уточнення що до структури, та того чи правильно я розумію завдання
