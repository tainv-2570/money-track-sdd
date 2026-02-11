import { supabase } from '../lib/supabase';
import { Category } from '../types/category';

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase.from('category').select('*').order('name');
  if (error) throw error;
  return data as Category[];
}
