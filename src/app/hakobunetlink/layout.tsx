import { pageMetadata } from '@/lib/metadata';

// page は 'use client' のため metadata はこの layout で定義する
export const metadata = pageMetadata({
  path: '/hakobunetlink',
  title: 'LINE連携でチケット販売・決済も簡単！はこぶねっとリンク',
  description:
    'LINE友だち追加から決済・チケット発行まで対応。イベント主催者・飲食店・個人ビジネスに最適な決済システム！',
  keywords: 'LINE決済,チケット販売,QRコード,オンライン決済,イベント,飲食店,個人ビジネス',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
