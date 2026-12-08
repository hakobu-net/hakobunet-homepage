import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import SubHero from '@/components/site/SubHero';
import CtaBand from '@/components/site/CtaBand';
import { pageMetadata, SITE_URL } from '@/lib/metadata';
import { CATEGORY_LABEL, listPosts } from '@/lib/posts';
import NewsList from './NewsList';
import { phrases } from '@/components/site/Phrase';

const TITLE = 'ニュース・お知らせ | 合同会社はこぶねっと | 大分県日田市のIT企業';
const DESCRIPTION =
  '合同会社はこぶねっとの最新ニュース、イベント情報、技術情報をお届けします。AR/VR開発、Unity、WebAR、システム開発に関する情報を発信。大分県日田市のIT企業です。';

export const metadata = pageMetadata({
  path: '/news',
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'ニュース, イベント, AR/VR開発, Unity, WebAR, システム開発, IT企業, 技術情報, 大分県, 日田市, はこぶねっと',
});

export default async function NewsPage() {
  const posts = (await listPosts()).map((p) => ({
    post_id: p.post_id,
    title: p.title,
    titleParts: phrases(p.title),
    date: p.date,
    category: CATEGORY_LABEL[p.category] ?? p.category,
    redirectUrl: p.redirectUrl,
  }));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/news#collectionpage`,
      url: `${SITE_URL}/news`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'ja-JP',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'ニュース', item: `${SITE_URL}/news` },
      ],
    },
  ];

  return (
    <div className="sub-page">
      {jsonLd.map((j) => (
        <script
          key={j['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }}
        />
      ))}
      <SiteHeader />
      <SubHero
        stage="ニュース"
        title="ニュース・お知らせ"
        catchCopy="こうかい にっし"
        lead="はこぶねっとの最新のお知らせです。"
        crumbs={[{ href: '/', label: 'TOP' }, { label: 'ニュース' }]}
      />
      <main className="sub-main">
        <NewsList posts={posts} />
      </main>
      <CtaBand />
      <SiteFooter />
    </div>
  );
}
