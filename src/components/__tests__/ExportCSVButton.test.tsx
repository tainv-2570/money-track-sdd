import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import ExportCSVButton from '../ExportCSVButton';
import { Transaction } from '../../types/transaction';
import { Category } from '../../types/category';

describe('ExportCSVButton', () => {
  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'income',
      amount: 1000,
      categoryId: 'cat1',
      note: 'Salary',
      occurredAt: '2024-01-01T00:00:00Z',
      createdAt: '2024-01-01T00:00:00Z',
    },
  ];
  const categories: Category[] = [
    { id: 'cat1', name: 'Salary', type: 'income', createdAt: '2024-01-01T00:00:00Z' },
  ];

  it('renders and disables when no transactions', () => {
    const { getByText } = render(<ExportCSVButton transactions={[]} categories={categories} />);
    expect(getByText('Export CSV')).toBeDisabled();
  });

  it('enables button when transactions exist', () => {
    const { getByText } = render(
      <ExportCSVButton transactions={transactions} categories={categories} />,
    );
    expect(getByText('Export CSV')).not.toBeDisabled();
  });

  it('calls export logic on click', () => {
    const { getByText } = render(
      <ExportCSVButton transactions={transactions} categories={categories} />,
    );
    const createObjectURL = URL.createObjectURL;
    URL.createObjectURL = jest.fn(() => 'blob:url') as any;
    const clickSpy = jest.spyOn(document, 'createElement');
    fireEvent.click(getByText('Export CSV'));
    expect(clickSpy).toHaveBeenCalledWith('a');
    URL.createObjectURL = createObjectURL;
  });
});
