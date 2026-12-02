/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  basePath: '/results',
  env: {
    NEXT_PUBLIC_BASE_PATH: '/results',
  },
  // 2026-12-02 後台整合：成果管理併入主站 /admin-center，舊網址導過去。
  // 後台改用登入 cookie，網址不再帶 token，導向時也把舊網址裡的 token 丟掉。
  // basePath:false 才能導到 /results 以外的主站路徑。
  async redirects() {
    return [
      { source: '/results/admin', destination: '/admin-center?tab=results', basePath: false, permanent: false },
      { source: '/results/admin/:token', destination: '/admin-center?tab=results', basePath: false, permanent: false },
      { source: '/admin/:token/edit/:id', destination: '/admin/edit/:id', permanent: false },
    ];
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '100mb',
    },
  },
};

export default nextConfig;
