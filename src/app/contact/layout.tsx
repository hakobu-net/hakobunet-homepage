import { pageMetadata } from '@/lib/metadata';

// page は 'use client' のため metadata はこの layout で定義する
export const metadata = pageMetadata({
  path: '/contact',
  title: 'お問い合わせ | 合同会社はこぶねっと | AR/VR開発・システム開発',
  description:
    '合同会社はこぶねっとへのお問い合わせはこちらから。AR/VR開発、Unity、WebAR、システム開発、Webアプリケーション開発、モバイルアプリケーション開発など、ITサービスに関するご相談を承っております。大分県日田市のIT企業です。',
  keywords:
    'お問い合わせ, AR/VR開発, Unity, WebAR, システム開発, Webアプリ開発, モバイルアプリ開発, ITサービス, 大分県, 日田市, はこぶねっと',
  ogDescription:
    'AR/VR開発、システム開発、Webアプリケーション開発、モバイルアプリケーション開発など、ITサービスに関するご相談を承っております。大分県日田市のIT企業です。',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
