import Image from 'next/image';
import Link from 'next/link';
import CtaBand from '@/components/site/CtaBand';
import SectionTitle from '@/components/site/SectionTitle';
import SiteFooter from '@/components/site/SiteFooter';
import SiteHeader from '@/components/site/SiteHeader';
import SubHero from '@/components/site/SubHero';
import { SITE_URL, pageMetadata } from '@/lib/metadata';
import s from './company.module.css';
import Phrase from '@/components/site/Phrase';

export const metadata = pageMetadata({
  path: '/company',
  title: '会社紹介・会社概要 | 合同会社はこぶねっと | 大分県日田市のIT企業',
  description:
    '合同会社はこぶねっとの会社概要をご紹介します。社名の由来、特徴、所在地などの情報を掲載しています。大分県日田市のIT企業として、AR/VR開発、システム開発、Webアプリケーション開発、モバイルアプリケーション開発を提供しています。',
  keywords:
    '会社概要, はこぶねっと, 合同会社はこぶねっと, IT企業, AR/VR開発, Unity, システム開発, Webアプリ開発, モバイルアプリ開発, 小山純市, 大分県, 日田市',
  ogDescription:
    '合同会社はこぶねっとの会社概要をご紹介します。社名の由来、特徴、所在地などの情報を掲載しています。大分県日田市のIT企業として、AR/VR開発、システム開発を中心にサービスを提供しています。',
});

const URL = `${SITE_URL}/company`;
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${URL}#aboutpage`,
    url: URL,
    name: '会社紹介・会社概要 | 合同会社はこぶねっと',
    description:
      '合同会社はこぶねっとの会社概要。社名の由来、特徴、代表メッセージ、会社情報をご紹介します。大分県日田市のIT企業です。',
    inLanguage: 'ja-JP',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    mainEntity: { '@id': `${SITE_URL}/#organization` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: '会社紹介', item: URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${URL}#ceo`,
    name: '小山純市',
    givenName: '純市',
    familyName: '小山',
    jobTitle: 'CEO & CTO',
    worksFor: { '@id': `${SITE_URL}/#organization` },
    image: `${SITE_URL}/png/junichi_koyama.png`,
    email: 'junichi.koyama@hakobu-net.jp',
    description:
      '合同会社はこぶねっとの代表取締役CEO兼CTO。お客様の想いをカタチにするため、AR/VR開発、システム開発を中心に技術とビジネスの両面からサービスを提供。',
    knowsAbout: [
      'AR/VR開発',
      'Unity',
      'システム開発',
      'Webアプリケーション開発',
      'モバイルアプリ開発',
    ],
  },
];

const ORIGINS = [
  [
    '1. "箱"に込めた原点',
    'CEOの両親は、日田で紙箱をつくる仕事をしています。私たちもその"箱"のように、人や想いをやさしく包み、地元である日田で寄り添いながら 歩んでいきたいと考えています。',
  ],
  [
    '2. "運ぶ"という価値',
    'ITを通じて、人と人、情報や想いをつなぐ。 ただ届けるのではなく、価値を運び、誰かの役に立つつながりを生み出していきたいと思っています。',
  ],
  [
    '3. ノアの方舟のように',
    '大切な人や想いをのせて、 安心できる場所を一緒につくりたい。メインカラーも海と、日田の大きな川をイメージした色です。',
  ],
  [
    '4. "はこぶ"＋"ネットワーク"',
    '親しみやすさとコミュニケーションを大切にしているので温かみを感じるひらがなにしました。',
  ],
];
const FEATURES = [
  ['創造性', '独創的なアイデアで課題を解決します'],
  ['技術力', '最新技術で効率的な開発を実現'],
  ['信頼関係', 'お客様との長期的な関係を大切に'],
];
const ADDRESS = '大分県日田市中城町6番30号';
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

