function ExpenseList({ expenses }) {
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
