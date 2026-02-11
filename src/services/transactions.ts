import { supabase } from '../lib/supabase';
import { Transaction } from '../types/transaction';

export async function addTransaction(
  data: any, // chấp nhận object có category_id
): Promise<Transaction | null> {
  const { data: inserted, error } = await supabase
    .from('transaction')
    .insert([{ ...data }])
    .select()
    .single();
  if (error) throw error;
  return inserted as Transaction;
}

export async function getTransactions(params?: {
  from?: string;
  to?: string;
  categoryId?: string;
  type?: 'income' | 'expense';
  search?: string;
}): Promise<Transaction[]> {
  let query = supabase.from('transaction').select('*').order('occurred_at', { ascending: false });
  // Filtering logic can be added here
  return (await query).data as Transaction[];
}
