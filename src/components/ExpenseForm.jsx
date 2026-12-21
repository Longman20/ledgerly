const categories = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Other'];

function ExpenseForm() {
  return (
    <form>
      <div>
        <label htmlFor="description">Description</label>
        <input id="description" type="text" />
      </div>

      <div>
        <label htmlFor="amount">Amount</label>
        <input id="amount" type="number" />
      </div>

      <div>
        <label htmlFor="category">Category</label>
        <select id="category">
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="date">Date</label>
        <input id="date" type="date" />
      </div>

      <button type="submit">Add expense</button>
    </form>
  );
}

export default ExpenseForm;
