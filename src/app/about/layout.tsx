import { pageMetadata } from '@/lib/metadata';

// page は 'use client' のため metadata はこの layout で定義する
export const metadata = pageMetadata({
  path: '/about',
  title: '会社概要 | 合同会社はこぶねっと | 大分県日田市のIT企業',
  description:
    '合同会社はこぶねっとの会社概要をご紹介します。社名の由来、特徴、所在地などの情報を掲載しています。大分県日田市のIT企業として、AR/VR開発、システム開発、Webアプリケーション開発、モバイルアプリケーション開発を提供しています。',
  keywords:
    '会社概要, はこぶねっと, 合同会社はこぶねっと, IT企業, AR/VR開発, Unity, システム開発, Webアプリ開発, モバイルアプリ開発, 小山純市, 大分県, 日田市',
  ogDescription:
    '合同会社はこぶねっとの会社概要をご紹介します。社名の由来、特徴、所在地などの情報を掲載しています。大分県日田市のIT企業として、AR/VR開発、システム開発を中心にサービスを提供しています。',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
