import { useState } from 'react';
import ExpenseList from './components/ExpenseList.jsx';

const sampleExpenses = [
  {
    id: '1',
    description: 'Lunch',
    amount: 1500,
    category: 'Food',
    date: '2026-12-10',
  },
  {
    id: '2',
    description: 'Bus fare',
    amount: 800,
    category: 'Transport',
    date: '2026-12-11',
  },
];

function App() {
  const [expenses] = useState(sampleExpenses);

  return (
    <>
      <h1>Ledgerly</h1>
      <ExpenseList expenses={expenses} />
    </>
  );
}

export default App;
