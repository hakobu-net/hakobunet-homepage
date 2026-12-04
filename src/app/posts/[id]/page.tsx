import React, { Suspense } from 'react';
import NavigationMenuWrapper from '../../../components/NavigationMenuWrapper';
import YouTubeEmbed from '../../../components/YouTubeEmbed';
import Footer from '../../../components/Footer';
import ReactMarkdown from 'react-markdown';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, listPosts } from '@/lib/posts';

// 投稿は src/data/posts.json の静的データなので、ビルド時に全件生成する
export async function generateStaticParams() {
  return (await listPosts()).map((p) => ({ id: p.post_id }));
}

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return {
      title: '投稿が見つかりません | 合同会社はこぶねっと',
      description: 'お探しの投稿は見つかりませんでした。',
    };
  }

  const description =
    post.description.length > 160 ? post.description.slice(0, 157) + '...' : post.description;

  return {
    title: `${post.title} | 合同会社はこぶねっと`,
    description: `${description}（合同会社はこぶねっと - 大分県日田市のIT企業）`,
    keywords:
      post.keywords?.join(', ') ||
      post.tags?.join(', ') ||
      'AR/VR開発, システム開発, IT企業, 大分県, 日田市',
    authors: [{ name: '合同会社はこぶねっと' }],
    openGraph: {
      title: `${post.title} | 合同会社はこぶねっと`,
      description: description,
      url: `https://www.hakobu-net.jp/posts/${id}`,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: ['合同会社はこぶねっと'],
      images:
        post.imageUrl && post.imageUrl !== 'N/A'
          ? [
              {
                url: post.imageUrl,
                width: 1200,
                height: 630,
                alt: post.title,
              },
            ]
          : [
              {
                url: 'https://www.hakobu-net.jp/og-image.jpg',
                width: 1200,
                height: 630,
                alt: '合同会社はこぶねっと',
              },
            ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | 合同会社はこぶねっと`,
      description: description,
      images:
        post.imageUrl && post.imageUrl !== 'N/A'
          ? [post.imageUrl]
          : ['https://www.hakobu-net.jp/og-image.jpg'],
    },
    alternates: {
      canonical: `https://www.hakobu-net.jp/posts/${id}`,
    },
  };
}

