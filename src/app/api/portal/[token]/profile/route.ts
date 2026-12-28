import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PATCH(
  req: NextRequest,
  { params }: { params: { token: string } }
) {
  try {
    const portal = await prisma.clientPortal.findUnique({
      where: { token: params.token },
    });

    if (!portal) {
      return NextResponse.json({ error: 'Portal not found' }, { status: 404 });
    }

    const body = await req.json();
    const clientName = typeof body.clientName === 'string' ? body.clientName.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const clientEmail = typeof body.clientEmail === 'string' ? body.clientEmail.trim() : '';

    if (!clientName) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const updated = await prisma.clientPortal.update({
      where: { id: portal.id },
      data: {
        clientName,
        company: company || portal.company,
        clientEmail: clientEmail || portal.clientEmail,
      },
      select: {
        clientName: true,
        company: true,
        clientEmail: true,
      },
    });

    return NextResponse.json({ success: true, profile: updated });
  } catch (error) {
    console.error('Portal profile update error:', error);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
