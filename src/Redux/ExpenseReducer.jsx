
import { AJOUTER_EXPE, SUPM_EXPE } from './ActionsTypes';

const initial_state = {
    expenses: []
};

const reducer = (state = initial_state, action) => {
    switch (action.type) {

        case AJOUTER_EXPE:
            return {
                ...state,
                expenses: [...state.expenses, action.payload]
            };

        case SUPM_EXPE:
            return {
                ...state,
                expenses: state.expenses.filter(
                    (_, i) => i !== action.payload
                )
            };

        default:
            return state;
    }
};

export default reducer;
