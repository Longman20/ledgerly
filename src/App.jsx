import { useState } from 'react';
import ExpenseList from './components/ExpenseList.jsx';
import ExpenseForm from './components/ExpenseForm.jsx';

const sampleExpenses = [];

function App() {
  const [expenses] = useState(sampleExpenses);

  return (
    <>
      <h1>Ledgerly</h1>
      <ExpenseForm />
      <ExpenseList expenses={expenses} />
    </>
  );
}

export default App;
