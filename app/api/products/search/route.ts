import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({ query: '' }));
  // placeholder: perform Meilisearch + embeddings search
  return NextResponse.json({ results: [], query: body.query });
}
