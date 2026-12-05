import CtaBand from '@/components/site/CtaBand';
import SectionTitle from '@/components/site/SectionTitle';
import SiteFooter from '@/components/site/SiteFooter';
import SiteHeader from '@/components/site/SiteHeader';
import SubHero from '@/components/site/SubHero';

const PAD = { padding: '20px 24px' };
const P = { margin: 0, fontSize: 15, lineHeight: 1.9 };
const UL = { margin: 0, paddingLeft: '1.2em', fontSize: 15, lineHeight: 1.9 };
const H3 = { margin: '0 0 8px', fontSize: 20, fontWeight: 400 } as const;

const TECH = ['React', 'Node.js', 'SQL', 'AWS'];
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
const PROJECTS = [
  [
    '大規模ECサイトリニューアル',
    '2024年',
    '年間売上100億円規模のECサイトのフルリニューアル。 パフォーマンス改善により、ページ読み込み時間を50%削減。',
  ],
  [
    '業務管理システム開発',
    '2023年',
    '製造業向け業務管理システムの設計・開発。 業務効率を30%向上させ、年間1000万円のコスト削減を実現。',
  ],
];

export default function ExperiencePage() {
  return (
    <div className="sub-page">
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
                  Web アプリケーション開発:
                  フロントエンド（JavaScript、HTML、CSS）、バックエンド（PHP、Java、Python）
                </li>
                <li>AR/VR 開発: Unity、ARDK、WebAR などを活用した AR/VR 開発</li>
                <li>モバイルアプリ開発: iOS/Android 向けアプリの開発（ネイティブ/ハイブリッド）</li>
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
          <SectionTitle>技術スキル</SectionTitle>
          <div className="g4">
            {TECH.map((t) => (
              <div key={t} className="box dot" style={{ padding: 16, textAlign: 'center' }}>
                {t}
              </div>
            ))}
          </div>
        </section>

        <section className="sec">
          <SectionTitle>プロジェクト実績</SectionTitle>
          <div style={{ display: 'grid', gap: 24 }}>
            {PROJECTS.map(([t, y, d]) => (
              <div key={t} className="box" style={PAD}>
                <h3 className="dot" style={H3}>
                  {t}
                </h3>
                <p style={{ margin: '0 0 8px' }}>
                  <span className="tag">{y}</span>
                </p>
                <p style={P}>{d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <CtaBand />
      <SiteFooter />
    </div>
  );
}
