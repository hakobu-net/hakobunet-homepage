import { Noto_Sans_JP } from 'next/font/google';
import './globals.css';
import BackToTopButton from '../components/BackToTopButton';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  // Tailwind の font-sans から参照する（tailwind.config.js）
  variable: '--font-noto-sans-jp',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

// canonical は各ページで設定する（ここで設定すると全ページに継承されトップを指してしまう）
export const metadata = {
  title: '合同会社はこぶねっと | オーダーメイド×ITサービス | 大分県日田市のIT企業',
  description:
    '合同会社はこぶねっとは、お客様の想いと未来をつなげるITサービスを提供しています。AR/VR開発、システム開発、Webアプリケーション、モバイルアプリなど、オーダーメイドで最適な技術をご提案。大分県日田市のIT企業。',
  keywords:
    '合同会社はこぶねっと, ITサービス, AR/VR開発, Unity, WebAR, システム開発, オーダーメイド開発, Webアプリ開発, モバイルアプリ開発, DX支援, IT企業, 大分県, 日田市, 九州',
  authors: [{ name: '小山純市' }],
  creator: '合同会社はこぶねっと',
  publisher: '合同会社はこぶねっと',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://www.hakobu-net.jp'),
  openGraph: {
    title: '合同会社はこぶねっと | オーダーメイド×ITサービス',
    description:
      '大分県日田市のIT企業。AR/VR開発、システム開発、Webアプリケーション、モバイルアプリなど、お客様の想いをカタチにするオーダーメイド開発を提供しています。',
    url: 'https://www.hakobu-net.jp',
    siteName: '合同会社はこぶねっと',
    images: [
      {
        url: 'https://www.hakobu-net.jp/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '合同会社はこぶねっと - 大分県日田市のIT企業 | AR/VR開発・システム開発',
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '合同会社はこぶねっと | オーダーメイド×ITサービス',
    description:
      '大分県日田市のIT企業。AR/VR開発、システム開発など、お客様の想いをカタチにします。',
    images: ['https://www.hakobu-net.jp/og-image.jpg'],
    creator: '@hakobunet',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({ children }) {
  // Organization 構造化データ
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://www.hakobu-net.jp/#organization',
    name: '合同会社はこぶねっと',
    alternateName: 'hakobu-net',
    url: 'https://www.hakobu-net.jp',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.hakobu-net.jp/png/LOGO_C_card.png',
      width: 1200,
      height: 630,
    },
    image: 'https://www.hakobu-net.jp/og-image.jpg',
    description:
      'お客様の想いと未来をつなげるITサービスを提供する大分県日田市のIT企業。AR/VR開発、システム開発、Webアプリケーション、モバイルアプリなど、オーダーメイドで最適な技術をご提案します。',
    slogan: '想いをカタチに、未来を運ぶ',
    foundingDate: '2024-11-29',
    founder: {
      '@type': 'Person',
      name: '小山純市',
      jobTitle: 'CEO & CTO',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '中城町6番30号',
      addressLocality: '日田市',
      addressRegion: '大分県',
      postalCode: '877-0011',
      addressCountry: 'JP',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+81-000-0000-0000',
      email: 'junichi.koyama@hakobu-net.jp',
      contactType: 'customer service',
      areaServed: 'JP',
      availableLanguage: ['Japanese'],
    },
    sameAs: [
      'https://www.instagram.com/hakobunet/',
      'https://www.youtube.com/@hakobunet',
      'https://twitter.com/hakobunet',
    ],
    areaServed: {
      '@type': 'Place',
      name: '日本全国',
    },
    knowsAbout: [
      'AR/VR開発',
      'Unity開発',
      'WebAR',
      'システム開発',
      'Webアプリケーション開発',
      'モバイルアプリ開発',
      'オーダーメイド開発',
      'DX支援',
    ],
  };

  // WebSite 構造化データ
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://www.hakobu-net.jp/#website',
    url: 'https://www.hakobu-net.jp',
    name: '合同会社はこぶねっと',
    description:
      '大分県日田市のIT企業。AR/VR開発、システム開発、Webアプリケーション、モバイルアプリなど、オーダーメイドで最適な技術をご提案します。',
    publisher: {
      '@id': 'https://www.hakobu-net.jp/#organization',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://www.hakobu-net.jp/newsevent?search={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
    inLanguage: 'ja-JP',
  };

  return (
    <html lang="ja" className={notoSansJP.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="icon" href="/favicon.ico" sizes="16x16" type="image/x-icon" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />
        <link rel="manifest" href="/manifest.json" />
        {/* Organization 構造化データ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* WebSite 構造化データ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-sans">
        {children}
        <BackToTopButton />
      </body>
    </html>
  );
}
