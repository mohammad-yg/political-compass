import { nanoid } from 'nanoid';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const CLIENT_ID_COOKIE = 'client_id';
const ONE_YEAR = 365 * 24 * 60 * 60;

export function proxy(request: NextRequest) {
  const response = NextResponse.next();

  if (!request.cookies.get(CLIENT_ID_COOKIE)) {
    const clientId = nanoid();

    response.cookies.set(CLIENT_ID_COOKIE, clientId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: ONE_YEAR,
      path: '/',
    });
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
