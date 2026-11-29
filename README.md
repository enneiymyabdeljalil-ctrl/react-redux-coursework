<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/enneiymyabdeljalil-ctrl/react-redux-coursework/main/assets/banners/tp7-redux-night.svg" />
  <img src="https://raw.githubusercontent.com/enneiymyabdeljalil-ctrl/react-redux-coursework/main/assets/banners/tp7-redux-day.svg" width="100%" alt="tp7-redux banner" />
</picture>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827" alt="React 19" />
  <img src="https://img.shields.io/badge/Redux-5-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux 5" />
  <img src="https://img.shields.io/badge/Create_React_App-5-09D3AC?style=for-the-badge&logo=createreactapp&logoColor=white" alt="Create React App" />
</p>

# Potion Workshop

"Atelier d'Astréa": a potion catalogue managed with Redux. It is the first exercise where application state moves out of components into a store.

## Features

- Potion list loaded from the Redux store (3 starting potions)
- Add a potion with the `AddPotion` form
- Delete a potion and toggle it as favorite
- Reset the catalogue to its initial state
- Filter by category (all, soin, magie, protection), search and sort

## Getting started

```bash
git clone --branch tp7-redux --single-branch https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework.git tp7-redux
cd tp7-redux
npm install
npm start
```

Then open <http://localhost:3000>.

To create a production build: `npm run build`.

## Project structure

```text
src/
├── Redux/
│   ├── Actions.jsx     # ADD / DELETE / TOGGLE_FAVORITE / RESET
│   ├── Reducer.jsx
│   └── Store.jsx
├── components/
│   ├── Header.jsx
│   ├── DashboardHead.jsx
│   ├── AddPotion.jsx
│   ├── PotionCard.jsx
│   ├── PotionFilter.jsx
│   └── resetPotion.jsx
├── App.js
└── index.js
```

## What I practiced

- The Redux flow: actions, reducer, store
- `useSelector` and `useDispatch` from react-redux
- Immutable updates (`map`, `filter`, spread)

---

Part of [**react-redux-coursework**](https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework): all my React and Redux practical works, one project per branch. Course: OFPPT · Développement Digital · M204.
