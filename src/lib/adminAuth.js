import { ADMIN_COOKIE, isAdminRequest } from '@/lib/adminSession.mjs';

/**
 * 管理者驗證（2026-12-02 起）：主站 /admin-center 登入後發的 HttpOnly cookie，
 * 經主站 /results/* rewrite 一起轉進來；簽章金鑰由兩個容器共用的 ADMIN_TOKEN 衍生。
 * 給腳本用時可改帶 x-admin-token 標頭；網址 ?token= 為過渡相容。
 */
export function isAdmin(request) {
  return isAdminRequest(
    {
      cookie: request.cookies.get(ADMIN_COOKIE)?.value,
      token: request.headers.get('x-admin-token') || request.nextUrl.searchParams.get('token'),
    },
    process.env.ADMIN_TOKEN,
  );
}
