import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  // placeholder: return product by id
  return NextResponse.json({ id, name: `Product ${id}` });
}
