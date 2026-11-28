import { LEAGUES_REQUEST, LEAGUES_SUCCESS, LEAGUES_FAILURE, ADD_LEAGUE, UPDATE_LEAGUE } from "../types";
import { nextId } from "../../utils/helpers";

const initialState = { items: [], loading: false, loaded: false, error: null };

export default function leagueReducer(state = initialState, action) {
  switch (action.type) {
    case LEAGUES_REQUEST:
      return { ...state, loading: true, error: null };
    case LEAGUES_SUCCESS:
      return { ...state, items: action.payload, loading: false, loaded: true, error: null };
    case LEAGUES_FAILURE:
      return { ...state, items: action.payload.items, loading: false, loaded: true, error: action.payload.error };
    case ADD_LEAGUE:
      return { ...state, items: [...state.items, { ...action.payload, id: nextId(state.items) }] };
    case UPDATE_LEAGUE:
      return { ...state, items: state.items.map((l) => (l.id === action.payload.id ? { ...l, ...action.payload } : l)) };
    default:
      return state;
  }
}
