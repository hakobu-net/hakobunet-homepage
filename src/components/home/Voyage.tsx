import Image from 'next/image';
import Link from 'next/link';
import { listPosts } from '@/lib/posts';
import { topWorks } from '@/data/webWorks';
import Ship from '@/components/site/Ship';
import VoyageController from './VoyageController';
import { isExternal, postHref, ymd } from './postLink';
import styles from './home.module.css';
import Phrase from '@/components/site/Phrase';

// TOP 下部の常設「サービス」セクション（HomeSections）でも使う
export const SERVICES = [
  {
    href: '/service/custom-development',
    ic: '/svg/service/custom.svg',
    title: 'オーダーメイド開発',
    short: 'オーダーメイド',
    text: 'お客様のニーズや目標に合わせたシステム開発',
  },
  {
    href: '/service/ar-vr-development',
    ic: '/svg/service/arvr.svg',
    title: 'AR/VR 開発',
    short: 'AR/VR',
    text: 'Unity、WebARを活用したアプリケーション開発',
  },
  {
    href: '/service/mobile-development',
    ic: '/svg/service/mobile.svg',
    title: 'モバイルアプリ開発',
    short: 'モバイルアプリ',
    text: 'iOS/Android向けネイティブ・ハイブリッドアプリ',
  },
  {
    href: '/service/web-development',
    ic: '/svg/service/web.svg',
    title: 'Webアプリ開発',
    short: 'Webアプリ',
    text: 'フロントエンドからバックエンドまでフルスタック',
  },
];

// JS 無効時は横移動できないので、全パネルを縦に積んで読めるようにする（装飾・HUD・操作ボタンは隠す）
const s = styles;
const NO_JS_CSS = `
.${s.voy}{height:auto}
.${s.stage}{position:static;height:auto;overflow:visible}
.${s.track}{position:relative;width:auto;display:block}
.${s.pn}{display:block;padding:36px clamp(16px,4vw,64px) 28px}
.${s.hud},.${s.ctl},.${s.clouds},.${s.skyg},.${s.mtnw},.${s.sea},.${s.voy} .ship{display:none}
`;

