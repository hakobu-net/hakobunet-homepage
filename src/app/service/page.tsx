import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import SubHero from '@/components/site/SubHero';
import SectionTitle from '@/components/site/SectionTitle';
import CtaBand from '@/components/site/CtaBand';
import { webWorks } from '@/data/webWorks';
import { pageMetadata } from '@/lib/metadata';
import styles from './service.module.css';
import Phrase from '@/components/site/Phrase';

export const metadata = pageMetadata({
  path: '/service',
  title: 'サービス内容 | 合同会社はこぶねっと | AR/VR開発・システム開発',
  description:
    '合同会社はこぶねっとのサービス内容。オーダーメイド開発、Unity・WebARを活用したAR/VR開発、Webアプリ・モバイルアプリ開発、日田市周辺の法人向けITサポート「はこぶねっとデスク」、LINEでチケット販売・決済ができる「はこぶねっとリンク」。大分県日田市のIT企業です。',
  keywords:
    'AR/VR開発, Unity, WebAR, Apple Vision Pro, システム開発, Webアプリ開発, モバイルアプリ開発, ITサービス, オーダーメイド開発, フルスタック開発, 大分県, 日田市, はこぶねっと',
  ogDescription:
    'Unity・WebARを活用したAR/VR開発、オーダーメイド開発、Webアプリケーション開発、モバイルアプリケーション開発など、幅広いITサービスを提供しています。大分県日田市のIT企業です。',
});

const ORIGIN = 'https://www.hakobu-net.jp';

const items = [
  {
    id: 'custom-development',
    name: 'オーダーメイド開発',
    ldName: 'オーダーメイド開発',
    short: 'お客様のニーズや目標に合わせたシステム開発',
    desc: 'お客様のニーズや目標に合わせたオーダーメイドのシステム開発を行います。お客様の想いをしっかりと理解し、ビジョンをカタチにすることが私たちの使命です。',
    points: [
      'お客様のニーズに合わせたカスタマイズ',
      '完成後のサポート体制',
      '長期的な運用サポート',
    ],
    serviceType: 'ソフトウェア開発',
    ic: 'custom',
  },
  {
    id: 'ar-vr-development',
    name: 'AR/VR 開発',
    ldName: 'AR/VR開発',
    short: 'Unity、WebARを活用したアプリケーション開発',
    desc: 'Unity、WebARなどのプラットフォームを活用し、AR/VRアプリケーションの開発を行っています。Apple Vision Pro向けの開発、モバイル用ARアプリ、イベント向けARコンテンツなど、幅広い分野での開発実績があります。',
    points: ['Apple Vision Pro対応', 'モバイルARアプリ開発', 'イベント向けARコンテンツ'],
    serviceType: 'AR/VR開発',
    ic: 'arvr',
  },
  {
    id: 'mobile-development',
    name: 'モバイルアプリ開発',
    ldName: 'モバイルアプリケーション開発',
    short: 'iOS/Android向けネイティブ・ハイブリッドアプリ',
    desc: 'React Native / Expo、Swift、Kotlinを使用し、iOS/Androidアプリの開発を行っています。ネイティブアプリ、ハイブリッドアプリのどちらにも対応し、音楽配信アプリや決済アプリなど、多様な実績があります。',
    points: ['ネイティブ/ハイブリッドアプリ開発', '決済アプリ開発'],
    serviceType: 'モバイルアプリ開発',
    ic: 'mobile',
  },
  {
    id: 'web-development',
    name: 'Webアプリ開発',
    ldName: 'Webアプリケーション開発',
    short: 'フロントエンドからバックエンドまでフルスタック',
    desc: 'フロントエンドからバックエンドまでフルスタックで対応可能です。業務管理システム、予約システム、決済システムなど、幅広い分野でのシステム開発を手掛けています。',
    points: ['フルスタック開発', '業務効率化システム', '決済システム開発'],
    serviceType: 'Webアプリケーション開発',
    ic: 'web',
  },
];

const flow = [
  ['おはなし', 'まだ言葉にならない想いも、まずはそのままお聞かせください。'],
  ['ご提案', '目的に合わせて、技術とお見積りをご提案します。'],
  ['開発', 'こまめに確認しながら、いっしょにカタチにします。'],
  ['公開・運用', '公開後の改善や運用も、引き続きお手伝いします。'],
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '合同会社はこぶねっとのサービス一覧',
    description:
      'オーダーメイド開発、AR/VR開発、Webアプリケーション開発、モバイルアプリケーション開発、法人向けITサポート、LINE連携のチケット販売・決済システムを提供しています。',
    itemListElement: [
      ...[items[0], items[1], items[3], items[2]].map((s) => ({
        '@type': 'Service',
        '@id': `${ORIGIN}/service#${s.id}`,
        url: `${ORIGIN}/service#${s.id}`,
        name: s.ldName,
        description: s.desc,
        provider: { '@id': `${ORIGIN}/#organization` },
        areaServed: 'JP',
        serviceType: s.serviceType,
      })),
      // 説明・対象エリアは各ページの構造化データ（同じ @id）が正。食い違わないようここには書かない
      {
        '@type': 'Service',
        '@id': `${ORIGIN}/hakobunetdesk#service`,
        url: `${ORIGIN}/hakobunetdesk`,
        name: 'はこぶねっとデスク',
        provider: { '@id': `${ORIGIN}/#organization` },
        serviceType: '法人向けITサポート',
      },
      {
        '@type': 'Service',
        '@id': `${ORIGIN}/hakobunetlink#service`,
        url: `${ORIGIN}/hakobunetlink`,
        name: 'はこぶねっとリンク',
        provider: { '@id': `${ORIGIN}/#organization` },
        serviceType: 'LINE連携のチケット販売・決済システム',
      },
    ].map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: ORIGIN },
      { '@type': 'ListItem', position: 2, name: 'サービス', item: `${ORIGIN}/service` },
    ],
  },
];

