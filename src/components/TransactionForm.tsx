import React, { useState } from 'react';
import { Category } from '../types/category';
import { TransactionType } from '../types/transaction';

interface TransactionFormProps {
  categories: Category[];
  onSubmit: (data: {
    type: TransactionType;
    amount: number;
    categoryId: string;
    note?: string;
    occurredAt: string;
  }) => void;
  loading?: boolean;
  error?: string;
}

export default function TransactionForm({
  categories,
  onSubmit,
  loading,
  error,
}: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [note, setNote] = useState('');
  const [occurredAt, setOccurredAt] = useState(() => new Date().toISOString().slice(0, 10));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !categoryId) return;
    onSubmit({
      type,
      amount: parseFloat(amount),
      categoryId,
      note: note.trim() || undefined,
      occurredAt: new Date(occurredAt).toISOString(),
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
      <div>
        <label>Type:</label>
        <select value={type} onChange={(e) => setType(e.target.value as TransactionType)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div>
        <label>Amount:</label>
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Category:</label>
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
          <option value="">Select category</option>
          {categories
            .filter((c) => c.type === type)
            .map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
        </select>
      </div>
      <div>
        <label>Date:</label>
        <input
          type="date"
          value={occurredAt}
          onChange={(e) => setOccurredAt(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Note:</label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Optional"
        />
      </div>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <button type="submit" disabled={loading}>
        Add Transaction
      </button>
    </form>
  );
}
