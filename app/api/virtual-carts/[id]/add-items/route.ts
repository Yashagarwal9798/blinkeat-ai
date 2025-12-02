import { NextResponse } from 'next/server';

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const body = await request.json().catch(() => ({}));
  // placeholder: add items to virtual cart
  return NextResponse.json({ id, added: body.items || [] });
}
