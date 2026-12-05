import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import SubHero from '@/components/site/SubHero';
import SectionTitle from '@/components/site/SectionTitle';
import CtaBand from '@/components/site/CtaBand';
import styles from './hakobunetlink.module.css';
import Phrase from '@/components/site/Phrase';
import { SITE_URL } from '@/lib/metadata';

// ponytail: 料金・サポート範囲は未確定。「要確認」の箇所は確定後に差し替える
const TBD = <span className={styles.tbd}>要確認</span>;

const SQUARE_PRICING = 'https://squareup.com/jp/ja/pricing';
const LINE_PRICING = 'https://www.lycbiz.com/jp/service/line-official-account/plan/';

const how = [
  ['購入者', 'LINEで友だち追加して、チケットや商品を選ぶ'],
  ['はこぶねっとリンク', '注文の受付・QRチケットの発行・入場確認'],
  ['Square', 'カード決済を処理（決済サービス）'],
  ['事業者さま', '売上はSquareから口座へ入金'],
];

const features = [
  ['イベントチケット販売', 'オンラインでチケットを販売し、QRコードで入場管理'],
  ['QRチェックイン', 'イベント会場でスマホをかざすだけで入場確認'],
  ['テイクアウト注文', '飲食店のテイクアウト注文を事前決済で受付'],
];

const merits = [
  ['LINEの中で完結', '購入者はアプリの追加インストール不要。友だち追加だけで使えます'],
  ['紙のチケット不要', 'QRチケットをLINEで送信。印刷・郵送の手間がかかりません'],
  ['入場管理がかんたん', '当日はQRを読み取るだけ。受付の混雑を減らせます'],
  ['設定はおまかせ', 'メニューやチケットの登録など、初期設定をはこぶねっとがお手伝いします'],
];

const steps = [
  ['ご相談', '販売したいもの・イベントの内容をお聞かせください。'],
  ['アカウントのご用意', 'LINE公式アカウントとSquareアカウントを事業者さまにご用意いただきます。'],
  ['設定', 'はこぶねっとがLINEとSquareをつなぎ、販売ページを設定します。'],
  ['販売開始', 'LINEで告知して販売スタート。運用中のご相談も受け付けます。'],
];

const cases = [
  ['音楽ライブ', 'チケット販売から入場管理まで一括対応'],
  ['マルシェ出店', '事前注文受付で当日の混雑を回避'],
  ['飲食店', 'テイクアウト予約＆決済で効率化'],
  ['個人セミナー', '講演会の集金を簡単に管理'],
];

const faq: [string, React.ReactNode][] = [
  [
    '手数料はどこに払いますか？',
    <>
      決済手数料はSquareへのお支払いで、売上から差し引かれます。はこぶねっとへのお支払いは「費用」の欄をご覧ください。
    </>,
  ],
  [
    'Squareのアカウントは必要ですか？',
    <>はい。事業者さまご自身のSquareアカウントが必要です。作成方法もご案内します。</>,
  ],
  [
    '入金はいつですか？',
    <>Squareの入金スケジュールに従います。詳しくはSquareの公式サイトをご確認ください。</>,
  ],
  [
    'LINEの料金はかかりますか？',
    <>
      LINE公式アカウントの料金プランによります。無料プランは月に送れるメッセージ数に上限があります。
    </>,
  ],
  ['個人でも使えますか？', <>はい。個人事業主の方や小規模なイベントでもお使いいただけます。</>],
  ['サポートの範囲は？', <>導入時の設定と運用中のご相談に対応します。{TBD}</>],
];

// 料金・サポート範囲は未確定のため構造化データには入れない（本文が正）
const URL = `${SITE_URL}/hakobunetlink`;
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL}#service`,
    url: URL,
    name: 'はこぶねっとリンク',
    serviceType: 'LINE連携のチケット販売・決済システム',
    description:
      'LINE公式アカウントで、チケット販売・事前決済・QR入場ができるしくみ。購入者はLINEの友だち追加だけで購入でき、カード決済はSquareが処理します。イベントチケット販売、QRチェックイン、飲食店のテイクアウト事前注文に対応し、初期設定ははこぶねっとが行います。',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'JP',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'サービス', item: `${SITE_URL}/service` },
      { '@type': 'ListItem', position: 3, name: 'はこぶねっとリンク', item: URL },
    ],
  },
];

