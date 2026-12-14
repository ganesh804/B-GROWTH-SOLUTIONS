import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { AUTH_COOKIE_NAME, signToken } from '@/lib/auth';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const origin = url.origin;

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!code || !clientId || !clientSecret) {
    return NextResponse.redirect(`${origin}/portal?authError=google_failed`);
  }

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${origin}/api/auth/google/callback`,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(`${origin}/portal?authError=google_failed`);
    }

    const tokenData = await tokenRes.json();
    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    if (!userRes.ok) {
      return NextResponse.redirect(`${origin}/portal?authError=google_failed`);
    }

    const profile = await userRes.json();
    const email = (profile.email || '').toLowerCase();

    // 1. Check if Google account matches an Admin User
    const adminUser = await prisma.user.findUnique({ where: { email } });
    if (adminUser) {
      const jwtToken = signToken({
        userId: adminUser.id,
        email: adminUser.email,
        name: adminUser.name,
        role: adminUser.role,
        mustChangePassword: false,
      });

      const response = NextResponse.redirect(`${origin}/admin`);
      response.cookies.set(AUTH_COOKIE_NAME, jwtToken, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
      return response;
    }

    // 2. Check if Google account matches an active Client Portal
    const portal = await prisma.clientPortal.findFirst({
      where: { clientEmail: email, isActive: true },
      orderBy: { createdAt: 'desc' },
    });

    if (portal) {
      return NextResponse.redirect(`${origin}/portal/${portal.token}`);
    }

    return NextResponse.redirect(`${origin}/portal?authError=no_account`);
  } catch {
    return NextResponse.redirect(`${origin}/portal?authError=google_failed`);
  }
}
