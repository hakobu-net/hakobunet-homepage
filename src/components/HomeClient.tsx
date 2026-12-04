'use client';
import React, { useState, useEffect, useCallback, Suspense } from 'react';
import dynamic from 'next/dynamic';
// @ts-ignore - FadeInSection is a JSX component without TypeScript definitions
import FadeInSection from './fade-in-section';
import YouTubeEmbed from './YouTubeEmbed';
import Footer from './Footer';
import Loading from './Loading';
import InstagramStories from './Instagram';
import { webWorks } from '../data/webWorks';
import Image from 'next/image';
import RobotGame from './RobotGame';

const NavigationMenu = dynamic(() => import('./navigation-menu'), {
  loading: () => <div className="h-16 bg-white" aria-label="ナビゲーション読み込み中" />,
});

interface Post {
  post_id: string;
  title: string;
  description: string;
  imageUrl: string;
  redirectUrl?: string;
  date: string;
  category?: string;
  tags?: string[];
}

interface HomeClientProps {
  posts: Post[];
}

export default function HomeClient({ posts }: HomeClientProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {isLoading && <Loading />}
      <Suspense fallback={<div className="h-16 bg-white" aria-label="ナビゲーション読み込み中" />}>
        <NavigationMenu isOpen={isMenuOpen} onClose={closeMenu} />
      </Suspense>
      <main>
        <section
          className="min-h-[70dvh] flex items-center justify-center bg-primary relative pt-20 overflow-hidden"
          aria-label="メインビジュアル"
        >
          <div
            className="text-center text-white px-4 relative z-10"
            style={{ transform: `translateY(${scrollY * 0.2}px)` }}
          >
            <FadeInSection delay={100} aria-label="メインタイトル">
              <h1 className="text-4xl font-bold md:text-5xl mb-4">オーダーメイド×IT</h1>
            </FadeInSection>
            <FadeInSection delay={200} aria-label="サブタイトル">
              <p className="text-2xl md:text-3xl mb-6">想いをカタチに、未来を運ぶ</p>
            </FadeInSection>
            <FadeInSection delay={300} aria-label="お問い合わせボタン">
              <a
                href="/contact"
                className="inline-block bg-white text-primary px-6 py-3 rounded-md text-base font-medium hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
                aria-label="お問い合わせページへ"
              >
                お問い合わせ
              </a>
            </FadeInSection>
          </div>
          <RobotGame />
        </section>

        <section id="services" className="py-16 px-4 bg-white" aria-label="ニュース/イベント">
          <div className="container mx-auto max-w-6xl">
            <FadeInSection aria-label="サービスセクションタイトル">
              <h2 className="text-3xl text-primary mb-8 text-center font-bold tracking-tight">
                ニュース / イベント
              </h2>
            </FadeInSection>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <div
                  key={post.post_id}
                  className="flex flex-col border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white"
                >
                  {post.imageUrl && post.imageUrl !== 'N/A' && (
                    <div className="relative h-48 overflow-hidden bg-gray-50 flex items-center justify-center">
                      <img
                        src={post.imageUrl}
                        alt={`${post.title} - 合同会社はこぶねっと ${post.category || 'ニュース'}`}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                        loading="lazy"
                        style={{ display: 'block' }}
                      />
                    </div>
                  )}
                  <div className="flex-1 flex flex-col p-5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
                        {post.category || '未分類'}
                      </span>
                      <time className="text-xs text-gray-400">
                        {new Date(post.date).toLocaleDateString('ja-JP')}
                      </time>
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-gray-900 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                      {post.description.replace(/[#*>`]/g, '').length > 100
                        ? `${post.description.replace(/[#*>`]/g, '').slice(0, 100)}...`
                        : post.description.replace(/[#*>`]/g, '')}
                    </p>
                    {post.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-auto pt-2">
                      <a
                        href={post.redirectUrl || `/posts/${post.post_id}`}
                        className="inline-flex items-center gap-1 text-primary font-semibold hover:underline text-sm transition-colors"
                        aria-label={`${post.title} の詳細を見る`}
                        target={post.redirectUrl ? '_blank' : '_self'}
                        rel={post.redirectUrl ? 'noopener noreferrer' : ''}
                      >
                        続きを読む
                        <svg
                          className="w-4 h-4 ml-0.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-10">
              <a
                href="/newsevent"
                className="inline-block px-8 py-3 bg-primary text-white rounded-full shadow-md hover:bg-primary/90 transition-colors font-semibold text-base"
                aria-label="ニュース一覧ページへ"
              >
                一覧はこちら
              </a>
            </div>
          </div>
        </section>

        <section id="services" className="py-16 px-4 bg-white" aria-label="サービス一覧">
          <div className="container mx-auto max-w-5xl">
            <FadeInSection aria-label="サービスセクションタイトル">
              <h2 className="text-3xl text-primary mb-8 text-center font-bold">サービス</h2>
            </FadeInSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FadeInSection delay={100} aria-label="オーダーメイド開発">
                <button
                  onClick={() => {
                    window.location.href = '/services#custom-development';
                  }}
                  className="w-full text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 h-full border border-gray-100 hover:border-primary/20 hover:bg-primary/5 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="オーダーメイド開発の詳細を見る"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <i className="fas fa-code text-2xl text-primary" aria-hidden="true">
                      <img
                        src="/svg/spanner.svg"
                        alt="オーダーメイド開発アイコン - システム開発サービス"
                        className="w-12 h-12"
                      />
                    </i>
                  </div>
                  <h3 className="text-xl mb-4 text-gray-900 group-hover:text-primary transition-colors duration-300 font-medium">
                    オーダーメイド開発
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed max-w-sm mx-auto break-words">
                    お客様のニーズや目標に合わせた
                    <br className="hidden md:block" />
                    オーダーメイドのシステム開発
                  </p>
                </button>
              </FadeInSection>
              <FadeInSection delay={200} aria-label="AR/VR開発">
                <button
                  onClick={() => {
                    window.location.href = '/services#ar-vr-development';
                  }}
                  className="w-full text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 h-full border border-gray-100 hover:border-primary/20 hover:bg-primary/5 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="AR/VR開発の詳細を見る"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <i className="fas fa-vr-cardboard text-2xl text-primary" aria-hidden="true">
                      <img
                        src="/svg/vr.svg"
                        alt="AR/VR開発アイコン - Unity・WebARアプリケーション開発"
                        className="w-12 h-12"
                      />
                    </i>
                  </div>
                  <h3 className="text-xl mb-4 text-gray-900 group-hover:text-primary transition-colors duration-300 font-medium">
                    AR/VR 開発
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed max-w-sm mx-auto break-words">
                    Unity、WebARを活用した
                    <br className="hidden md:block" />
                    AR/VRアプリケーション開発
                  </p>
                </button>
              </FadeInSection>
              <FadeInSection delay={300} aria-label="モバイルアプリ開発">
                <button
                  onClick={() => {
                    window.location.href = '/services#mobile-development';
                  }}
                  className="w-full text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 h-full border border-gray-100 hover:border-primary/20 hover:bg-primary/5 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="モバイルアプリ開発の詳細を見る"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <i className="fas fa-mobile-alt text-2xl text-primary" aria-hidden="true">
                      <img
                        src="/svg/smartphone.svg"
                        alt="モバイルアプリ開発アイコン - iOS/Androidアプリ開発"
                        className="w-12 h-12"
                      />
                    </i>
                  </div>
                  <h3 className="text-xl mb-4 text-gray-900 group-hover:text-primary transition-colors duration-300 font-medium">
                    モバイルアプリ開発
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed max-w-sm mx-auto break-words">
                    iOS/Android向けの
                    <br className="hidden md:block" />
                    ネイティブ/ハイブリッドアプリ開発
                  </p>
                </button>
              </FadeInSection>
              <FadeInSection delay={400} aria-label="Webアプリケーション開発">
                <button
                  onClick={() => {
                    window.location.href = '/services#web-development';
                  }}
                  className="w-full text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 h-full border border-gray-100 hover:border-primary/20 hover:bg-primary/5 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="Webアプリケーション開発の詳細を見る"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <i className="fas fa-laptop-code text-2xl text-primary" aria-hidden="true">
                      <img
                        src="/svg/computer.svg"
                        alt="Webアプリケーション開発アイコン - フルスタック開発"
                        className="w-11 h-11"
                      />
                    </i>
                  </div>
                  <h3 className="text-xl mb-4 text-gray-900 group-hover:text-primary transition-colors duration-300 font-medium">
                    Webアプリケーション開発
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed max-w-sm mx-auto break-words">
                    フロントエンドからバックエンドまで
                    <br className="hidden md:block" />
                    フルスタックで対応
                  </p>
                </button>
              </FadeInSection>
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <FadeInSection>
              <h2 className="text-3xl text-primary mb-8 text-center font-bold">
                導入事例・デモ動画
              </h2>
            </FadeInSection>
            <YouTubeEmbed videoId="9JLSGL7uzbg" title="はこぶねっと導入事例" />
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <FadeInSection>
              <h2 className="text-3xl text-primary mb-8 text-center font-bold">Web制作実績</h2>
            </FadeInSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {webWorks.map((work) => (
                <FadeInSection key={work.name} className="h-full">
                  <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
                    <div className="relative bg-gray-200 aspect-video">
                      {work.image ? (
                        <Image src={work.image} alt={work.name} fill className="object-cover" />
                      ) : (
                        <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                          画像を準備中
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-1">{work.name}</h3>
                      <p className="text-sm text-gray-500 mb-2">{work.category}</p>
                      <p className="text-sm text-gray-600 leading-relaxed flex-1">
                        {work.creditUrl && work.description.includes('hitagraphs') ? (
                          <>
                            {work.description.split('hitagraphs')[0]}
                            <a
                              href={work.creditUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline"
                            >
                              hitagraphs
                            </a>
                            {work.description.split('hitagraphs')[1]}
                          </>
                        ) : (
                          work.description
                        )}
                      </p>
                      {work.url && (
                        <div className="mt-3 text-right">
                          <a
                            href={work.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline"
                          >
                            サイトを見る →
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-2xl">
            <h2 className="text-3xl text-primary mb-6 text-center font-bold">はじめに</h2>
            <p className="text-base text-center text-gray-600 mb-6 leading-relaxed max-w-2xl mx-auto">
              はこぶねっとは、お客様の想いと未来をつなげる
              <br className="hidden md:block" />
              ITサービスを提供しています。
              <br className="hidden md:block" />
              お客様のビジョンを実現するため、
              <br className="hidden md:block" />
              オーダーメイドで最適な技術をご提案。
              <br className="hidden md:block" />
              私たちは、技術を通じてお客様の課題を解決し、
              <br className="hidden md:block" />
              未来に向かって一歩踏み出すお手伝いをいたします。
            </p>
            <div className="text-center">
              <a href="/about" className="text-base text-primary hover:underline">
                詳しく見る
              </a>
            </div>
          </div>
        </section>

        <section id="instagram" className="py-12 px-4">
          <div className="container mx-auto">
            <FadeInSection>
              <h2 className="text-3xl text-primary mb-8 text-center font-bold">Instagram</h2>
              <div className="relative">
                <InstagramStories />
                <div className="mt-6 text-center">
                  <a
                    href="https://www.instagram.com/hakobunet/"
                    className="inline-block px-8 py-3 bg-primary text-white rounded-full shadow-md hover:bg-primary/90 transition-colors font-semibold text-base"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    続きを見る
                  </a>
                </div>
              </div>
            </FadeInSection>
          </div>
        </section>

        <section id="contact" className="py-16 px-4 bg-[#2285b1] relative overflow-hidden">
          <div className="geometric-bg absolute inset-0"></div>
          <div className="container mx-auto max-w-2xl text-center relative z-10">
            <FadeInSection>
              <h2 className="font-hannari text-3xl text-white mb-4">お問い合わせ</h2>
              <p className="text-base text-white mb-6 leading-relaxed max-w-2xl mx-auto">
                お客様の想いやご要望をお聞きし、
                <br className="hidden md:block" />
                最適な技術をご提案します。
                <br className="hidden md:block" />
                お気軽にお問い合わせください。
              </p>
              <a
                href="/contact"
                className="cta-button inline-block bg-white text-[#2285b1] px-6 py-2 rounded relative overflow-hidden"
              >
                <span className="relative z-10">お問い合わせはこちら</span>
                <div className="ripple absolute inset-0 bg-[#2285b1]/10"></div>
              </a>
            </FadeInSection>
          </div>
        </section>
      </main>

      <Footer />
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-char {
          opacity: 0;
          animation: fadeIn 0.3s ease forwards;
        }

        .cta-button:hover {
          transform: translateY(-1px);
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </div>
  );
}
