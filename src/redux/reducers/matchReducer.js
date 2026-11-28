import { ADD_MATCH, UPDATE_MATCH } from "../types";
import { INITIAL_MATCHS } from "../initialData";
import { nextId } from "../../utils/helpers";

export default function matchReducer(state = INITIAL_MATCHS, action) {
  switch (action.type) {
    case ADD_MATCH:
      return [...state, { ...action.payload, id: nextId(state) }];
    case UPDATE_MATCH:
      return state.map((item) => (item.id === action.payload.id ? { ...item, ...action.payload } : item));
    default:
      return state;
  }
}
