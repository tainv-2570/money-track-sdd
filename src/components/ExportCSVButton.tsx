import React from 'react';
import { exportTransactionsToCSV } from '../lib/csv';
import { Transaction } from '../types/transaction';
import { Category } from '../types/category';

interface ExportCSVButtonProps {
  transactions: Transaction[];
  categories: Category[];
}

export default function ExportCSVButton({ transactions, categories }: ExportCSVButtonProps) {
  const safeTransactions = transactions ?? [];
  const handleExport = () => {
    const csv = exportTransactionsToCSV(safeTransactions, categories);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <button onClick={handleExport} disabled={safeTransactions.length === 0}>
      Export CSV
    </button>
  );
}
