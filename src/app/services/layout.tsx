import { pageMetadata } from '@/lib/metadata';

// page は 'use client' のため metadata はこの layout で定義する
export const metadata = pageMetadata({
  path: '/services',
  title: 'サービス内容 | 合同会社はこぶねっと | AR/VR開発・システム開発',
  description:
    '合同会社はこぶねっとのサービス内容をご紹介します。Unity・WebARを活用したAR/VR開発、オーダーメイド開発、Webアプリケーション開発、モバイルアプリケーション開発など、幅広いITサービスを提供。大分県日田市のIT企業です。',
  keywords:
    'AR/VR開発, Unity, WebAR, Apple Vision Pro, システム開発, Webアプリ開発, モバイルアプリ開発, ITサービス, オーダーメイド開発, フルスタック開発, 大分県, 日田市, はこぶねっと',
  ogDescription:
    'Unity・WebARを活用したAR/VR開発、オーダーメイド開発、Webアプリケーション開発、モバイルアプリケーション開発など、幅広いITサービスを提供しています。大分県日田市のIT企業です。',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
