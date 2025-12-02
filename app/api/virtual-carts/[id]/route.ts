import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  return NextResponse.json({ id, items: [] });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  // update virtual cart
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({ id: params.id, ...body });
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ id: params.id, deleted: true });
}
