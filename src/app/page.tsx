import { Metadata } from 'next';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import Voyage from '@/components/home/Voyage';
import HomeSections from '@/components/home/HomeSections';
import styles from '@/components/home/home.module.css';

export const metadata: Metadata = {
  title: '合同会社はこぶねっと | オーダーメイド×ITサービス | 大分県日田市のIT企業',
  description:
    '大分県日田市のIT企業。AR/VR開発、Unity、WebAR、システム開発、Webアプリケーション、モバイルアプリなど、お客様の想いをカタチにするオーダーメイド開発を提供しています。',
  keywords:
    'はこぶねっと, IT企業, AR/VR開発, Unity, WebAR, システム開発, オーダーメイド開発, Webアプリ, モバイルアプリ, DX支援, 大分県, 日田市',
  alternates: {
    canonical: 'https://www.hakobu-net.jp',
  },
};

export default function HomePage() {
  // 構造化データ: WebPage
  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://www.hakobu-net.jp/#webpage',
    url: 'https://www.hakobu-net.jp',
    name: '合同会社はこぶねっと | オーダーメイド×ITサービス',
    description:
      '大分県日田市のIT企業。AR/VR開発、システム開発、Webアプリケーション、モバイルアプリなど、お客様の想いをカタチにするオーダーメイド開発を提供しています。',
    inLanguage: 'ja-JP',
    isPartOf: {
      '@id': 'https://www.hakobu-net.jp/#website',
    },
    about: {
      '@id': 'https://www.hakobu-net.jp/#organization',
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: 'https://www.hakobu-net.jp/og-image.jpg',
    },
  };

  // 構造化データ: BreadcrumbList
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'ホーム',
        item: 'https://www.hakobu-net.jp',
      },
    ],
  };

  // 構造化データ: サービス一覧
  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: [
      {
        '@type': 'Service',
        position: 1,
        name: 'オーダーメイド開発',
        description:
          'お客様のニーズや目標に合わせたオーダーメイドのシステム開発を行います。お客様の想いをしっかりと理解し、ビジョンをカタチにすることが私たちの使命です。',
        provider: {
          '@id': 'https://www.hakobu-net.jp/#organization',
        },
        areaServed: 'JP',
        url: 'https://www.hakobu-net.jp/service#custom-development',
      },
      {
        '@type': 'Service',
        position: 2,
        name: 'AR/VR開発',
        description:
          'Unity、WebARなどのプラットフォームを活用し、AR/VRアプリケーションの開発を行っています。Apple Vision Pro向けの開発、モバイル用ARアプリ、イベント向けARコンテンツなど、幅広い分野での開発実績があります。',
        provider: {
          '@id': 'https://www.hakobu-net.jp/#organization',
        },
        areaServed: 'JP',
        url: 'https://www.hakobu-net.jp/service#ar-vr-development',
      },
      {
        '@type': 'Service',
        position: 3,
        name: 'モバイルアプリ開発',
        description:
          'iOS/Android向けのネイティブ/ハイブリッドアプリ開発。React Native / Expo、Swift、Kotlinを使用し、音楽配信アプリや決済アプリなど、多様な実績があります。',
        provider: {
          '@id': 'https://www.hakobu-net.jp/#organization',
        },
        areaServed: 'JP',
        url: 'https://www.hakobu-net.jp/service#mobile-development',
      },
      {
        '@type': 'Service',
        position: 4,
        name: 'Webアプリケーション開発',
        description:
          'フロントエンドからバックエンドまでフルスタックで対応可能です。業務管理システム、予約システム、決済システムなど、幅広い分野でのシステム開発を手掛けています。',
        provider: {
          '@id': 'https://www.hakobu-net.jp/#organization',
        },
        areaServed: 'JP',
        url: 'https://www.hakobu-net.jp/service#web-development',
      },
    ],
  };

  return (
    <>
      {/* 構造化データ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <div className={styles.home}>
        <SiteHeader />
        <main>
          <Voyage />
          <HomeSections />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
