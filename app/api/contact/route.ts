import { NextResponse } from 'next/server';

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  area?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as ContactPayload;

  if (!body.name || !body.email || !body.area || !body.message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  console.log('New contact submission:', {
    name: body.name,
    email: body.email,
    phone: body.phone ?? '',
    area: body.area,
    message: body.message
  });

  return NextResponse.json({ ok: true });
}
