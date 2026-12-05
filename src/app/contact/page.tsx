import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import SubHero from '@/components/site/SubHero';
import ContactForm from './ContactForm';
import styles from './contact.module.css';

// metadata は同じディレクトリの layout.tsx で定義している
const ORIGIN = 'https://www.hakobu-net.jp';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${ORIGIN}/contact#contactpage`,
    url: `${ORIGIN}/contact`,
    name: 'お問い合わせ | 合同会社はこぶねっと',
    description:
      'AR/VR開発、システム開発、Webアプリケーション開発、モバイルアプリケーション開発など、ITサービスに関するご相談を承っております。',
    inLanguage: 'ja-JP',
    isPartOf: { '@id': `${ORIGIN}/#website` },
    about: { '@id': `${ORIGIN}/#organization` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: ORIGIN },
      { '@type': 'ListItem', position: 2, name: 'お問い合わせ', item: `${ORIGIN}/contact` },
    ],
  },
];

export default function ContactPage() {
  return (
    <div className="sub-page">
      {jsonLd.map((d) => (
        <script
          key={d['@type']}
          type="application/ld+json"
          // `<` をエスケープして </script> の混入を防ぐ
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }}
        />
      ))}
      <SiteHeader />
      <SubHero
        stage="お問い合わせ"
        title="いっしょに しゅっこう！"
        lead="まだ言葉になっていない想いも、まずは聞かせてください。"
        crumbs={[{ href: '/', label: 'TOP' }, { label: 'お問い合わせ' }]}
      />
      <main className="sub-main">
        <div className="side">
          <ContactForm />
          <aside className={styles.aside}>
            <div className="box" style={{ padding: '22px 24px' }}>
              <p className="dot" style={{ margin: '0 0 6px', fontSize: 18 }}>
                お返事について
              </p>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.9 }}>
                内容を確認のうえ、メールでご連絡します。
              </p>
            </div>
            <div className={styles.rb} aria-hidden="true">
              <div className="robot" />
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
