import { NextResponse } from 'next/server';

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  // placeholder: push virtual cart to real cart
  return NextResponse.json({ pushed: true, from: id });
}