export default async function PostDetailPage({ params }: PageProps) {
  const { id } = await params;
  const post = await getPost(id);

  // 投稿データ全体のログ出力（デバッグ用）
  //   console.log("Full Post Data:", post);

  if (!post) notFound();

  // キーワード表示部分の直前でログ出力
  // console.log('Rendering Keywords:', {
  //     keywords: post.keywords,
  //     tags: post.tags,
  //     hasKeywords: !!post.keywords,
  //     hasTags: !!post.tags
  // });

  // BlogPosting 構造化データ
  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `https://www.hakobu-net.jp/posts/${id}#article`,
    headline: post.title,
    description: post.description,
    image: new URL(
      post.imageUrl && post.imageUrl !== 'N/A' ? post.imageUrl : '/og-image.jpg',
      'https://www.hakobu-net.jp',
    ).href,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Organization',
      '@id': 'https://www.hakobu-net.jp/#organization',
      name: '合同会社はこぶねっと',
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://www.hakobu-net.jp/#organization',
      name: '合同会社はこぶねっと',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.hakobu-net.jp/png/LOGO_C_card.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.hakobu-net.jp/posts/${id}`,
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
        name: 'ニュース / イベント',
        item: 'https://www.hakobu-net.jp/newsevent',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://www.hakobu-net.jp/posts/${id}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      {/* 構造化データ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Suspense fallback={<div className="h-16 bg-white" aria-label="ナビゲーション読み込み中" />}>
        <NavigationMenuWrapper />
      </Suspense>

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <header className="mb-10 border-b-2 border-primary/30 pb-6">
          <div className="flex justify-between items-center mb-6">
            {post.category && (
              <span className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full text-xs font-medium tracking-wider">
                {post.category}{' '}
              </span>
            )}{' '}
          </div>
          <h1
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight mb-4"
            style={{ lineHeight: '1.4' }}
          >
            {post.title}{' '}
          </h1>
          {post.date && (
            <div className="flex justify-end">
              <time className="text-sm text-gray-500 dark:text-gray-400">
                {new Date(post.date).toLocaleDateString('ja-JP')}{' '}
              </time>
            </div>
          )}{' '}
        </header>

        <article className="space-y-8">
          {post.imageUrl && post.imageUrl !== 'N/A' && (
            <div className="rounded-xl overflow-hidden flex justify-center items-center">
              <Image
                src={post.imageUrl}
                alt={`${post.title} - 合同会社はこぶねっと ${post.category || 'ニュース'} | AR/VR開発・システム開発`}
                width={1200}
                height={900}
                sizes="(min-width: 896px) 896px, 100vw"
                loading="eager"
                fetchPriority="high"
                className="w-full h-auto max-w-xs sm:max-w-full"
              />
            </div>
          )}
          {post.description && (
            <div className="text-lg text-gray-600 dark:text-gray-300 mb-6 whitespace-pre-line leading-relaxed">
              <ReactMarkdown
                components={{
                  // 本文中のサイト内画像も最適化して配信（外部画像はそのまま）
                  img: ({ node, src, alt }) =>
                    typeof src === 'string' && src.startsWith('/') ? (
                      <Image
                        src={src}
                        alt={alt ?? ''}
                        width={1200}
                        height={900}
                        sizes="(min-width: 896px) 896px, 100vw"
                        className="w-full h-auto"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={src} alt={alt ?? ''} loading="lazy" />
                    ),
                  // リンクのスタイルをカスタマイズ
                  a: ({ node, ...props }) => (
                    <a
                      className="text-blue-500 hover:underline break-all"
                      target="_blank"
                      rel="noopener noreferrer"
                      {...props}
                    />
                  ),
                  // 見出しのスタイリングを強化（背景付き）
                  h1: ({ node, ...props }) => (
                    <h1
                      className="text-4xl font-extrabold text-white mb-6 mt-10 p-4 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-md"
                      {...props}
                    />
                  ),
                  // h2（##）見出し - メインタイトル
                  h2: ({ node, ...props }) => (
                    <h2
                      className="
                        text-3xl font-bold 
                        text-gray-900 dark:text-blue-50
                        mb-8 mt-12
                        relative
                        inline-block
                        px-4
                        before:content-['']
                        before:absolute
                        before:-bottom-1
                        before:left-0
                        before:w-full
                        before:h-2
                        before:bg-blue-100 dark:before:bg-blue-900
                        before:opacity-60
                        before:rounded-full
                        after:content-['']
                        after:absolute
                        after:-bottom-1
                        after:left-0
                        after:w-1/2
                        after:h-2
                        after:bg-blue-300 dark:after:bg-blue-500
                        after:opacity-80
                      "
                      {...props}
                    />
                  ),
                  // h3（###）見出し - サブタイトル
                  h3: ({ node, ...props }) => (
                    <h3
                      className="
                        text-2xl font-semibold
                        text-gray-800 dark:text-blue-100
                        mb-6 mt-8
                        pl-6
                        relative
                        before:content-['»']
                        before:absolute
                        before:left-0
                        before:text-blue-400 dark:before:text-blue-300
                        before:text-2xl
                      "
                      {...props}
                    />
                  ),
                  h4: ({ node, ...props }) => (
                    <h4
                      className="text-xl font-medium text-gray-600 dark:text-gray-300 mb-3 mt-5 px-2 py-1 bg-gray-50 dark:bg-gray-600 rounded"
                      {...props}
                    />
                  ),
                  h5: ({ node, ...props }) => (
                    <h5
                      className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2 mt-4 px-2"
                      {...props}
                    />
                  ),
                  h6: ({ node, ...props }) => (
                    <h6
                      className="text-base font-medium text-gray-400 dark:text-gray-500 mb-2 mt-3 px-2"
                      {...props}
                    />
                  ),
                  // h3～h6も同様に...
                  // 段落のスタイルを調整
                  p: ({ node, ...props }) => <p className="mb-4" {...props} />,

                  // リストのスタイリングを追加
                  ul: ({ node, ...props }) => (
                    <ul className="list-disc pl-6 space-y-2 mb-4" {...props} />
                  ),
                  ol: ({ node, ...props }) => (
                    <ol className="list-decimal pl-6 space-y-2 mb-4" {...props} />
                  ),
                  li: ({ node, ...props }) => <li className="pl-2" {...props} />,

                  // コードブロックのスタイリング（必要に応じて追加）
                  code: ({ node, ...props }) => (
                    <code className="bg-gray-100 dark:bg-gray-800 p-1 rounded" {...props} />
                  ),
                  hr: () => null, // 水平線を非表示
                }}
              >
                {post.description}
              </ReactMarkdown>
            </div>
          )}
          {post.youtubeId && (
            <div className="rounded-xl overflow-hidden shadow-md">
              <YouTubeEmbed videoId={post.youtubeId} title={`${post.title} 動画`} />
            </div>
          )}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-4">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-800 dark:text-gray-200"
                  >
                    #{tag}{' '}
                  </span>
                ))}{' '}
              </div>
            </div>
          )}{' '}
        </article>

        <div className="mt-32 flex justify-center z-50 animate-bounce">
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-primary flex justify-content text-white rounded-full shadow-md hover:bg-primary/90 transition-colors font-semibold text-base"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            開発のご相談はこちらから
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
