<!-- Animated project header -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:15803D&height=190&section=header&text=Football%20Manager&fontSize=42&fontColor=FFFFFF&animation=fadeIn&fontAlignY=35&desc=TP9%20%7C%20React%2018%20%7C%20Classic%20Redux&descAlignY=56&descSize=17" alt="Animated Football Manager project banner" width="100%" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=18&duration=2600&pause=850&color=16A34A&center=true&vCenter=true&width=720&lines=Manage+leagues%2C+clubs%2C+players+and+matches;Explore+a+Redux-powered+football+dashboard;An+OFPPT+M204+front-end+project" alt="Animated project introduction" />
</p>

<p align="center">
  <a href="https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework/tree/tp9-redux"><img src="https://img.shields.io/badge/Branch-tp9--redux-15803D?style=for-the-badge&logo=git&logoColor=white" alt="Branch tp9-redux" /></a>
  <img src="https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=111827" alt="React 18.2" />
  <img src="https://img.shields.io/badge/Redux-4.2-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux 4.2" />
  <img src="https://img.shields.io/badge/React_Router-6-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 6" />
</p>

<p align="center">
  <strong>A football administration dashboard built with React and classic Redux.</strong><br />
  <sub>OFPPT · DEVOWFS · M204 — Développer en Front-End · 2nd year</sub>
</p>

---

## Overview

Football Manager is an educational single-page application for managing the main data of a football competition. It brings leagues, clubs, players and matches together in one dashboard.

The project focuses on React component design, application routing, classic Redux state management, asynchronous actions and reusable UI components.

## Features

| Area | What you can do |
| --- | --- |
| **Authentication** | Register, log in, log out and access protected pages |
| **Dashboard** | View summary cards and the next scheduled matches |
| **Leagues** | Load league data from an API, use fallback data, search, filter, sort, add and edit leagues |
| **Clubs** | Browse clubs, filter by league or player count, and manage club records |
| **Players** | Browse players, filter by club or position, sort and manage player records |
| **Matches** | Browse fixtures, filter by league or status, sort by date and manage match records |
| **Navigation** | Use React Router with protected application routes |

## Technology stack

<p align="left">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=111827" alt="JavaScript" />
  <img src="https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react&logoColor=111827" alt="React" />
  <img src="https://img.shields.io/badge/Redux-4.2-764ABC?style=flat-square&logo=redux&logoColor=white" alt="Redux" />
  <img src="https://img.shields.io/badge/React--Redux-8.1-764ABC?style=flat-square&logo=redux&logoColor=white" alt="React Redux" />
  <img src="https://img.shields.io/badge/React_Router-6.22-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router" />
  <img src="https://img.shields.io/badge/Redux_Thunk-2.4-764ABC?style=flat-square&logo=redux&logoColor=white" alt="Redux Thunk" />
  <img src="https://img.shields.io/badge/Create_React_App-5.0.1-09D3AC?style=flat-square&logo=create-react-app&logoColor=white" alt="Create React App" />
  <img src="https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
</p>

## Screenshots

The screenshots below show the application interface.

<table>
  <tr>
    <td align="center" width="50%"><img src="assets/images/screenshot-1.png" alt="Application screenshot 1" width="100%" /><br /><sub>Application view 01</sub></td>
    <td align="center" width="50%"><img src="assets/images/screenshot-2.png" alt="Application screenshot 2" width="100%" /><br /><sub>Application view 02</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="assets/images/screenshot-3.png" alt="Application screenshot 3" width="100%" /><br /><sub>Application view 03</sub></td>
    <td align="center" width="50%"><img src="assets/images/screenshot-4.png" alt="Application screenshot 4" width="100%" /><br /><sub>Application view 04</sub></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><img src="assets/images/screenshot-5.png" alt="Application screenshot 5" width="72%" /><br /><sub>Application view 05</sub></td>
  </tr>
</table>

## Run locally

**Requirements:** Node.js and npm.

```bash
git clone --branch tp9-redux --single-branch https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework.git
cd react-redux-coursework
npm install
npm start
```

The development server runs at [http://localhost:3000](http://localhost:3000).

To create an optimized production build:

```bash
npm run build
```

## Application workflow

1. Open `/register` and create a demo account.
2. Sign in at `/login`.
3. Use the dashboard to access leagues, clubs, players and matches.
4. Add, view or edit records from the relevant management pages.

### Main routes

| Route | Access | Purpose |
| --- | --- | --- |
| `/login` | Public | Sign in |
| `/register` | Public | Create a demo account |
| `/` | Protected | Dashboard |
| `/leagues` | Protected | League management |
| `/clubs` | Protected | Club management |
| `/players` | Protected | Player management |
| `/matchs` | Protected | Match management |
| `/about` | Protected | Project information |

## Project structure

```text
TP9/
├── assets/
│   └── images/                 # README screenshots
├── public/
│   └── index.html
├── src/
│   ├── components/             # Reusable interface components
│   ├── pages/                  # Dashboard and management pages
│   ├── redux/
│   │   ├── middleware/         # Custom logger and auth guard
│   │   ├── reducers/           # Auth, leagues, clubs, players, matches
│   │   ├── actions.js
│   │   ├── initialData.js
│   │   ├── store.js
│   │   └── types.js
│   ├── styles/                 # Global styles
│   ├── utils/                  # Shared helpers
│   ├── App.js
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```

## Redux design

- **Store:** combines the application reducers and applies middleware.
- **Actions:** contains authentication actions, CRUD actions and the asynchronous league request.
- **Reducers:** keeps authentication, leagues, clubs, players and matches in separate state slices.
- **Thunk:** handles the asynchronous league API request.
- **Logger middleware:** logs state transitions and blocks non-public actions when the user is not authenticated.

## Data and demo limitations

- League data is requested from `https://worldcup26.ir/get/soccer/leagues`. Local fallback data is used when the request fails or returns no usable leagues.
- The authentication state is stored in browser `localStorage` under `tp9_auth`.
- The other application records are kept in the Redux store and are not persisted after a full page reload.
- **This is a learning project, not a production authentication system. Do not use real passwords or sensitive information.**

## Course context

| Item | Details |
| --- | --- |
| Training | OFPPT — DEVOWFS |
| Module | M204 — Développer en Front-End |
| Level | 2nd year |
| Work | TP9 — React and Redux |

---

<p align="center">
  <sub>Built for learning and practice · React components · Classic Redux · Front-end development</sub><br />
  <a href="https://github.com/enneiymyabdeljalil-ctrl/react-redux-coursework/tree/tp9-redux">View TP9 source code</a>
</p>
