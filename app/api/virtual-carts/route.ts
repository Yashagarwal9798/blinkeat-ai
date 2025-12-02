import { NextResponse } from 'next/server';

export async function GET() {
  // list virtual carts placeholder
  return NextResponse.json([]);
}

export async function POST(request: Request) {
  // create virtual cart placeholder
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({ id: 'vc_1', ...body });
}
