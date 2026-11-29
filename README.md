<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/enneiymyabdeljalil-ctrl/react-redux-coursework/main/assets/banners/formulaire-form-night.svg" />
  <img src="https://raw.githubusercontent.com/enneiymyabdeljalil-ctrl/react-redux-coursework/main/assets/banners/formulaire-form-day.svg" width="100%" alt="formulaire-form banner" />
</picture>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827" alt="React 19" />
  <img src="https://img.shields.io/badge/Create_React_App-5-09D3AC?style=for-the-badge&logo=createreactapp&logoColor=white" alt="Create React App" />
</p>

# Registration Form

A registration form built with controlled React inputs. One state object holds every field, and a single generic handler updates it.

## Features

- Fields: first and last name, two address lines, city, state, zip code, phone and email
- Membership selection (default: Gold) and a terms checkbox
- One `handleChange` function for text inputs, selects and checkboxes
- Submit handler that logs the data and confirms with an alert
- Styling embedded in the component

## Getting started

```bash
git clone --branch formulaire-form --single-branch https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework.git formulaire-form
cd formulaire-form
npm install
npm start
```

Then open <http://localhost:3000>.

To create a production build: `npm run build`.

## Project structure

```text
src/
├── Component/
│   └── formul.jsx      # the form
├── App.js
└── index.js
```

## What I practiced

- Controlled components
- Managing a whole form in one state object
- Handling `onChange` for different input types and `onSubmit`

---

Part of [**react-redux-coursework**](https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework): all my React and Redux practical works, one project per branch. Course: OFPPT · Développement Digital · M204.
