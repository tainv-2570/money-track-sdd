-- Supabase seed.sql for Money Track SDD

-- Category table
CREATE TABLE IF NOT EXISTS public.category (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('income', 'expense')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Transaction table
CREATE TABLE IF NOT EXISTS public.transaction (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('income', 'expense')),
  amount numeric NOT NULL CHECK (amount > 0),
  category_id uuid NOT NULL REFERENCES public.category(id) ON DELETE RESTRICT,
  note text,
  occurred_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Index for fast lookup by occurred_at
CREATE INDEX IF NOT EXISTS idx_transaction_occurred_at ON public.transaction(occurred_at);

-- Sample categories
INSERT INTO public.category (name, type) VALUES
  ('Salary', 'income'),
  ('Gift', 'income'),
  ('Food', 'expense'),
  ('Transport', 'expense')
ON CONFLICT DO NOTHING;
