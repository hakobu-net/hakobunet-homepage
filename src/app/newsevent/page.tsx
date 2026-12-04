'use client';
import React, { useState, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import FadeInSection from '../../components/fade-in-section';
import NavigationMenu from '../../components/navigation-menu';
import Loading from '../../components/Loading';
import Footer from '../../components/Footer';

interface Post {
  post_id: string;
  title: string;
  description: string;
  imageUrl: string;
  redirectUrl: string;
  date: string;
  category: string;
  tags?: string[];
}

export default function NewsEventPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTag, setSearchTag] = useState('');

  // CollectionPage 構造化データ
  const collectionPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://www.hakobu-net.jp/newsevent#collectionpage',
    url: 'https://www.hakobu-net.jp/newsevent',
    name: 'ニュース / イベント | 合同会社はこぶねっと',
    description:
      '合同会社はこぶねっとの最新ニュース、イベント情報、技術情報をお届けします。AR/VR開発、システム開発に関する情報を発信しています。',
    inLanguage: 'ja-JP',
    isPartOf: {
      '@id': 'https://www.hakobu-net.jp/#website',
    },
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
    ],
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/post');
        const data = await response.json();
        setPosts(data);
        setIsLoading(false);
      } catch (error) {
        console.error('投稿の取得に失敗しました:', error);
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const filteredPosts =
    activeFilter === 'All' ? posts : posts.filter((post) => post.category === activeFilter);

  const finalFilteredPosts = searchTag
    ? filteredPosts.filter((post) =>
        post.tags?.some((tag) => tag.toLowerCase().includes(searchTag.toLowerCase()))
      )
    : filteredPosts;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 構造化データ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {isLoading && <Loading />}

      <Suspense fallback={<div className="h-16 bg-white" aria-label="ナビゲーション読み込み中" />}>
        <NavigationMenu isOpen={isMenuOpen} onClose={closeMenu} />
      </Suspense>
      <main className="pt-40 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* ヘッダーセクション */}
        <FadeInSection>
          <header className="mb-10 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">ニュース / イベント</h1>
            <p className="text-base text-gray-600">最新のお知らせやイベント情報をお届けします</p>
          </header>
        </FadeInSection>

        {/* フィルターボタン */}
        <FadeInSection>
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {['All', 'News', 'Event', 'Other'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  activeFilter === filter
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
                }`}
              >
                {filter === 'All' && 'すべて'}
                {filter === 'News' && 'ニュース'}
                {filter === 'Event' && 'イベント'}
                {filter === 'Other' && 'その他'}
              </button>
            ))}
          </div>
        </FadeInSection>

        {/* タグ検索用の入力フィールド */}
        <FadeInSection>
          <div className="mb-8 flex justify-center">
            <div className="relative w-full max-w-md">
              <input
                type="text"
                placeholder="#タグ名を入力 (例: #技術)"
                value={searchTag}
                onChange={(e) => setSearchTag(e.target.value)}
                className="px-5 py-3 w-full rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
              />
              <span className="absolute right-4 top-3 text-gray-400">🔍</span>
            </div>
          </div>
        </FadeInSection>

        {/* 投稿一覧 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {finalFilteredPosts.map((post, index) => (
            <div key={post.post_id || index} className="h-full">
              <FadeInSection className="h-full">
                <Link
                  href={post.redirectUrl || `/posts/${post.post_id}`}
                  aria-label={`${post.title} の詳細を見る`}
                  target={post.redirectUrl ? '_blank' : '_self'}
                  rel={post.redirectUrl ? 'noopener noreferrer' : ''}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col group"
                >
                  {post.imageUrl && post.imageUrl !== 'N/A' && (
                    <div className="relative h-48 overflow-hidden bg-gray-50 flex items-center justify-center">
                      <img
                        src={post.imageUrl}
                        alt={`${post.title} - 合同会社はこぶねっと ${post.category} | 大分県日田市のIT企業`}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                        loading="lazy"
                        style={{ display: 'block' }}
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-center mb-3">
                      <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                      <time className="text-xs text-gray-500">{formatDate(post.date)}</time>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-3">
                      {post.description.replace(/[#*>`]/g, '')}
                    </p>
                    {post.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-auto pt-3">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full text-xs font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </FadeInSection>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
