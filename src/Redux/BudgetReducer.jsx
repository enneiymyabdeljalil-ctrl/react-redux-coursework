import { MODIFIER_BUDG, AJOUTER_BUDG } from './ActionsTypes';

const initial_state = {
    budget: 0
};

const reducer = (state = initial_state, action) => {

    switch (action.type) {

        case MODIFIER_BUDG:
            return {
                ...state, budget: action.payload
            };
        case AJOUTER_BUDG:
            return {
                ...state, budget: state.budget + action.payload
            };
        default:
            return state;
    }
};

export default reducer;