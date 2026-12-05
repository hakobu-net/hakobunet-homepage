import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/hakobunetdesk',
  title: '日田市の法人向けITサポート・パソコン設定｜はこぶねっとデスク',
  description:
    '日田の会社の「IT担当」を代わりに引き受けます。パソコンの入れ替え・設定から、紙やExcelの業務の効率化、AIの導入まで。リモート1時間6,000円から、日田市中心部は出張費無料。法人・個人事業主向け。',
  keywords:
    '日田市,ITサポート,法人,パソコン設定,情シス代行,IT顧問,業務効率化,AI導入,大分県,はこぶねっとデスク',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
