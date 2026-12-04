import type { Metadata } from 'next';

export const SITE_URL = 'https://www.hakobu-net.jp';
const SITE_NAME = '合同会社はこぶねっと';

type PageMeta = {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogDescription?: string;
};

// 子ルートの openGraph はルートの openGraph を丸ごと上書きするため、共通項目もここで埋める
export function pageMetadata({
  path,
  title,
  description,
  keywords,
  ogDescription,
}: PageMeta): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: ogDescription ?? description,
      url,
      type: 'website',
      siteName: SITE_NAME,
      locale: 'ja_JP',
      images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
    },
  };
}
