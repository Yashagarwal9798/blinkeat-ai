import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  // placeholder: add SKU to real cart
  return NextResponse.json({ added: body });
}
