import Link from 'next/link';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import SubHero from '@/components/site/SubHero';
import SectionTitle from '@/components/site/SectionTitle';
import CtaBand from '@/components/site/CtaBand';
import Phrase from '@/components/site/Phrase';
import { SITE_URL } from '@/lib/metadata';
import base from '../hakobunetlink/hakobunetlink.module.css';
import styles from './desk.module.css';

// ponytail: 料金は MOCK/ホームページ掲載内容_スポットIT対応.md のたたき台。「要確認」は金額確定後に差し替える
const TBD = <span className={base.tbd}>要確認</span>;

// 税抜で持ち、税込を併記する
const yen = (n: number, from = false) => (
  <>
    {n.toLocaleString('ja-JP')}円{from && '〜'}
    <br />
    <small>
      （税込{Math.round(n * 1.1).toLocaleString('ja-JP')}円{from && '〜'}）
    </small>
  </>
);

type Row = [React.ReactNode, React.ReactNode];

const PriceTable = ({ rows, head }: { rows: Row[]; head: [string, string] }) => (
  <table className={styles.table}>
    <thead>
      <tr>
        <th scope="col">
          <Phrase>{head[0]}</Phrase>
        </th>
        <th scope="col">
          <Phrase>{head[1]}</Phrase>
        </th>
      </tr>
    </thead>
    <tbody>
      {rows.map(([k, v], i) => (
        <tr key={i}>
          <td>
            <Phrase>{k}</Phrase>
          </td>
          <td>
            <Phrase>{v}</Phrase>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

const troubles = [
  ['パソコンの入れ替え', 'パソコンを入れ替えたいが、設定やデータの移し替えが不安'],
  ['紙・FAX・Excel', '受発注や在庫を紙・FAX・Excelで回していて、事務の人が大変'],
  ['詳しい人がいない', '社員が辞めて、ITが分かる人がいなくなった'],
  ['AIを使いたい', 'AIを仕事に使ってみたいが、何から始めればいいか分からない'],
];

const remote: Row[] = [
  ['1時間まで', yen(6000)],
  ['以降30分ごと', yen(3000)],
];

const travel: Row[] = [
  ['〜10km（日田市中心部）', '無料'],
  ['10〜20km', yen(3000)],
  ['20〜30km', yen(6000)],
  ['30km〜', 'お見積もり'],
];

const menus: Row[] = [
  ['パソコン入れ替えと初期設定一式', TBD],
  ['Microsoft 365／Google Workspaceの導入', TBD],
  ['バックアップの設定', TBD],
  ['ちょっとした開発（例：注文フォーム、通知の自動化）', yen(50000, true)],
  ['AIの導入設定', yen(30000, true)],
];

const advisor: Row[] = [
  [
    <>
      <b>ライト</b>
      <br />
      オンライン対応 月3時間まで
    </>,
    yen(15000),
  ],
  [
    <>
      <b>ベーシック</b>
      <br />
      オンライン対応 月6時間まで
    </>,
    yen(30000),
  ],
];

const advisorTerms = [
  ['使い方', '15分単位で使えます（スポットは1時間から）'],
  ['対応方法', 'オンライン（リモート・ビデオ通話）。訪問は別途スポット料金'],
  ['ご返信', '翌営業日までに。日程はスポットより優先してお取りします'],
  ['はじめに', '一度伺い、リモート接続の設定とごあいさつ（会社から10km圏内）'],
  ['契約期間', '3か月から'],
  ['余った時間', '翌月への繰り越しはできません'],
  ['毎月のご報告', '使った時間と内容に加え、御社に役立つ情報をメールでお届けします'],
];

const steps = [
  ['ご相談', 'フォームからご相談ください。症状やお使いの環境を教えてください。'],
  ['ご返信', '2営業日以内にご返信します。リモートで済むものはリモートで対応します。'],
  ['ご確認', '作業の範囲と料金をご確認いただいてから作業します。'],
  ['作業・ご報告', '作業後に、何をしたかを1枚の報告書でお渡しします。'],
];

const promises = [
  '調べても解決しなかった場合も、作業した時間分の料金をいただきます',
  '予定の時間を超えそうなときは、作業を続ける前にご確認します',
  '作業前に、大事なデータのバックアップについてご確認します',
  '夜間・休日・当日の緊急対応はお受けしていません',
  '機器の修理やデータ復旧はお受けしていません（専門業者をご案内します）',
];

const faq = [
  [
    '月額の「ITの顧問」は、使わない月ももったいなくないですか？',
    '毎月のご報告で、御社のお仕事や使っている機器・サービスに合わせて、知っておくと役立つ情報をメールでお届けします（セキュリティの注意、使っているソフトの変更点、AIの使い方のヒントなど）。質問がない月も、ITの「今」を知る機会としてお使いください。',
  ],
  [
    '個人でも頼めますか？',
    '個人事業主の方はお受けしています。家庭・私用のパソコンなど、お仕事以外のご依頼はお受けしていません。',
  ],
  [
    'すぐ来てもらえますか？',
    '当日の緊急対応はしていません。2営業日以内にご返信し、日程を決めます。',
  ],
  [
    '見積もりだけでもいいですか？',
    'はい。会社から10km圏内は無料で伺います。それより遠い場合はリモートでお話をお聞きします。',
  ],
  [
    '出張費はかかりますか？',
    '会社から10km圏内（日田市中心部）は無料です。それより遠い場合は道のりに応じて3,000円（税抜）からです。',
  ],
  [
    '直らなかったら料金はかかりますか？',
    '作業した時間分はいただきます。作業前に目安をお伝えします。',
  ],
  [
    '補助金は使えますか？',
    '当社は補助金の申請窓口（IT導入支援事業者）ではありません。補助金を使いたい場合は、日田商工会議所などの相談窓口をご案内します。',
  ],
  ['研修はしてもらえますか？', '研修は提携先をご紹介しています。'],
  ['パソコンの修理はできますか？', '修理はお受けしていません。専門業者をご案内します。'],
];

// 料金はたたき台のため構造化データには入れない（本文が正）
const URL = `${SITE_URL}/hakobunetdesk`;
// 本文「会社から車でおおむね50km圏」の例示どおり（由布市は湯布院のみ）
const AREA = ['日田市', '玖珠町', '九重町', '由布市湯布院', 'うきは市', '朝倉市', '久留米市'];
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL}#service`,
    url: URL,
    name: 'はこぶねっとデスク',
    serviceType: '法人向けITサポート',
    description:
      '日田市周辺の法人・個人事業主向けITサポート。パソコンの入れ替え・設定、Microsoft 365／Google Workspaceの導入、バックアップの設定、紙やExcelの業務の効率化、AIの導入まで、会社の「IT担当」を代わりに引き受けます。リモート対応と訪問対応、月額の「ITの顧問」プランがあります。',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: AREA.map((name) => ({ '@type': 'Place', name })),
    audience: { '@type': 'BusinessAudience', name: '法人・個人事業主' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'サービス', item: `${SITE_URL}/service` },
      { '@type': 'ListItem', position: 3, name: 'はこぶねっとデスク', item: URL },
    ],
  },
];

