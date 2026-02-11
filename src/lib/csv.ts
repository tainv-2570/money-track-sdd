import Papa from 'papaparse';
import { Transaction } from '../types/transaction';
import { Category } from '../types/category';

export function exportTransactionsToCSV(
  transactions: Transaction[],
  categories: Category[],
): string {
  const data = transactions.map((tx) => ({
    Date: new Date(tx.occurredAt).toLocaleDateString(),
    Type: tx.type,
    Amount: tx.amount,
    Category: categories.find((c) => c.id === tx.categoryId)?.name || '',
    Note: tx.note || '',
  }));
  return Papa.unparse(data);
}
