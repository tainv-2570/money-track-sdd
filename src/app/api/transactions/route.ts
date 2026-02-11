import { NextRequest, NextResponse } from 'next/server';
import { addTransaction } from '../../../services/transactions';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // Basic validation
    if (!body.amount || !body.categoryId || !body.type || !body.occurredAt) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    if (body.amount <= 0) {
      return NextResponse.json({ error: 'Amount must be positive' }, { status: 400 });
    }
    // Add transaction, map categoryId -> category_id, occurredAt -> occurred_at
    const transaction = await addTransaction({
      type: body.type,
      amount: body.amount,
      category_id: body.categoryId, // đúng chuẩn DB
      note: body.note,
      occurred_at: body.occurredAt, // đúng chuẩn DB
    });
    return NextResponse.json(transaction, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