const Box = ({ children }: { children: React.ReactNode }) => (
  <div className={`box ${base.card}`}>{children}</div>
);

export default function HakobunetDeskPage() {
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
        title="はこぶねっとデスク"
        lead="日田の会社の「IT担当」、代わりに引き受けます。パソコンやネットの困りごとから、事務の手間を減らす仕組みづくりまで。日田市の合同会社はこぶねっとが、同じ担当者で続けてお手伝いします。"
        crumbs={[
          { href: '/', label: 'TOP' },
          { href: '/service', label: 'サービス' },
          { label: 'はこぶねっとデスク' },
        ]}
      />
      <main className="sub-main">
        <Phrase>
          <section className="sec">
            <Link href="/contact" className="pbtn">
              ▶ 相談する（無料）
            </Link>
          </section>

          <section className="sec">
            <SectionTitle>こんなときにご相談ください</SectionTitle>
            <div className="g4">
              {troubles.map(([t, d]) => (
                <Box key={t}>
                  <h3 className="dot">{t}</h3>
                  <p>{d}</p>
                </Box>
              ))}
            </div>
          </section>

          <section className="sec">
            <SectionTitle>対象とエリア</SectionTitle>
            <div className="g2">
              <Box>
                <h3 className="dot">法人・個人事業主の方</h3>
                <p>お仕事でのご利用に限ります。家庭・私用のご依頼はお受けしていません。</p>
              </Box>
              <Box>
                <h3 className="dot">日田市を中心に</h3>
                <p>
                  会社から車でおおむね50km圏（玖珠町、九重町、由布市湯布院、うきは市、朝倉市、久留米市など）。それより遠い地域もご相談ください。
                </p>
              </Box>
            </div>
          </section>

          <section className="sec">
            <SectionTitle>料金</SectionTitle>
            <div className="g2">
              <Box>
                <h3 className="dot">リモート対応</h3>
                <PriceTable head={['内容', '料金（税抜）']} rows={remote} />
              </Box>
              <Box>
                <h3 className="dot">訪問</h3>
                <PriceTable head={['会社からの道のり', '出張費（税抜）']} rows={travel} />
                <p className={base.note}>
                  作業料金は1時間6,000円（税抜）で、訪問は2時間からです。高速代・駐車場代は実費です。
                </p>
              </Box>
            </div>
            <div className="box" style={{ padding: '20px 22px', marginTop: 24 }}>
              <h3 className="dot" style={{ margin: '0 0 6px' }}>
                日田市中心部は出張費無料・見積もり訪問も無料
              </h3>
              <p style={{ margin: 0 }}>
                パソコンの入れ替えやシステムの導入など、見積もりが必要なご相談は、こちらから伺ってお話をお聞きします（30分程度・会社から10km圏内）。
              </p>
            </div>
          </section>

          <section className="sec">
            <SectionTitle>よくあるご依頼（定額）</SectionTitle>
            <Box>
              <PriceTable head={['メニュー', '料金（税抜）']} rows={menus} />
            </Box>
          </section>

          <section className="sec">
            <SectionTitle>月額の「ITの顧問」</SectionTitle>
            <p>ITのことで困ったときに、すぐ聞ける相談先を。15分単位で気軽にご相談いただけます。</p>
            <div className="g2">
              <Box>
                <PriceTable head={['プラン', '月額（税抜）']} rows={advisor} />
              </Box>
              <Box>
                <dl className={styles.terms}>
                  {advisorTerms.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </Box>
            </div>
            <p className={base.note}>受付状況により、翌月からのご案内になる場合があります。</p>
            <p className={base.note}>
              例：ちょっとした質問が月に5回（1回15分）あった場合、スポットなら30,000円、ITの顧問ライトなら15,000円の範囲内です（いずれも税抜）。
            </p>
          </section>

          <section className="sec">
            <SectionTitle>ご依頼の流れ</SectionTitle>
            <ol className={`g4 ${base.steps}`}>
              {steps.map(([t, d], i) => (
                <li key={t} className={`box ${base.card}`}>
                  <p className={`dot ${base.n}`}>STEP {i + 1}</p>
                  <h3 className="dot">{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
            <p className={base.note}>お支払いはカード決済（事前払い）です。</p>
          </section>

          <section className="sec">
            <SectionTitle>お約束とご注意</SectionTitle>
            <Box>
              <ul className={styles.list}>
                {promises.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Box>
          </section>

          <section className="sec">
            <SectionTitle>よくある質問</SectionTitle>
            <div className="g2">
              {faq.map(([q, a]) => (
                <Box key={q}>
                  <h3 className="dot">{q}</h3>
                  <p>{a}</p>
                </Box>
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