export default function CompanyPage() {
  return (
    <div className="sub-page">
      {jsonLd.map((d) => (
        <script
          key={d['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }}
        />
      ))}
      <SiteHeader />
      <SubHero
        stage="会社紹介"
        title="会社紹介"
        catchCopy="はこぶねっとの航海日誌"
        lead="日田の港から、お客様の想いを運んでいます。"
        crumbs={[{ href: '/', label: 'TOP' }, { label: '会社紹介' }]}
      />
      <main className="sub-main">
        <Phrase>
          <section className="sec side">
            <div>
              <SectionTitle>せんちょうから ひとこと</SectionTitle>
              <div className="box" style={{ padding: 'clamp(20px,3vw,32px) clamp(20px,3vw,36px)' }}>
                <p
                  className="dot"
                  style={{
                    margin: '0 0 12px',
                    fontSize: 'clamp(19px,2.4vw,22px)',
                    lineHeight: 1.5,
                  }}
                >
                  「想いをカタチに、未来を運ぶ」
                </p>
                <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 2 }}>
                  合同会社はこぶねっとは、「想いをカタチに、未来を運ぶ」を理念に掲げ、お客様一人ひとりの課題や夢に寄り添い、最適なITソリューションを提供しています。
                  <br />
                  技術の進化が著しい現代においても、私たちは人と人とのつながりや信頼を大切にし、共に成長できるパートナーであり続けたいと考えています。
                </p>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 2 }}>
                  これからも地域社会やお客様の発展に貢献できるよう、挑戦と創造を続けてまいります。
                </p>
                <p className="dot" style={{ margin: '18px 0 0', fontSize: 15, textAlign: 'right' }}>
                  代表　小山純市
                </p>
                <p style={{ margin: '18px 0 0' }}>
                  <Link href="/experience" className="pbtn" style={{ fontSize: 16 }}>
                    ▶ 代表の経歴を見る
                  </Link>
                </p>
              </div>
            </div>
            <div className={`box ${s.photo}`}>
              <Image
                src="/png/junichi_koyama.png"
                alt="代表 小山純市"
                width={224}
                height={224}
                sizes="(min-width: 1024px) 316px, 296px"
              />
            </div>
          </section>

          <section className="sec">
            <SectionTitle>社名の由来 ― 4つの想い</SectionTitle>
            <div className="g2">
              {ORIGINS.map(([t, d]) => (
                <div key={t} className="box" style={{ padding: '20px 24px' }}>
                  <h3 className="dot" style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 400 }}>
                    {t}
                  </h3>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.9 }}>{d}</p>
                </div>
              ))}
            </div>
            <p style={{ margin: '24px 0 0', textAlign: 'center' }}>
              温かく、そして前に進めるチームでありたいと願っています。
            </p>
          </section>

          <section className="sec">
            <SectionTitle>私たちの特徴</SectionTitle>
            <div className="g3">
              {FEATURES.map(([t, d]) => (
                <div key={t} className="box" style={{ padding: '20px 24px' }}>
                  <h3 className="dot" style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 400 }}>
                    {t}
                  </h3>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.9 }}>{d}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="sec">
            <SectionTitle>ステータス ― 会社概要</SectionTitle>
            <div className="box" style={{ padding: '4px clamp(18px,3vw,36px)' }}>
              <dl className={s.prof}>
                <dt className="dot">会社名</dt>
                <dd>合同会社はこぶねっと（Hakobunet LLC.）</dd>
                <dt className="dot">所在地</dt>
                <dd>〒877-0011 {ADDRESS}</dd>
                <dt className="dot">メールアドレス</dt>
                <dd>
                  <a href="mailto:junichi.koyama@hakobu-net.jp" style={{ wordBreak: 'break-all' }}>
                    junichi.koyama@hakobu-net.jp
                  </a>
                </dd>
                <dt className="dot">代表</dt>
                <dd>小山純市（CEO &amp; CTO）</dd>
                <dt className="dot">設立</dt>
                <dd>2024年11月29日</dd>
                <dt className="dot">資本金</dt>
                <dd>100万円</dd>
                <dt className="dot">事業内容</dt>
                <dd>オーダーメイド開発 ／ AR/VR 開発 ／ モバイルアプリ開発 ／ Webアプリ開発</dd>
              </dl>
            </div>
          </section>

          <section className="sec">
            <SectionTitle>みなと ― アクセス</SectionTitle>
            <div className="side">
              <div className={`box ${s.map}`}>
                <iframe
                  title="はこぶねっとの地図"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={MAP_SRC}
                />
              </div>
              <div className="box" style={{ padding: '22px 26px', fontSize: 15, lineHeight: 1.9 }}>
                <p className="dot" style={{ margin: '0 0 6px', fontSize: 18 }}>
                  合同会社はこぶねっと
                </p>
                <p style={{ margin: '0 0 18px' }}>{ADDRESS}</p>
                <Link href="/contact" className="pbtn" style={{ fontSize: 16 }}>
                  ▶ お問い合わせ
                </Link>
              </div>
            </div>
          </section>
        </Phrase>
      </main>
      <CtaBand />
      <SiteFooter />
    </div>
  );
}
