import Image from 'next/image';
import Link from 'next/link';
import { CATEGORY_LABEL, listPosts } from '@/lib/posts';
import CtaBand from '@/components/site/CtaBand';
import SectionTitle from '@/components/site/SectionTitle';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import Instagram from '@/components/Instagram';
import RobotGame from '@/components/RobotGame';
import { isExternal, postHref, ymd } from './postLink';
import styles from './home.module.css';

export default async function HomeSections() {
  const posts = (await listPosts()).slice(0, 3);

  return (
    <div className={`sub-page ${styles.after}`}>
      <div className="sub-main">
        <section className="sec" aria-labelledby="home-news">
          <SectionTitle id="home-news">こうかい にっし</SectionTitle>
          <div className="g3">
            {posts.map((p) => {
              const href = postHref(p);
              const ext = isExternal(href);
              const body = (
                <>
                  <div className={styles.newsimg}>
                    <Image
                      src={p.imageUrl}
                      alt=""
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
  );
}
