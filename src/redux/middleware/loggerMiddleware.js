import { LOGIN_SUCCESS, LOGIN_FAIL, REGISTER, LOGOUT, CLEAR_AUTH_ERROR } from "../types";

// Actions autorisées sans être connecté
const PUBLIC_ACTIONS = [LOGIN_SUCCESS, LOGIN_FAIL, REGISTER, LOGOUT, CLEAR_AUTH_ERROR];
const PUBLIC_PATHS = ["/login", "/register"];

/**
 * 1) Journalise chaque action (état précédent, action, nouvel état).
 * 2) Vérifie que l'utilisateur est connecté : sinon l'action est bloquée
 *    et l'utilisateur est redirigé vers /login.
 */
const loggerMiddleware = (store) => (next) => (action) => {
  const prevState = store.getState();

  if (!prevState.auth.isAuthenticated && !PUBLIC_ACTIONS.includes(action.type)) {
    console.warn(`[logger] Action « ${action.type} » bloquée : utilisateur non connecté`);
    if (!PUBLIC_PATHS.includes(window.location.pathname)) window.location.assign("/login");
    return undefined;
  }

  console.group(`%c${action.type}`, "color:#10b981;font-weight:bold");
  console.log("%cprev state", "color:#64748b", prevState);
  console.log("%caction", "color:#3b82f6", action);
  const result = next(action);
  console.log("%cnext state", "color:#10b981", store.getState());
  console.groupEnd();
  return result;
};

export default loggerMiddleware;
