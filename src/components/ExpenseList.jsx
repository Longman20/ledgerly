function ExpenseList({ expenses }) {
  if (expenses.length === 0) {
    return <p>No expenses to display.</p>;
  }
  return (
    <ul>
      {expenses.map((expense) => (
        <li key={expense.id}>
          {expense.description}: {expense.amount} ({expense.category},{' '}
          {expense.date})
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
