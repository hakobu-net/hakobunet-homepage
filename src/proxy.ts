import { NextRequest, NextResponse } from 'next/server';

function isAuthenticated(req: NextRequest): boolean {
  const basicAuth = req.headers.get('authorization');
  if (!basicAuth?.startsWith('Basic ')) return false;

  const [inputUser, inputPass] = atob(basicAuth.split(' ')[1]).split(':');
  const user = process.env.BASIC_AUTH_USER || 'admin';
  const pass = process.env.BASIC_AUTH_PASS || 'password';

  return inputUser === user && inputPass === pass;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const devAuthEnabled = process.env.BASIC_AUTH_ENABLED === 'true';
  const localAdminOnly = process.env.LOCAL_ADMIN_ONLY === 'true';
  const isAdminRoute = pathname.startsWith('/admin');
  const isApiRoute = pathname.startsWith('/api/');

  // ローカル以外からのadminアクセスをブロック
  if (isAdminRoute && !localAdminOnly) {
    return new NextResponse(null, { status: 404 });
  }

  // APIルートは認証対象外（管理画面のfetchから呼ばれるため）
  if ((devAuthEnabled && !isApiRoute) || isAdminRoute) {
    if (!isAuthenticated(req)) {
      return new NextResponse('認証が必要です', {
        status: 401,
        headers: { 'WWW-Authenticate': 'Basic realm="Secure Area"' },
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
