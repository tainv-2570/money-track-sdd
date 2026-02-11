export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  categoryId: string;
  note?: string;
  occurredAt: string; // ISO date string
  createdAt: string; // ISO date string
}
