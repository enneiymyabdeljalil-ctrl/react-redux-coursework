import { ADD_PLAYER, UPDATE_PLAYER } from "../types";
import { INITIAL_PLAYERS } from "../initialData";
import { nextId } from "../../utils/helpers";

export default function playerReducer(state = INITIAL_PLAYERS, action) {
  switch (action.type) {
    case ADD_PLAYER:
      return [...state, { ...action.payload, id: nextId(state) }];
    case UPDATE_PLAYER:
      return state.map((item) => (item.id === action.payload.id ? { ...item, ...action.payload } : item));
    default:
      return state;
  }
}
