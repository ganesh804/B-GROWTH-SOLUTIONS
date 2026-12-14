import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const deals = await prisma.deal.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(deals);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getAdminSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const { title, clientName, clientEmail, company, value, stage, source, notes, expectedClose } = body;

    if (!title || !clientName) {
      return NextResponse.json({ error: 'Deal title and client name are required' }, { status: 400 });
    }

    const deal = await prisma.deal.create({
      data: {
        title,
        clientName,
        clientEmail: clientEmail || null,
        company: company || null,
        value: Number(value) || 0,
        stage: stage || 'Lead',
        source: source || 'Website',
        notes: notes || null,
        expectedClose: expectedClose || null,
      },
    });

    return NextResponse.json(deal, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getAdminSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const { id, ...updates } = body;
    if (!id) return NextResponse.json({ error: 'Deal ID is required' }, { status: 400 });

    if (updates.value !== undefined) {
      updates.value = Number(updates.value) || 0;
    }

    const deal = await prisma.deal.update({
      where: { id },
      data: updates,
    });
    return NextResponse.json(deal);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getAdminSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Deal ID is required' }, { status: 400 });

    await prisma.deal.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
