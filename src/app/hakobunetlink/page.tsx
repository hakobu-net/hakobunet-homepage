import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import SubHero from '@/components/site/SubHero';
import SectionTitle from '@/components/site/SectionTitle';
import CtaBand from '@/components/site/CtaBand';
import styles from './hakobunetlink.module.css';

const sections = [
  {
    title: 'はこぶねっとリンクでできること',
    items: [
      ['イベントチケット販売', 'オンラインでチケットを販売し、QRコードで入場管理'],
      ['QRチェックイン', 'イベント会場でスマホをかざすだけで入場確認'],
      ['テイクアウト注文', '飲食店のテイクアウト注文を事前決済で受付'],
      ['非接触決済', '店舗でQRコードを提示するだけで決済完了'],
    ],
  },
  {
    title: '導入メリット',
    items: [
      ['公式LINEと連携', '初期設定が簡単で、すぐに始められます'],
      ['オンライン決済', 'Square請求書利用で信頼性抜群'],
      ['QRチケット発行', 'LINEで送信可能、紙のチケット不要'],
      ['決済手数料3.25%', '安心の固定レートで予算管理も簡単'],
      ['翌週金曜日入金', 'スピーディーな入金サイクルでキャッシュフロー改善'],
    ],
  },
  {
    title: '実際の活用例',
    items: [
      ['音楽ライブ', 'チケット販売から入場管理まで一括対応'],
      ['マルシェ出店', '事前注文受付で当日の混雑を回避'],
      ['飲食店', 'テイクアウト予約＆決済で効率化'],
      ['個人セミナー', '講演会の集金を簡単に管理'],
    ],
  },
  {
    title: 'よくある質問',
    items: [
      [
        '個人でも使えますか？',
        'はい、個人事業主の方にもご利用いただけます。小規模なイベントや個人セミナーでも気軽にお使いください。',
      ],
      [
        'LINEは無料で使えますか？',
        '公式LINEアカウントの無料プランでもご利用可能です。メッセージ数に応じて料金プランをお選びいただけます。',
      ],
      ['初期費用はかかりますか？', '初期費用は無料です。決済手数料3.25%のみでご利用いただけます。'],
      [
        'サポートはありますか？',
        '導入から運用まで、専任スタッフがサポートいたします。お気軽にお問い合わせください。',
      ],
    ],
  },
];

const grid = (n: number) => (n === 4 ? 'g4' : n === 5 ? 'g3' : 'g2');

export default function HakobunetLinkPage() {
  return (
    <div className="sub-page">
      <SiteHeader />
      <SubHero
        stage="サービス"
        title="はこぶねっとリンク"
        lead="LINE友だち追加で完了！スマホだけで簡単チケット販売＆決済"
        crumbs={[
          { href: '/', label: 'TOP' },
          { href: '/service', label: 'サービス' },
          { label: 'はこぶねっとリンク' },
        ]}
      />
      <main className="sub-main">
        {sections.map((s) => (
          <section key={s.title} className="sec">
            <SectionTitle>{s.title}</SectionTitle>
            <div className={grid(s.items.length)}>
              {s.items.map(([t, d]) => (
                <div key={t} className={`box ${styles.card}`}>
                  <h3 className="dot">{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
      <CtaBand />
      <SiteFooter />
    </div>
  );
}
