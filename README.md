<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/enneiymyabdeljalil-ctrl/react-redux-coursework/main/assets/banners/tp8-redux-budget-night.svg" />
  <img src="https://raw.githubusercontent.com/enneiymyabdeljalil-ctrl/react-redux-coursework/main/assets/banners/tp8-redux-budget-day.svg" width="100%" alt="tp8-redux-budget banner" />
</picture>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827" alt="React 19" />
  <img src="https://img.shields.io/badge/Redux-5-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux 5" />
  <img src="https://img.shields.io/badge/Create_React_App-5-09D3AC?style=for-the-badge&logo=createreactapp&logoColor=white" alt="Create React App" />
</p>

# Budget & Expense Tracker

A personal budget and expense tracker. The budget and the expenses are handled by two reducers combined into one Redux store.

## Features

- Set or modify the budget
- Add an expense (title and amount in DH) and delete it
- Expenses displayed in a table
- Summary cards showing each expense

## Getting started

```bash
git clone --branch tp8-redux-budget --single-branch https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework.git tp8-redux-budget
cd tp8-redux-budget
npm install
npm start
```

Then open <http://localhost:3000>.

To create a production build: `npm run build`.

## Project structure

```text
src/
├── Component/
│   ├── BudgetForm.jsx
│   ├── ExpenseForm.jsx
│   ├── ExpenseTable.jsx
│   ├── SummaryCards.jsx
│   └── Header.jsx
├── Redux/
│   ├── ActionsTypes.jsx
│   ├── ActionsCreators.jsx
│   ├── BudgetReducer.jsx
│   ├── ExpenseReducer.jsx
│   ├── rootReducer.jsx
│   └── Store.jsx
└── App.js
```

## What I practiced

- Action types and action creators
- Several reducers combined with a root reducer
- Reading state with `useSelector`, writing with `useDispatch`

---

Part of [**react-redux-coursework**](https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework): all my React and Redux practical works, one project per branch. Course: OFPPT · Développement Digital · M204.
