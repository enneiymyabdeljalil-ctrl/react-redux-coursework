import { legacy_createStore as createStore, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import rootReducer from "./reducers";
import loggerMiddleware from "./middleware/loggerMiddleware";
import { initialAuthState } from "./reducers/authReducer";

const KEY = "tp9_auth";

const loadAuth = () => {
  try {
    return { ...initialAuthState, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return initialAuthState;
  }
};

const store = createStore(rootReducer, { auth: loadAuth() }, applyMiddleware(thunk, loggerMiddleware));

// Seul le slice « auth » est conservé pour survivre à un rafraîchissement
store.subscribe(() => {
  try {
    localStorage.setItem(KEY, JSON.stringify(store.getState().auth));
  } catch {}
});

export default store;
