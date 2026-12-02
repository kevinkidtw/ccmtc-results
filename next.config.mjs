/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  basePath: '/results',
  env: {
    NEXT_PUBLIC_BASE_PATH: '/results',
  },
  // 2026-12-02 後台整合：成果管理併入主站 /admin-center，舊網址導過去。
  // basePath:false 才能導到 /results 以外的主站路徑；編輯頁 /results/admin/<token>/edit/<id> 不受影響。
  async redirects() {
    return [
      { source: '/results/admin', destination: '/admin-center?tab=results', basePath: false, permanent: false },
      { source: '/results/admin/:token', destination: '/admin-center/:token?tab=results', basePath: false, permanent: false },
    ];
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '100mb',
    },
  },
};

export default nextConfig;
