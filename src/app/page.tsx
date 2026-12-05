import { Metadata } from 'next';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import Voyage from '@/components/home/Voyage';
import HomeSections from '@/components/home/HomeSections';
import styles from '@/components/home/home.module.css';

export const metadata: Metadata = {
  title: '合同会社はこぶねっと | オーダーメイド×ITサービス | 大分県日田市のIT企業',
  description:
    '大分県日田市のIT企業。オーダーメイドのシステム開発、AR/VR開発、Webアプリ・モバイルアプリ開発と、日田市周辺の法人向けITサポート「はこぶねっとデスク」、LINEでチケット販売・決済ができる「はこぶねっとリンク」を提供しています。',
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
      '大分県日田市のIT企業。オーダーメイドのシステム開発、AR/VR開発、Webアプリ・モバイルアプリ開発と、日田市周辺の法人向けITサポート「はこぶねっとデスク」、LINEでチケット販売・決済ができる「はこぶねっとリンク」を提供しています。',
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
