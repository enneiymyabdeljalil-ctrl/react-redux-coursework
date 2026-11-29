<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/enneiymyabdeljalil-ctrl/react-redux-coursework/main/assets/banners/react-2-counter-docs-night.svg" />
  <img src="https://raw.githubusercontent.com/enneiymyabdeljalil-ctrl/react-redux-coursework/main/assets/banners/react-2-counter-docs-day.svg" width="100%" alt="react-2-counter-docs banner" />
</picture>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827" alt="React 19" />
  <img src="https://img.shields.io/badge/Create_React_App-5-09D3AC?style=for-the-badge&logo=createreactapp&logoColor=white" alt="Create React App" />
</p>

# Counter App

> **Variant branch.** The source code is identical to [`react-2-counter`](https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework/tree/react-2-counter). It is kept as a separate branch because it came from an earlier course repository.

An interactive counter that shows how React state works. The state lives in `Counter` and the value is displayed by a separate `Valeur` component.

## Features

- Counter state managed with the `useState` hook
- `Counter` (logic and buttons) and `Valeur` (value display) as separate components
- Styled buttons and a centered card layout

## Getting started

```bash
git clone --branch react-2-counter-docs --single-branch https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework.git react-2-counter-docs
cd react-2-counter-docs
npm install
npm start
```

Then open <http://localhost:3000>.

To create a production build: `npm run build`.

## Project structure

```text
src/
├── Component/
│   ├── App.jsx
│   ├── Counter.jsx     # state + buttons
│   └── Valeur.jsx      # displays the value
└── index.js
```

## What I practiced

- `useState` and re-rendering
- Passing data from a parent to a child through props
- Component composition

---

Part of [**react-redux-coursework**](https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework): all my React and Redux practical works, one project per branch. Course: OFPPT · Développement Digital · M204.
