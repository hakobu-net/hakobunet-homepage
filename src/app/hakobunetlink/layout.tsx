import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/hakobunetlink',
  title: 'LINE連携でチケット販売・決済も簡単！はこぶねっとリンク',
  description:
    'LINE公式アカウントで、イベントチケットの販売・事前決済・QRコードでの入場チェックやテイクアウト注文ができるしくみです。イベント主催者・飲食店・個人事業の方向け。大分県日田市の合同会社はこぶねっとが提供しています。',
  keywords: 'LINE決済,チケット販売,QRコード,オンライン決済,イベント,飲食店,個人ビジネス',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
