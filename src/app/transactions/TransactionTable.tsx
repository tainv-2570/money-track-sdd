import React from 'react';
import { Transaction } from '../../types/transaction';
import { Category } from '../../types/category';

interface TransactionTableProps {
  transactions: Transaction[];
  categories: Category[];
}

export default function TransactionTable({ transactions, categories }: TransactionTableProps) {
  return (
    <table style={{ width: '100%', marginTop: 16 }}>
      <thead>
        <tr>
          <th>Date</th>
          <th>Type</th>
          <th>Amount</th>
          <th>Category</th>
          <th>Note</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((tx) => (
          <tr key={tx.id}>
            <td>{new Date(tx.occurredAt).toLocaleDateString()}</td>
            <td>{tx.type}</td>
            <td>{tx.amount}</td>
            <td>{categories.find((c) => c.id === tx.categoryId)?.name || 'Unknown'}</td>
            <td>{tx.note || ''}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
