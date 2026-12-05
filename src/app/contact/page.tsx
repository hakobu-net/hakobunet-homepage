import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import SubHero from '@/components/site/SubHero';
import SectionTitle from '@/components/site/SectionTitle';
import ContactForm from './ContactForm';
import styles from './contact.module.css';
import Phrase from '@/components/site/Phrase';

// metadata は同じディレクトリの layout.tsx で定義している
const ORIGIN = 'https://www.hakobu-net.jp';

const faqs = [
  {
    question: 'どのようなシステムでも対応していただけますか？',
    answer:
      'はい、バックエンド開発、AR/VR 技術、クラウドシステムなど、幅広い分野に対応しています。お客様のニーズに合わせた最適な技術でサポートいたします。',
  },
  {
    question: '開発後のサポートはありますか？',
    answer: '開発後も、運用に関するご相談や、追加機能の開発など、継続的なサポートを行っています。',
  },
  {
    question: '料金体系について教えてください',
    answer:
      'お客様にとって最適な価格で、質の高いシステム開発を提供します。無駄なコストを抑え、必要な機能に焦点を当てたシンプルで効果的な開発を心がけています。',
  },
  {
    question: 'プロジェクトの進め方について教えてください',
    answer:
      'お客様との信頼関係を最も大切にし、プロジェクト進行中は定期的にコミュニケーションを取りながら柔軟に対応し、お客様の期待に応えます。',
  },
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${ORIGIN}/contact#faqpage`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  },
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
        title="お問い合わせ"
        catchCopy="いっしょに しゅっこう！"
        lead="まだ言葉になっていない想いも、まずは聞かせてください。"
        crumbs={[{ href: '/', label: 'TOP' }, { label: 'お問い合わせ' }]}
      />
      <main className="sub-main">
        <Phrase>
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
          <section className="sec" style={{ marginTop: 'clamp(48px, 6vw, 72px)' }}>
            <SectionTitle>よくある質問</SectionTitle>
            <div className={styles.faq}>
              {faqs.map((f) => (
                <div key={f.question} className="box" style={{ padding: '20px 24px' }}>
                  <h3 className="dot" style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 400 }}>
                    {f.question}
                  </h3>
                  <p style={{ margin: 0, fontSize: 15 }}>{f.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </Phrase>
      </main>
      <SiteFooter />
    </div>
  );
}