const Cards = ({ items }: { items: [string, React.ReactNode][] | string[][] }) => (
  <div className={items.length === 4 ? 'g4' : items.length === 3 ? 'g3' : 'g2'}>
    {items.map(([t, d]) => (
      <div key={t as string} className={`box ${styles.card}`}>
        <h3 className="dot">
          <Phrase>{t}</Phrase>
        </h3>
        <p>
          <Phrase>{d}</Phrase>
        </p>
      </div>
    ))}
  </div>
);

export default function HakobunetLinkPage() {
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
        stage="サービス"
        title="はこぶねっとリンク"
        lead="LINE公式アカウントで、チケット販売・事前決済・QR入場ができるしくみです。"
        crumbs={[
          { href: '/', label: 'TOP' },
          { href: '/service', label: 'サービス' },
          { label: 'はこぶねっとリンク' },
        ]}
      />
      <main className="sub-main">
        <Phrase>
          <section className="sec">
            <SectionTitle>しくみ</SectionTitle>
            <ol className={styles.how}>
              {how.map(([t, d]) => (
                <li key={t} className="box">
                  <h3 className="dot">{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
            <p className={styles.note}>
              はこぶねっとはシステムの提供と設定を、Squareは決済を担当します。
            </p>
          </section>

          <section className="sec">
            <SectionTitle>できること</SectionTitle>
            <Cards items={features} />
          </section>

          <section className="sec">
            <SectionTitle>導入メリット</SectionTitle>
            <Cards items={merits} />
          </section>

          <section className="sec">
            <SectionTitle>ご利用の流れ</SectionTitle>
            <ol className={`g4 ${styles.steps}`}>
              {steps.map(([t, d], i) => (
                <li key={t} className={`box ${styles.card}`}>
                  <p className={`dot ${styles.n}`}>STEP {i + 1}</p>
                  <h3 className="dot">{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="sec">
            <SectionTitle>費用 ― どこに何を払うか</SectionTitle>
            <div className="g3">
              <div className={`box ${styles.card} ${styles.fee}`}>
                <p className={`dot ${styles.n}`}>はこぶねっと</p>
                <h3 className="dot">システム利用料</h3>
                <p className={`dot ${styles.price}`}>30,000円〜</p>
                <p>販売するチケット・商品の内容や規模に合わせてお見積りします。</p>
              </div>
              <div className={`box ${styles.card} ${styles.fee}`}>
                <p className={`dot ${styles.n}`}>Square</p>
                <h3 className="dot">決済手数料</h3>
                <p>
                  カード決済ごとに、Squareの決済手数料が売上から差し引かれます。入金のタイミングもSquareの規定によります。
                </p>
                <a href={SQUARE_PRICING} target="_blank" rel="noopener noreferrer">
                  Squareの料金ページ ↗
                </a>
              </div>
              <div className={`box ${styles.card} ${styles.fee}`}>
                <p className={`dot ${styles.n}`}>LINE</p>
                <h3 className="dot">公式アカウント</h3>
                <p>
                  LINE公式アカウントの料金プランによります。無料プランもありますが、送れるメッセージ数に上限があります。
                </p>
                <a href={LINE_PRICING} target="_blank" rel="noopener noreferrer">
                  LINE公式アカウントの料金ページ ↗
                </a>
              </div>
            </div>
          </section>

          <section className="sec">
            <SectionTitle>実際の活用例</SectionTitle>
            <Cards items={cases} />
          </section>

          <section className="sec">
            <SectionTitle>よくある質問</SectionTitle>
            <Cards items={faq} />
          </section>
        </Phrase>
      </main>
      <CtaBand />
      <SiteFooter />
    </div>
  );
}
