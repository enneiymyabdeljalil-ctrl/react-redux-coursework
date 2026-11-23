import './App.css';
import Header from './Component/Header';
import BudgetForm from './Component/BudgetForm';
import ExpenseForm from './Component/ExpenseForm';
import ExpenseTable from './Component/ExpenseTable';
import SummaryCards from './Component/SummaryCards';

function App() {
  return (
    <div className="App">
      <Header />
      <BudgetForm />
      <ExpenseForm />
      <ExpenseTable />
      <SummaryCards />
    </div>
  );
}

export default App;
