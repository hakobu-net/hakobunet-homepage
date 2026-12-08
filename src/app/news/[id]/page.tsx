import YouTubeEmbed from '@/components/YouTubeEmbed';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import SubHero from '@/components/site/SubHero';
import s from '../news.module.css';
import ReactMarkdown from 'react-markdown';
import remarkBreaks from 'remark-breaks';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/metadata';
import { CATEGORY_LABEL, getPost, listPosts } from '@/lib/posts';
import { excerpt, plainText } from '@/lib/plainText.mjs';
import Phrase from '@/components/site/Phrase';

// 投稿は src/data/posts.json の静的データなので、ビルド時に全件生成する
export async function generateStaticParams() {
  return (await listPosts()).map((p) => ({ id: p.post_id }));
}

type PageProps = { params: Promise<{ id: string }> };

const snsOf = (href?: string) => {
  const host = href?.startsWith('http') ? new URL(href).hostname : '';
  if (host.endsWith('instagram.com')) return 'instagram';
  if (host === 'lin.ee' || host.endsWith('line.me')) return 'line';
  return null;
};

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return {
      title: '投稿が見つかりません | 合同会社はこぶねっと',
      description: 'お探しの投稿は見つかりませんでした。',
    };
  }

  const description = excerpt(plainText(post.description), 120);

  const title = `${post.seoTitle ?? post.title} | 合同会社はこぶねっと`;
  const hasImage = post.imageUrl && post.imageUrl !== 'N/A';
  const image = hasImage ? post.imageUrl : 'https://www.hakobu-net.jp/og-image.jpg';
  const base = pageMetadata({
    path: `/news/${id}`,
    title,
    description: `${description}（合同会社はこぶねっと - 大分県日田市のIT企業）`,
    keywords:
      post.keywords?.join(', ') ||
      post.tags?.join(', ') ||
      'AR/VR開発, システム開発, IT企業, 大分県, 日田市',
    ogDescription: description,
  });

  return {
    ...base,
    authors: [{ name: '合同会社はこぶねっと' }],
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: ['合同会社はこぶねっと'],
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: hasImage ? post.title : '合同会社はこぶねっと',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function PostDetailPage({ params }: PageProps) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) notFound();

  // BlogPosting 構造化データ
  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `https://www.hakobu-net.jp/news/${id}#article`,
    headline: post.title,
    description: excerpt(plainText(post.description), 300),
    image: new URL(
      post.imageUrl && post.imageUrl !== 'N/A' ? post.imageUrl : '/og-image.jpg',
      'https://www.hakobu-net.jp',
    ).href,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@id': 'https://www.hakobu-net.jp/#organization' },
    publisher: { '@id': 'https://www.hakobu-net.jp/#organization' },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.hakobu-net.jp/news/${id}`,
    },
    articleSection: post.category || 'ニュース',
    keywords: post.keywords?.join(', ') || post.tags?.join(', ') || '',
    inLanguage: 'ja-JP',
  };

  // BreadcrumbList 構造化データ
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'ホーム',
        item: 'https://www.hakobu-net.jp',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'ニュース',
        item: 'https://www.hakobu-net.jp/news',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://www.hakobu-net.jp/news/${id}`,
      },
    ],
  };

  const hasImage = post.imageUrl && post.imageUrl !== 'N/A';

  return (
    <div className="sub-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteHeader />
      <SubHero
        small
        stage="ニュース"
        title={post.title}
        crumbs={[
          { href: '/', label: 'TOP' },
          { href: '/news', label: 'ニュース' },
          { label: '記事' },
        ]}
      />
      <main className="sub-main">
        <article className={`box ${s.article}`}>
          <div className={`${s.meta} dot`}>
            {post.date && (
              <time dateTime={post.date}>{post.date.split('-').map(Number).join('/')}</time>
            )}
            {post.category && (
              <span className="tag" style={{ background: '#F2C14E' }}>
                {CATEGORY_LABEL[post.category] ?? post.category}
              </span>
            )}
          </div>
          {hasImage && (
            <Image
              src={post.imageUrl}
              alt={`${post.title} - 合同会社はこぶねっと ${CATEGORY_LABEL[post.category] ?? 'ニュース'} | AR/VR開発・システム開発`}
              width={1200}
              height={900}
              sizes="(min-width: 900px) 836px, 100vw"
              loading="eager"
              fetchPriority="high"
              className={s.hero}
            />
          )}
          {post.description && (
            <div className={s.md}>
              <ReactMarkdown
                // 投稿本文は 1 回の改行も改行として書かれているため、<br> に変換する
                remarkPlugins={[remarkBreaks]}
                components={{
                  // 本文中のサイト内画像も最適化して配信（外部画像はそのまま）
                  img: ({ node, src, alt }) =>
                    typeof src === 'string' && src.startsWith('/') ? (
                      <Image
                        src={src}
                        alt={alt ?? ''}
                        width={1200}
                        height={900}
                        sizes="(min-width: 900px) 836px, 100vw"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={src} alt={alt ?? ''} loading="lazy" />
                    ),
                  // Instagram・LINE のリンクは SNS アイコン付きのボタンにする
                  a: ({ node, href, children, ...props }) => {
                    const sns = snsOf(href);
                    return (
                      <a
                        {...props}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={sns ? s.sns : undefined}
                      >
                        {sns && (
                          <Image
                            src={`/svg/sns/${sns}.svg`}
                            alt=""
                            width={28}
                            height={28}
                            unoptimized
                          />
                        )}
                        {children}
                      </a>
                    );
                  },
                  hr: () => null,
                  // 段落・箇条書き・見出しは文節の途中で改行しない
                  p: ({ node, children, ...props }) => (
                    <p {...props}>
                      <Phrase>{children}</Phrase>
                    </p>
                  ),
                  li: ({ node, children, ...props }) => (
                    <li {...props}>
                      <Phrase>{children}</Phrase>
                    </li>
                  ),
                  // ページの h1 は記事タイトルなので、本文の # は h2 にする
                  h1: ({ node, children, ...props }) => (
                    <h2 {...props}>
                      <Phrase>{children}</Phrase>
                    </h2>
                  ),
                  h2: ({ node, children, ...props }) => (
                    <h2 {...props}>
                      <Phrase>{children}</Phrase>
                    </h2>
                  ),
                  h3: ({ node, children, ...props }) => (
                    <h3 {...props}>
                      <Phrase>{children}</Phrase>
                    </h3>
                  ),
                }}
              >
                {post.description}
              </ReactMarkdown>
            </div>
          )}
          {post.youtubeId && (
            <div className={s.video}>
              <YouTubeEmbed videoId={post.youtubeId} title={`${post.title} 動画`} />
            </div>
          )}
          {post.tags && post.tags.length > 0 && (
            <div className={`${s.tags} dot`}>
              {post.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
          )}
          <div className={s.back}>
            <Link href="/news" className="pbtn">
              ◀ ニュース一覧へ
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
