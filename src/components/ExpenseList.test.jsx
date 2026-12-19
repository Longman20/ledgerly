import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ExpenseList from './ExpenseList.jsx';

const testExpenses = [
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

describe('ExpenseList', () => {
  it('does show message when no expenses are available', () => {
    render(<ExpenseList expenses={[]} />);

    expect(screen.getByText('No expenses to display.')).toBeInTheDocument();
  });

  it('renders a list of expenses when provided', () => {
    render(<ExpenseList expenses={testExpenses} />);
    expect(screen.getByText(/Groceries/)).toBeInTheDocument();
    expect(screen.getByText(/Movie Tickets/)).toBeInTheDocument();
  });
});
