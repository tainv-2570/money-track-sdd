'use client';
import React, { useEffect, useState } from 'react';
import TransactionForm from '../../components/TransactionForm';
import DateFilter from '../../components/DateFilter';
import TransactionTable from './TransactionTable';
import ExportCSVButton from '../../components/ExportCSVButton';
import { getCategories } from '../../services/categories';
import { getTransactions } from '../../services/transactions';
import { Category } from '../../types/category';
import { Transaction } from '../../types/transaction';

export default function TransactionsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [type, setType] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [search, setSearch] = useState('');

  const fetchTx = async (params?: any) => {
    setTransactions(await getTransactions(params));
  };

  useEffect(() => {
    getCategories().then(setCategories);
    fetchTx();
  }, []);

  const handleAdd = async (data: Omit<Transaction, 'id' | 'createdAt'>) => {
    setLoading(true);
    setError(undefined);
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json()).error || 'Failed to add transaction');
      const newTx = await res.json();
      setTransactions([newTx, ...transactions]);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    fetchTx({ from, to, type, categoryId, search });
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <h2>Add Transaction</h2>
      <TransactionForm
        categories={categories}
        onSubmit={handleAdd}
        loading={loading}
        error={error}
      />
      <h3 style={{ marginTop: 32 }}>Transactions</h3>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
        <DateFilter
          from={from}
          to={to}
          onChange={(f, t) => {
            setFrom(f);
            setTo(t);
          }}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <input
          placeholder="Search note/amount"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleFilter}>Filter</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
        <ExportCSVButton transactions={transactions ?? []} categories={categories ?? []} />
      </div>
      <TransactionTable transactions={transactions ?? []} categories={categories ?? []} />
    </div>
  );
}
