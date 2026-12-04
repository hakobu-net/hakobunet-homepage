import { NextRequest, NextResponse } from 'next/server';

function isAuthenticated(req: NextRequest): boolean {
  const basicAuth = req.headers.get('authorization');
  if (!basicAuth?.startsWith('Basic ')) return false;

  let decoded: string;
  try {
    decoded = atob(basicAuth.slice('Basic '.length));
  } catch {
    return false; // 不正な base64 は 500 ではなく 401 にする
  }
  // パスワードに ':' を含められるよう、最初の ':' だけで分割する
  const sep = decoded.indexOf(':');
  if (sep < 0) return false;
  const inputUser = decoded.slice(0, sep);
  const inputPass = decoded.slice(sep + 1);
  // 未設定なら誰も入れない（推測しやすい初期値は持たない）
  const user = process.env.BASIC_AUTH_USER;
  const pass = process.env.BASIC_AUTH_PASS;
  if (!user || !pass) return false;

  return inputUser === user && inputPass === pass;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const localAdminOnly = process.env.LOCAL_ADMIN_ONLY === 'true';
  const isAdminRoute = pathname.startsWith('/admin');

  // 投稿・画像の書き込み API は管理画面専用。本番では存在しない扱いにする（GET は許可）
  const isWriteApi =
    /^\/api\/(post|posts|upload)(\/|$)/.test(pathname) && !['GET', 'HEAD'].includes(req.method);

  // ローカル以外からのadmin・書き込みAPIアクセスをブロック
  if ((isAdminRoute || isWriteApi) && !localAdminOnly) {
    return new NextResponse(null, { status: 404 });
  }

  if (isAdminRoute && !isAuthenticated(req)) {
    return new NextResponse('認証が必要です', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="Secure Area"' },
    });
  }

  return NextResponse.next();
}

// 公開ページ・静的ファイルでは Proxy を起動しない（Vercel で毎リクエスト関数が走り TTFB が伸びるため）
export const config = {
  matcher: ['/admin/:path*', '/api/post/:path*', '/api/posts/:path*', '/api/upload/:path*'],
};
