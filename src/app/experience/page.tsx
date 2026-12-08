import CtaBand from '@/components/site/CtaBand';
import SectionTitle from '@/components/site/SectionTitle';
import SiteFooter from '@/components/site/SiteFooter';
import SiteHeader from '@/components/site/SiteHeader';
import SubHero from '@/components/site/SubHero';
import Phrase from '@/components/site/Phrase';
import { SITE_URL } from '@/lib/metadata';

const PAD = { padding: '20px 24px' };
const P = { margin: 0, fontSize: 15, lineHeight: 1.9 };
const UL = { margin: 0, paddingLeft: '1.2em', fontSize: 15, lineHeight: 1.9 };
const H3 = { margin: '0 0 8px', fontSize: 20, fontWeight: 400 } as const;

// 営業資料 p.7「対応技術の一覧」に合わせる。業務システムは会社ではなく代表個人の経歴
const TECH: [string, string[]][] = [
  ['フロントエンド', ['Next.js / React', 'Three.js', 'A-Frame']],
  ['バックエンド', ['FastAPI（Python）', 'Go', 'Laravel（PHP）', 'Node.js']],
  ['クラウド・DB', ['AWS（Amplify ほか）', 'GCP', 'Firebase', 'Supabase（PostgreSQL）', 'Oracle']],
  ['スマホアプリ', ['React Native / Expo', 'Swift', 'Kotlin']],
  [
    'AR / VR',
    ['Unity', '8th Wall（WebAR）', 'Apple Vision Pro', 'Meta Quest', 'Vive Focus Vision'],
  ],
  ['生成AI', ['Dify', 'Amazon Bedrock', 'Gemini', 'RAG', 'AIエージェントによる開発']],
  [
    '外部連携',
    ['LINE Messaging API / LIFF', 'Square決済', 'Google スプレッドシート・カレンダー連携'],
  ],
  ['業務システム（代表の経歴）', ['.NET / C#', 'ERP（GRANDIT）', 'Oracle / PL/SQL']],
];
const FAQ = [
  [
    'Q: どのようなシステムでも対応していただけますか？',
    'A: はい、バックエンド開発、AR/VR 技術、クラウドシステムなど、幅広い分野に対応しています。お客様のニーズに合わせた最適な技術でサポートいたします。',
  ],
  [
    'Q: 開発後のサポートはありますか？',
    'A: 開発後も、運用に関するご相談や、追加機能の開発など、継続的なサポートを行っています。',
  ],
];

// 代表者（Person）の詳細は /company で定義済み。ここは @id と名前だけ（Google は別ページの @id を辿らないため）
const profileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}/experience`,
  url: `${SITE_URL}/experience`,
  name: '代表の経歴・開発実績',
  mainEntity: { '@type': 'Person', '@id': `${SITE_URL}/company#ceo`, name: '小山純市' },
  isPartOf: { '@id': `${SITE_URL}/#website` },
  inLanguage: 'ja-JP',
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: '会社紹介', item: `${SITE_URL}/company` },
    { '@type': 'ListItem', position: 3, name: '代表の経歴', item: `${SITE_URL}/experience` },
  ],
};

export default function ExperiencePage() {
  return (
    <div className="sub-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <SiteHeader />
      <SubHero
        stage="会社紹介"
        title="代表の経歴"
        crumbs={[
          { href: '/', label: 'TOP' },
          { href: '/company', label: '会社紹介' },
          { label: '代表の経歴' },
        ]}
      />
      <main className="sub-main">
        <Phrase>
          <section className="sec">
            <SectionTitle>職務経歴要約</SectionTitle>
            <div className="box" style={PAD}>
              <p style={P}>
                経験豊富なフルスタックエンジニアとして、Web アプリケーション開発、AR/VR
                開発、モバイルアプリ開発など、多岐にわたる分野で実績があります。
                企画から設計、開発、リリースまで、一貫した対応力と誠実なサポートが強みです。
              </p>
            </div>
          </section>

          <section className="sec">
            <SectionTitle>経験</SectionTitle>
            <div className="g2">
              <div className="box" style={PAD}>
                <h3 className="dot" style={H3}>
                  開発経験
                </h3>
                <ul style={UL}>
                  <li>
                    Web アプリケーション開発: フロントエンド（Next.js /
                    React）、バックエンド（FastAPI（Python）、Go、Laravel（PHP）、Node.js）
                  </li>
                  <li>AR/VR 開発: Unity、ARDK、WebAR などを活用した AR/VR 開発</li>
                  <li>
                    モバイルアプリ開発: iOS/Android 向けアプリの開発（ネイティブ/ハイブリッド）
                  </li>
                </ul>
              </div>
              <div className="box" style={PAD}>
                <h3 className="dot" style={H3}>
                  スキル
                </h3>
                <ul style={UL}>
                  <li>幅広いプラットフォームの活用</li>
                  <li>お客様の要望に即したシステム開発</li>
                  <li>ユーザーのニーズを的確に把握し、柔軟に対応</li>
                  <li>チームワークを重視し、効率的なプロジェクト運営</li>
                  <li>新しい技術やアイデアへの積極的な挑戦</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="sec">
            <SectionTitle>よくある質問</SectionTitle>
            <div style={{ display: 'grid', gap: 24 }}>
              {FAQ.map(([q, a]) => (
                <div key={q} className="box" style={PAD}>
                  <h3 className="dot" style={H3}>
                    {q}
                  </h3>
                  <p style={P}>{a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="sec">
            <SectionTitle>技術スキル ― はこぶねっとの対応技術</SectionTitle>
            <div className="g2">
              {TECH.map(([category, items]) => (
                <div key={category} className="box" style={PAD}>
                  <h3 className="dot" style={H3}>
                    {category}
                  </h3>
                  <ul
                    style={{
                      ...UL,
                      paddingLeft: 0,
                      listStyle: 'none',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 8,
                    }}
                  >
                    {items.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </Phrase>
      </main>
      <CtaBand />
      <SiteFooter />
    </div>
  );
}
