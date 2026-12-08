import { pageMetadata } from '@/lib/metadata';

// このページの metadata（title / description / canonical）
export const metadata = pageMetadata({
  path: '/experience',
  title: '代表の経歴・開発実績 | 合同会社はこぶねっと | AR/VR開発・システム開発',
  description:
    '合同会社はこぶねっとの開発実績と経歴をご紹介します。Webアプリケーション開発、AR/VR開発、モバイルアプリ開発など、フルスタックエンジニアとして多岐にわたる分野で実績があります。大分県日田市のIT企業です。',
  keywords:
    '実績, 経歴, フルスタックエンジニア, AR/VR開発, Webアプリ開発, モバイルアプリ開発, システム開発, 大分県, 日田市, はこぶねっと',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
