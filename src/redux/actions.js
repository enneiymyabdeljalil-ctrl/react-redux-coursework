import * as T from "./types";
import { DEFAULT_LEAGUES } from "./initialData";

/* ---------- Auth ---------- */
export const register = (user) => (dispatch, getState) => {
  const { users } = getState().auth;
  if (users.some((u) => u.username === user.username)) {
    return { ok: false, error: "Ce nom d’utilisateur existe déjà" };
  }
  dispatch({ type: T.REGISTER, payload: user });
  return { ok: true };
};

export const login = (username, password) => (dispatch, getState) => {
  const user = getState().auth.users.find((u) => u.username === username && u.password === password);
  if (user) {
    dispatch({ type: T.LOGIN_SUCCESS, payload: user });
    return true;
  }
  dispatch({ type: T.LOGIN_FAIL, payload: "login ou mot de passe n’est pas valide" });
  return false;
};

export const logout = () => ({ type: T.LOGOUT });
export const clearAuthError = () => ({ type: T.CLEAR_AUTH_ERROR });

/* ---------- Leagues (API + fallback) ---------- */
const API_LEAGUES = "https://worldcup26.ir/get/soccer/leagues";

const normalizeLeague = (l, i) => {
  const name = l.name || l.league_name || l.title;
  if (!name) return null;
  return {
    id: Number(l.id) || i + 1,
    name,
    country: l.country || l.country_name || "—",
    season: l.season || l.season_name || "",
    year: Number(l.year) || 2026,
    status: l.status || "active",
  };
};

export const fetchLeagues = () => async (dispatch, getState) => {
  const { loaded, loading } = getState().leagues;
  if (loaded || loading) return;
  dispatch({ type: T.LEAGUES_REQUEST });
  try {
    const res = await fetch(API_LEAGUES);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const raw = Array.isArray(json) ? json : json.data || json.leagues || json.results || [];
    const items = raw.map(normalizeLeague).filter(Boolean);
    if (!items.length) throw new Error("Réponse vide");
    dispatch({ type: T.LEAGUES_SUCCESS, payload: items });
  } catch (e) {
    dispatch({ type: T.LEAGUES_FAILURE, payload: { items: DEFAULT_LEAGUES, error: e.message } });
  }
};

/* ---------- CRUD ---------- */
export const addLeague = (payload) => ({ type: T.ADD_LEAGUE, payload });
export const updateLeague = (payload) => ({ type: T.UPDATE_LEAGUE, payload });
export const addClub = (payload) => ({ type: T.ADD_CLUB, payload });
export const updateClub = (payload) => ({ type: T.UPDATE_CLUB, payload });
export const addPlayer = (payload) => ({ type: T.ADD_PLAYER, payload });
export const updatePlayer = (payload) => ({ type: T.UPDATE_PLAYER, payload });
export const addMatch = (payload) => ({ type: T.ADD_MATCH, payload });
export const updateMatch = (payload) => ({ type: T.UPDATE_MATCH, payload });