export default function ServicePage() {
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
        title="サービス内容"
        catchCopy="アイテムを ゲット！"
        lead="あなたの冒険に合わせて、必要な道具をそろえます。"
        crumbs={[{ href: '/', label: 'TOP' }, { label: 'サービス' }]}
      />
      <main className="sub-main">
        <Phrase>
          <section className="sec">
            <SectionTitle>アイテム一覧 ― できること</SectionTitle>
            <div className="g2">
              {items.map((s) => (
                <div key={s.id} id={s.id} className={`box ${styles.item}`}>
                  <Image
                    className={styles.ic}
                    src={`/svg/service/${s.ic}.svg`}
                    alt=""
                    width={80}
                    height={80}
                    unoptimized
                  />
                  <div>
                    <h3 className="dot">{s.name}</h3>
                    <p>{s.short}</p>
                    <p className={styles.more}>
                      {s.desc}
                      <br />
                      {s.points.join(' ／ ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="sec">
            <SectionTitle>つながるIT</SectionTitle>
            <div className="box" style={{ padding: 'clamp(20px, 2.6vw, 28px)' }}>
              <p style={{ margin: '0 0 10px' }}>
                私たちが提供する「つながるIT」は、幅広い知識と技術を活かして、お客様の想いと未来をつなげる力になります。常に新しい技術を追求し、お客様のビジネスに必要な最適な技術を提供します。
              </p>
              <p className="dot" style={{ margin: 0, fontSize: 14, color: 'var(--sea2)' }}>
                最新技術の活用 ／ ビジネス課題の解決 ／ 未来志向のソリューション
              </p>
            </div>
          </section>
          <section className="sec">
            <SectionTitle>ステージの進め方 ― ご依頼の流れ</SectionTitle>
            <ol className={`g4 ${styles.flow}`}>
              {flow.map(([t, d], i) => (
                <li key={t} className="box">
                  <p className={`dot ${styles.n}`}>STAGE {i + 1}</p>
                  <h3 className="dot">{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className="sec">
            <SectionTitle>クリアした ステージ ― 実績</SectionTitle>
            <div className="g3">
              {webWorks.map((w) => (
                <div key={w.name} className={`box ${styles.wk}`}>
                  <a href={w.url} target="_blank" rel="noopener noreferrer">
                    <div className={styles.shot}>
                      <Image
                        src={w.image}
                        alt={`${w.name} ${w.category}`}
                        fill
                        sizes="(max-width: 767px) 120px, (max-width: 1023px) 50vw, 400px"
                      />
                    </div>
                    <span>
                      <span className="tag" style={{ background: 'var(--sky)', marginLeft: 4 }}>
                        Web
                      </span>
                      <b className="dot">{w.name}</b>
                      <small>{w.category}</small>
                    </span>
                  </a>
                  {w.description &&
                    (w.creditUrl ? (
                      <a
                        className={styles.credit}
                        href={w.creditUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {w.description}
                      </a>
                    ) : (
                      <small className={styles.credit}>{w.description}</small>
                    ))}
                </div>
              ))}
            </div>
          </section>
          <section className="sec">
            <SectionTitle>はこぶねっとデスク</SectionTitle>
            <div className="box" style={{ padding: 'clamp(20px, 2.6vw, 28px)' }}>
              <p style={{ margin: '0 0 14px' }}>
                会社の「IT担当」を代わりに。パソコンの困りごとから業務の効率化・AI導入まで
              </p>
              <Link href="/hakobunetdesk" className="pbtn">
                ▶ くわしく見る
              </Link>
            </div>
          </section>
          <section className="sec">
            <SectionTitle>はこぶねっとリンク</SectionTitle>
            <div className="box" style={{ padding: 'clamp(20px, 2.6vw, 28px)' }}>
              <p style={{ margin: '0 0 14px' }}>
                LINE友だち追加で完了！スマホだけで簡単チケット販売＆決済
              </p>
              <Link href="/hakobunetlink" className="pbtn">
                ▶ くわしく見る
              </Link>
            </div>
          </section>
        </Phrase>
      </main>
      <CtaBand />
      <SiteFooter />
    </div>
  );
}
