import { pageMetadata } from '@/lib/metadata';

// page は 'use client' のため metadata はこの layout で定義する
export const metadata = pageMetadata({
  path: '/newsevent',
  title: 'ニュース / イベント | 合同会社はこぶねっと | AR/VR開発・システム開発',
  description:
    '合同会社はこぶねっとの最新ニュース、イベント情報、技術情報をお届けします。AR/VR開発、Unity、WebAR、システム開発に関する情報を発信。大分県日田市のIT企業です。',
  keywords:
    'ニュース, イベント, AR/VR開発, Unity, WebAR, システム開発, IT企業, 技術情報, 大分県, 日田市, はこぶねっと',
  ogDescription:
    '合同会社はこぶねっとの最新ニュース、イベント情報、技術情報をお届けします。AR/VR開発、システム開発に関する情報を発信しています。',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
