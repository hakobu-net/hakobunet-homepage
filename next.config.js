const posts = require('./src/data/posts.json');

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // 画像最適化設定
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.hakobu-net.jp',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'instagram.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.instagram.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdninstagram.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // 旧URL → 新URL（案C リニューアルで改名）
  async redirects() {
    // 旧ニュースURL（数字ID）→ スラッグURL
    const legacyPosts = posts
      .filter((p) => p.legacy_id)
      .flatMap((p) => [
        { source: `/news/${p.legacy_id}`, destination: `/news/${p.post_id}`, permanent: true },
        { source: `/posts/${p.legacy_id}`, destination: `/news/${p.post_id}`, permanent: true },
      ]);
    return [
      ...legacyPosts,
      { source: '/newsevent', destination: '/news', permanent: true },
      { source: '/posts/:id', destination: '/news/:id', permanent: true },
      { source: '/services', destination: '/service', permanent: true },
      { source: '/about', destination: '/company', permanent: true },
    ];
  },
  // コンテンツセキュリティポリシー
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
