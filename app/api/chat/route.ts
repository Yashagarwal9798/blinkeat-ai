import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  // placeholder: handle chat message and return assistant response
  return NextResponse.json({ reply: 'This is a placeholder reply', received: body });
}
