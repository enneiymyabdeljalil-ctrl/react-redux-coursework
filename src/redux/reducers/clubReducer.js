import { ADD_CLUB, UPDATE_CLUB } from "../types";
import { INITIAL_CLUBS } from "../initialData";
import { nextId } from "../../utils/helpers";

export default function clubReducer(state = INITIAL_CLUBS, action) {
  switch (action.type) {
    case ADD_CLUB:
      return [...state, { ...action.payload, id: nextId(state) }];
    case UPDATE_CLUB:
      return state.map((item) => (item.id === action.payload.id ? { ...item, ...action.payload } : item));
    default:
      return state;
  }
}
