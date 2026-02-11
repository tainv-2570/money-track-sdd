import React, { useEffect, useState } from 'react';
import { getTransactions } from '../../services/transactions';
import { Transaction } from '../../types/transaction';

function calcTotals(transactions: Transaction[]) {
  let totalIncome = 0;
  let totalExpense = 0;
  for (const tx of transactions) {
    if (tx.type === 'income') totalIncome += Number(tx.amount);
    else totalExpense += Number(tx.amount);
  }
  return { totalIncome, totalExpense, balance: totalIncome - totalExpense };
}

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [totals, setTotals] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });

  useEffect(() => {
    getTransactions().then((txs) => {
      setTransactions(txs);
      setTotals(
        calcTotals(
          txs.filter((tx) => {
            const now = new Date();
            const txDate = new Date(tx.occurredAt);
            return (
              txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear()
            );
          }),
        ),
      );
    });
  }, []);

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <h2>Monthly Dashboard</h2>
      <div>
        Total Income: <b>{totals.totalIncome}</b>
      </div>
      <div>
        Total Expense: <b>{totals.totalExpense}</b>
      </div>
      <div>
        Balance: <b>{totals.balance}</b>
      </div>
    </div>
  );
}
