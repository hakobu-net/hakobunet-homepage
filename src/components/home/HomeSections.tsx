import Image from 'next/image';
import Link from 'next/link';
import { CATEGORY_LABEL, listPosts } from '@/lib/posts';
import CtaBand from '@/components/site/CtaBand';
import SectionTitle from '@/components/site/SectionTitle';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import Instagram from '@/components/Instagram';
import RobotGame from '@/components/RobotGame';
import { isExternal, postHref, ymd } from './postLink';
import { SERVICES } from './Voyage';
import styles from './home.module.css';
import Phrase from '@/components/site/Phrase';

export default async function HomeSections() {
  const posts = (await listPosts()).slice(0, 3);

  return (
    <Phrase>
      <div className={`sub-page ${styles.after}`}>
        <div className="sub-main">
          {/* ヘッダーと航海パネルはスクロールで見えなくなるため、サービス・会社紹介への入口をここにも置く */}
          <section className="sec" aria-labelledby="home-svc">
            <SectionTitle id="home-svc">サービス</SectionTitle>
            <div className={`g2 ${styles.svcList}`}>
              {SERVICES.map((sv) => (
                <Link key={sv.href} href={sv.href} className="box">
                  <Image src={sv.ic} alt="" width={56} height={56} unoptimized />
                  <div>
                    <h3 className="dot">{sv.title}</h3>
                    <p>{sv.text}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className={styles.more}>
              <Link href="/service" className="pbtn">
                ▶ サービス詳細へ
              </Link>
            </div>
          </section>

          <section className="sec" aria-labelledby="home-company">
            <SectionTitle id="home-company">会社紹介</SectionTitle>
            <div className={`box ${styles.pad} ${styles.about}`}>
              <p className="dot">「想いをカタチに、未来を運ぶ」</p>
              <p>
                合同会社はこぶねっとは、大分県日田市のIT企業です。お客様一人ひとりの課題や夢に寄り添い、AR/VR開発・システム開発・Webアプリ・モバイルアプリをオーダーメイドでご提案します。日田市周辺の会社向けには「IT担当」を代わりに引き受ける
                <Link href="/hakobunetdesk">はこぶねっとデスク</Link>
                、イベントやお店向けにはLINEでチケット販売・事前決済ができる
                <Link href="/hakobunetlink">はこぶねっとリンク</Link>
                も提供しています。代表のこれまでの開発経験は
                <Link href="/experience">代表の経歴</Link>
                でご紹介しています。
              </p>
            </div>
            <div className={styles.more}>
              <Link href="/company" className="pbtn">
                ▶ 会社紹介へ
              </Link>
            </div>
          </section>

          <section className="sec" aria-labelledby="home-news">
            <SectionTitle id="home-news">ニュース</SectionTitle>
            <div className="g3">
              {posts.map((p) => {
                const href = postHref(p);
                const ext = isExternal(href);
                const body = (
                  <>
                    <div className={styles.newsimg}>
                      <Image
                        src={p.imageUrl}
                        // 画像検索・クローラー向けの alt。リンク内にタイトルがあるので読み上げからは外す
                        alt={`${p.title}のサムネイル`}
                        aria-hidden="true"
                        fill
                        sizes="(min-width:1024px) 400px, (min-width:768px) 45vw, 100vw"
                      />
                    </div>
                    <div className={styles.body}>
                      <div className={`${styles.meta} dot`}>
                        <time dateTime={p.date}>{ymd(p.date)}</time>
                        <span>{CATEGORY_LABEL[p.category] ?? p.category}</span>
                      </div>
                      <h3>{p.title}</h3>
                    </div>
                  </>
                );
                return ext ? (
                  <a
                    key={p.post_id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`box ${styles.card}`}
                  >
                    {body}
                  </a>
                ) : (
                  <Link key={p.post_id} href={href} className={`box ${styles.card}`}>
                    {body}
                  </Link>
                );
              })}
            </div>
            <div className={styles.more}>
              <Link href="/news" className="pbtn">
                ▶ ニュース一覧へ
              </Link>
            </div>
          </section>

          <section className="sec" aria-labelledby="home-case">
            <SectionTitle id="home-case">導入事例</SectionTitle>
            <div className={`box ${styles.pad}`}>
              <YouTubeEmbed videoId="9JLSGL7uzbg" title="はこぶねっと導入事例" />
            </div>
          </section>

          <section className="sec" aria-labelledby="home-ig">
            <SectionTitle id="home-ig">Instagram</SectionTitle>
            <div className={`box ${styles.pad}`}>
              <Instagram />
            </div>
            <div className={styles.more}>
              <a
                href="https://www.instagram.com/hakobunet/"
                className="pbtn"
                target="_blank"
                rel="noopener noreferrer"
                style={{ gap: 10 }}
              >
                <Image
                  src="/svg/sns/instagram.svg"
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                  style={{ imageRendering: 'pixelated' }}
                />
                Instagramで続きを見る
              </a>
            </div>
          </section>

          {/* スマホ（767px以下）では表示しない。キーボード前提のミニゲームのため */}
          <section className={`sec ${styles.gameSec}`} aria-labelledby="home-game">
            <SectionTitle id="home-game">おまけステージ</SectionTitle>
            <div className="box">
              <div className={styles.game}>
                <RobotGame />
              </div>
            </div>
          </section>
        </div>
        <CtaBand />
      </div>
    </Phrase>
  );
}
