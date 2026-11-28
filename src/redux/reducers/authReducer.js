import { LOGIN_SUCCESS, LOGIN_FAIL, REGISTER, LOGOUT, CLEAR_AUTH_ERROR } from "../types";

export const initialAuthState = { isAuthenticated: false, user: null, users: [], error: null };

export default function authReducer(state = initialAuthState, action) {
  switch (action.type) {
    case REGISTER:
      return { ...state, users: [...state.users, action.payload] };
    case LOGIN_SUCCESS:
      return { ...state, isAuthenticated: true, user: action.payload, error: null };
    case LOGIN_FAIL:
      return { ...state, isAuthenticated: false, user: null, error: action.payload };
    case LOGOUT:
      return { ...state, isAuthenticated: false, user: null, error: null };
    case CLEAR_AUTH_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
}
