import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const role = request.cookies.get('user_role')?.value;
  const isLoginPage = request.nextUrl.pathname.startsWith('/login');

  if (!role && !isLoginPage) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (role && isLoginPage) {
    return NextResponse.redirect(new URL('/', request.url));
  }
  
  if (role === 'zoubida') {
    if (request.nextUrl.pathname.startsWith('/finance') || request.nextUrl.pathname.startsWith('/manage')) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
