# TP9 – FIFA (React 18 + Redux)

Application de gestion des championnats, clubs, joueurs et matchs d’une fédération de football.
Module M204 – Développer en FrontEnd (DEVOWFS, 2ème année).

## Démarrage

```bash
npm install
npm start        # http://localhost:3000
```

1. Ouvrir `/register` et créer un compte (aucun utilisateur n’existe au départ).
2. Se connecter → redirection vers l’accueil.

## Stack
React 18 · Redux classique (`combineReducers`, `redux-thunk`, `loggerMiddleware` manuel) · React Router 6 · React Icons · CSS pur (design tokens, dark mode, responsive).

## Structure
```
src/
├─ components/   Navbar, ProtectedRoute, EntityForm, MatchCard, PlayerCard, Toolbar…
├─ pages/        Home, About, Login, Register, Leagues*, Clubs*, Players*, Matchs*
├─ redux/
│  ├─ reducers/  auth, league, club, player, match + index (combineReducers)
│  ├─ middleware/loggerMiddleware.js   (journalise + redirige vers /login si non connecté)
│  ├─ actions.js, types.js, initialData.js, store.js
├─ utils/helpers.js
└─ styles/global.css
```

## Notes
- Les championnats sont chargés depuis `https://worldcup26.ir/get/soccer/leagues` ; si l’API est injoignable ou renvoie un format inattendu, les 4 championnats de l’annexe sont utilisés (un bandeau l’indique).
- Les statistiques (nombre de matchs, clubs, joueurs, buts, victoires) sont calculées depuis le store.
- Seul le slice `auth` est conservé dans `localStorage` pour survivre à un rafraîchissement.
- Filtres + tri présents sur chaque page de liste.

## Captures d’écran
_Ajouter ici les captures (login, accueil, listes, détails, formulaires)._

---

## Application Screenshots

### Screenshot 1
![Application Screenshot 1](assets/images/screenshot-1.png)

### Screenshot 2
![Application Screenshot 2](assets/images/screenshot-2.png)

### Screenshot 3
![Application Screenshot 3](assets/images/screenshot-3.png)

### Screenshot 4
![Application Screenshot 4](assets/images/screenshot-4.png)

### Screenshot 5
![Application Screenshot 5](assets/images/screenshot-5.png)
