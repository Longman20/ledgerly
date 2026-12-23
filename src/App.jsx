import { useState } from 'react';
import ExpenseList from './components/ExpenseList.jsx';
import ExpenseForm from './components/ExpenseForm.jsx';

const initialExpenses = [
  {
    id: 1,
    description: 'Groceries',
    amount: 50,
    category: 'Food',
    date: '2023-09-01',
  },
  {
    id: 2,
    description: 'Movie Tickets',
    amount: 30,
    category: 'Entertainment',
    date: '2023-09-02',
  },
];

function App() {
  const [expenses, setExpenses] = useState(initialExpenses);

  function handleAddExpense(expense) {
    setExpenses((current) => [expense, ...current]);
  }

  return (
    <>
      <h1>Ledgerly</h1>
      <ExpenseForm onAddExpense={handleAddExpense} />
      <ExpenseList expenses={expenses} />
    </>
  );
}

export default App;
