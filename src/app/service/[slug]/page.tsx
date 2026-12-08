import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import SubHero from '@/components/site/SubHero';
import SectionTitle from '@/components/site/SectionTitle';
import CtaBand from '@/components/site/CtaBand';
import Phrase from '@/components/site/Phrase';
import { SERVICE_FLOW, SERVICE_ITEMS } from '@/data/services';
import { webWorks } from '@/data/webWorks';
import { pageMetadata, SITE_URL } from '@/lib/metadata';
import { listPosts } from '@/lib/posts';
import styles from '../service.module.css';

type PageProps = { params: Promise<{ slug: string }> };

const find = (slug: string) => SERVICE_ITEMS.find((s) => s.id === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_ITEMS.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const s = find((await params).slug);
  if (!s) return {};
  return pageMetadata({
    path: `/service/${s.id}`,
    title: s.title,
    description: s.description,
    keywords: `${s.ldName}, ${s.tech.join(', ')}, 大分県, 日田市, はこぶねっと`,
  });
}

const BOX = { padding: 'clamp(20px, 2.6vw, 28px)' };

export default async function ServiceDetailPage({ params }: PageProps) {
  const s = find((await params).slug);
  if (!s) notFound();

  const url = `${SITE_URL}/service/${s.id}`;
  const posts = (await listPosts()).filter((p) => s.posts.includes(p.post_id));
  const others = SERVICE_ITEMS.filter((o) => o.id !== s.id);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      url,
      name: s.ldName,
      description: s.desc,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'JP',
      serviceType: s.serviceType,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'サービス', item: `${SITE_URL}/service` },
        { '@type': 'ListItem', position: 3, name: s.ldName, item: url },
      ],
    },
  ];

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
        title={s.name}
        lead={s.short}
        crumbs={[
          { href: '/', label: 'TOP' },
          { href: '/service', label: 'サービス' },
          { label: s.name },
        ]}
      />
      <main className="sub-main">
        <Phrase>
          <section className="sec">
            <SectionTitle>{`${s.ldName}について`}</SectionTitle>
            <div className={`box ${styles.item}`}>
              <Image
                className={styles.ic}
                src={`/svg/service/${s.ic}.svg`}
                alt=""
                width={80}
                height={80}
                unoptimized
              />
              <div>
                <p>{s.desc}</p>
                <ul className={`dot ${styles.points}`}>
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="sec">
            <SectionTitle>対応技術</SectionTitle>
            <div className="box" style={BOX}>
              <ul className={styles.tags}>
                {s.tech.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {posts.length > 0 && (
            <section className="sec">
              <SectionTitle>制作事例・実績</SectionTitle>
              <ul className={`box ${styles.links}`} style={BOX}>
                {posts.map((p) => (
                  <li key={p.post_id}>
                    <Link href={`/news/${p.post_id}`}>{p.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {s.works && (
            <section className="sec">
              <SectionTitle>Webサイトの制作実績</SectionTitle>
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
                        <b className="dot">{w.name}</b>
                        <small>{w.category}</small>
                      </span>
                    </a>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="sec">
            <SectionTitle>ご依頼の流れ</SectionTitle>
            <ol className={`g4 ${styles.flow}`}>
              {SERVICE_FLOW.map(([t, d], i) => (
                <li key={t} className="box">
                  <p className={`dot ${styles.n}`}>STAGE {i + 1}</p>
                  <h3 className="dot">{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="sec">
            <SectionTitle>ほかのサービス</SectionTitle>
            <ul className={`box ${styles.links}`} style={BOX}>
              {others.map((o) => (
                <li key={o.id}>
                  <Link href={`/service/${o.id}`}>{o.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/hakobunetdesk">はこぶねっとデスク（法人向けITサポート）</Link>
              </li>
              <li>
                <Link href="/hakobunetlink">はこぶねっとリンク（LINEでチケット販売・決済）</Link>
              </li>
            </ul>
          </section>
        </Phrase>
      </main>
      <CtaBand />
      <SiteFooter />
    </div>
  );
}
