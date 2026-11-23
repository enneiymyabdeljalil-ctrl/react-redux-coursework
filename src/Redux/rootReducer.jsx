import Budget from './BudgetReducer';
import Expense from './ExpenseReducer';
import { combineReducers } from 'redux';

const rootReducer = combineReducers({
    budget: Budget,
    expenses: Expense,
});

export default rootReducer;