export default async function Voyage() {
  const latest = (await listPosts()).slice(0, 2);

  return (
    <VoyageController>
      <Phrase>
        <div className={styles.stage}>
          <div className={`${styles.hud} dot`} aria-live="polite">
            <span>
              STAGE 1-<span data-v="stg">1</span>　<span data-v="stgName">しゅっこう</span>
            </span>
          </div>
          <div className={styles.skyg} data-v="skyg" aria-hidden="true" />
          <div className={styles.mtnw} aria-hidden="true">
            <div className={styles.mtn} data-v="mtn" />
          </div>
          <div className={styles.clouds} data-v="clouds" aria-hidden="true">
            <span className={styles.cl} style={{ left: '8%', top: '18%' }} />
            <span
              className={styles.cl}
              style={{ left: '30%', top: '26%', transform: 'scale(.75)' }}
            />
            <span className={styles.cl} style={{ left: '52%', top: '15%' }} />
            <span
              className={styles.cl}
              style={{ left: '76%', top: '23%', transform: 'scale(.75)' }}
            />
          </div>

          <div className={styles.track} data-v="track">
            <article className={styles.pn} data-name="しゅっこう">
              <div className={`${styles.in} box ${styles.hero}`}>
                <p className={`${styles.say} dot`}>はこぶロボ「いっしょに しゅっこうしよう！」</p>
                <h1 className="dot">
                  <span className={styles.h1sub}>大分県日田市のシステム開発・ITサポート</span>
                  想いをカタチに、
                  <br />
                  未来を運ぶ。
                </h1>
                <p className={styles.lead}>
                  どんなシステムがほしいか、まだ言葉にならなくても大丈夫。お話を聞くところから、オーダーメイドでカタチにします。
                </p>
                <a href="#svc" className="pbtn" data-v="start">
                  ▶ スタート
                </a>
              </div>
            </article>

            <article className={styles.pn} id="svc" data-name="サービス">
              <div className={styles.in} style={{ maxWidth: 960 }}>
                <h2 className={`${styles.h2} dot`}>
                  アイテムを ゲット！<span className={styles.tag}>システム開発・ITサービス</span>
                </h2>
                {/* 説明つきのカード（リンク）は下部の「サービス」セクション（HomeSections）。
                  ここは雲に乗ったアイテムで、押すとロボがジャンプしてゲットする演出だけ（VoyageController） */}
                <ul className={`${styles.items} dot`}>
                  {SERVICES.map((s, i) => (
                    <li key={s.href} style={{ animationDelay: `${i * 0.4}s` }}>
                      <button type="button" className="box" data-svc={s.short} aria-pressed="false">
                        <Image src={s.ic} alt="" width={56} height={56} unoptimized />
                        {s.short}
                      </button>
                    </li>
                  ))}
                </ul>
                <a href="#home-svc" className="pbtn">
                  ▼ くわしく見る
                </a>
              </div>
            </article>

            <article className={styles.pn} data-name="じっせき">
              <div className={styles.in} style={{ maxWidth: 1040 }}>
                <h2 className={`${styles.h2} dot`}>
                  クリアした ステージ<span className={styles.tag}>開発実績・導入事例</span>
                </h2>
                <div className={styles.wk}>
                  {topWorks.map((w) => (
                    <a
                      key={w.url}
                      href={w.url}
                      {...(isExternal(w.url) && { target: '_blank', rel: 'noopener noreferrer' })}
                      className="box"
                    >
                      <div className={styles.wkimg}>
                        <Image
                          src={w.image}
                          alt={`${w.name} ${w.category}`}
                          fill
                          sizes="(min-width:1024px) 340px, (min-width:768px) 45vw, 120px"
                        />
                      </div>
                      <span>
                        <b className="dot">{w.name}</b>
                        <small>{w.category}</small>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </article>

            <article className={styles.pn} data-name="せんちょう">
              <div className={`${styles.in} box ${styles.cap}`}>
                <p
                  className="dot"
                  style={{ margin: '0 0 10px', color: 'var(--sea2)', fontSize: 15 }}
                >
                  せんちょう「ようこそ、はこぶねっとへ。」
                </p>
                <h2 className={`${styles.h2} dot`} style={{ marginBottom: 12 }}>
                  お客様の想いと未来を、つなげる。
                  <span className={styles.tag}>はこぶねっとについて</span>
                </h2>
                <p style={{ margin: 0, fontSize: 15 }}>
                  ビジョンの実現に向けて、オーダーメイドで最適な技術をご提案します。
                </p>
                <div className={styles.news}>
                  <p className={`${styles.newsHd} dot`}>
                    おしらせ
                    <Link href="/news">一覧へ ▶</Link>
                  </p>
                  <ul>
                    {latest.map((p, i) => {
                      const href = postHref(p);
                      const body = (
                        <>
                          <span className={`${styles.newsMeta} dot`}>
                            {i === 0 && <b>NEW!</b>}
                            <time dateTime={p.date}>{ymd(p.date)}</time>
                          </span>
                          <span className={styles.newsTtl}>{p.title}</span>
                        </>
                      );
                      return (
                        <li key={p.post_id}>
                          {isExternal(href) ? (
                            <a href={href} target="_blank" rel="noopener noreferrer">
                              {body}
                            </a>
                          ) : (
                            <Link href={href}>{body}</Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </article>

            <article className={styles.pn} data-name="ゴール">
              <div className={`${styles.in} ${styles.goal}`}>
                <p
                  className="dot"
                  style={{ margin: '0 0 6px', fontSize: 22, color: 'var(--sea2)' }}
                >
                  STAGE CLEAR!
                </p>
                <h2 className={`${styles.h2} dot`} style={{ marginBottom: 24 }}>
                  つぎの冒険は、
                  <br />
                  あなたの想いから。
                  <span className={styles.tag}>お問い合わせ・ご相談</span>
                </h2>
                <Link
                  href="/contact"
                  className="pbtn"
                  style={{ fontSize: 22, padding: '12px 36px' }}
                >
                  ▶ お問い合わせ
                </Link>
              </div>
            </article>
          </div>

          <div className={styles.sea} aria-hidden="true">
            <div className={styles.seag} data-v="seag" />
            <div className={styles.wv} data-v="wv" />
            <div className={styles.wv2} data-v="wv2" />
          </div>
          <div data-v="ship">
            <Ship />
          </div>
          <p className={`${styles.say2} box dot`} data-v="say" aria-live="polite" hidden />

          <div className={styles.ctl}>
            <button type="button" className="pbtn" data-v="prev" aria-label="前のステージへ">
              ◀
            </button>
            <button type="button" className="pbtn" data-v="next" aria-label="次のステージへ">
              ▶
            </button>
          </div>
        </div>
      </Phrase>
      {/* stage の後ろに置く（VoyageController は firstElementChild を stage として扱う） */}
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: NO_JS_CSS }} />
      </noscript>
    </VoyageController>
  );
}
