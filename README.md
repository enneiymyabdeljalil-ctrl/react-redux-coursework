<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/enneiymyabdeljalil-ctrl/react-redux-coursework/main/assets/banners/react-0-from-react2-night.svg" />
  <img src="https://raw.githubusercontent.com/enneiymyabdeljalil-ctrl/react-redux-coursework/main/assets/banners/react-0-from-react2-day.svg" width="100%" alt="react-0-from-react2 banner" />
</picture>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827" alt="React 19" />
  <img src="https://img.shields.io/badge/Create_React_App-5-09D3AC?style=for-the-badge&logo=createreactapp&logoColor=white" alt="Create React App" />
</p>

# Student Profile Page

> **Variant branch.** The source code is identical to [`react-0-jsx-tp1`](https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework/tree/react-0-jsx-tp1). It is kept as a separate branch because it came from an earlier course repository.

A student profile page built from reusable React function components. It is the first exercise of the course: JSX syntax, component composition and layout with inline styles.

## Features

- Page composed from `Header`, `Navigation`, `ProfilPage` and `Footer`
- `ProfilPage` assembles three panels: `Detail`, `Generale` (a table of general information) and `Other`
- Flexbox layout with a responsive wrap, styled with JSX style objects
- Exercise statement included as `TP1 - JSX.pdf`

## Getting started

```bash
git clone --branch react-0-from-react2 --single-branch https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework.git react-0-from-react2
cd react-0-from-react2
npm install
npm start
```

Then open <http://localhost:3000>.

To create a production build: `npm run build`.

## Project structure

```text
src/
├── Components/
│   ├── header/Header.jsx
│   ├── navigation/Navigation.jsx
│   ├── Content/
│   │   ├── profil.jsx      # page layout
│   │   ├── detail.jsx
│   │   ├── generale.jsx
│   │   └── other.jsx
│   └── Footer/Footer.jsx
├── App.js
└── index.js
```

## What I practiced

- JSX syntax and function components
- Splitting a page into small reusable components
- Inline styles and flexbox layout

---

Part of [**react-redux-coursework**](https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework): all my React and Redux practical works, one project per branch. Course: OFPPT · Développement Digital · M204.
