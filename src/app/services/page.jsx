'use client';
import React, { useState, useEffect, useCallback } from 'react';
import NavigationMenu from '../../components/navigation-menu';
import Footer from '../../components/Footer';

function MainComponent() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ServiceList 構造化データ
  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '合同会社はこぶねっとのサービス一覧',
    description:
      'AR/VR開発、システム開発、Webアプリケーション開発、モバイルアプリケーション開発など、幅広いITサービスを提供しています。',
    itemListElement: [
      {
        '@type': 'Service',
        position: 1,
        '@id': 'https://www.hakobu-net.jp/services#custom-development',
        name: 'オーダーメイド開発',
        description:
          'お客様のニーズや目標に合わせたオーダーメイドのシステム開発を行います。お客様の想いをしっかりと理解し、ビジョンをカタチにすることが私たちの使命です。',
        provider: {
          '@id': 'https://www.hakobu-net.jp/#organization',
        },
        areaServed: 'JP',
        serviceType: 'ソフトウェア開発',
        offers: {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
        },
      },
      {
        '@type': 'Service',
        position: 2,
        '@id': 'https://www.hakobu-net.jp/services#ar-vr-development',
        name: 'AR/VR開発',
        description:
          'Unity、WebARなどのプラットフォームを活用し、AR/VRアプリケーションの開発を行っています。Apple Vision Pro向けの開発、モバイル用ARアプリ、イベント向けARコンテンツなど、幅広い分野での開発実績があります。',
        provider: {
          '@id': 'https://www.hakobu-net.jp/#organization',
        },
        areaServed: 'JP',
        serviceType: 'AR/VR開発',
        offers: {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
        },
      },
      {
        '@type': 'Service',
        position: 3,
        '@id': 'https://www.hakobu-net.jp/services#web-development',
        name: 'Webアプリケーション開発',
        description:
          'フロントエンドからバックエンドまでフルスタックで対応可能です。業務管理システム、予約システム、決済システムなど、幅広い分野でのシステム開発を手掛けています。',
        provider: {
          '@id': 'https://www.hakobu-net.jp/#organization',
        },
        areaServed: 'JP',
        serviceType: 'Webアプリケーション開発',
        offers: {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
        },
      },
      {
        '@type': 'Service',
        position: 4,
        '@id': 'https://www.hakobu-net.jp/services#mobile-development',
        name: 'モバイルアプリケーション開発',
        description:
          'JavaScript、Java、Swiftなどの言語を使用し、iOS/Androidアプリの開発を行っています。ネイティブアプリ、ハイブリッドアプリのどちらにも対応し、音楽配信アプリや決済アプリなど、多様な実績があります。',
        provider: {
          '@id': 'https://www.hakobu-net.jp/#organization',
        },
        areaServed: 'JP',
        serviceType: 'モバイルアプリ開発',
        offers: {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
        },
      },
    ],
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
        name: 'サービス',
        item: 'https://www.hakobu-net.jp/services',
      },
    ],
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // URLのハッシュが存在する場合、対応する要素までスクロール
    if (window.location.hash) {
      const element = document.getElementById(window.location.hash.slice(1));
      if (element) {
        setTimeout(() => {
          const headerOffset = 96; // pt-24 = 6rem = 96px
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          });
        }, 100);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* 構造化データ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <NavigationMenu />

      <main className="pt-24">
        <section className="py-16 px-6">
          <div className="container mx-auto max-w-4xl">
            <h1 className="font-crimson-text text-2xl md:text-3xl text-gray-900 dark:text-white text-center mb-16">
              サービス
            </h1>

            <div className="space-y-24">
              <div
                id="custom-development"
                className="service-item hover:bg-[#2285b1]/5 transition-colors"
              >
                <h2 className="font-crimson-text text-xl text-white  bg-[#2285b1] p-4 rounded-t-lg">
                  オーダーメイド開発
                </h2>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-b-lg">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    お客様のニーズや目標に合わせたオーダーメイドのシステム開発を行います。お客様の想いをしっかりと理解し、ビジョンをカタチにすることが私たちの使命です。
                  </p>
                  <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      お客様のニーズに合わせたカスタマイズ
                    </li>
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      完成後のサポート体制
                    </li>
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      長期的な運用サポート
                    </li>
                  </ul>
                  {/* <button className="mt-6 bg-[#2285b1] text-white px-6 py-2 rounded-lg hover:bg-[#2285b1]/80 transition-colors">
                    詳細を見る
                  </button> */}
                </div>
              </div>
              <div
                id="ar-vr-development"
                className="service-item hover:bg-[#2285b1]/5 transition-colors"
              >
                <h2 className="font-crimson-text text-xl text-white bg-[#2285b1] p-4 rounded-t-lg">
                  AR/VR開発
                </h2>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-b-lg">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    Unity、WebAR などのプラットフォームを活用し、AR/VR
                    アプリケーションの開発を行っています。Apple Vision Pro 向けの開発、モバイル用 AR
                    アプリ、イベント向け AR コンテンツなど、幅広い分野での開発実績があります。
                  </p>
                  <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      Apple Vision Pro対応
                    </li>
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      モバイルARアプリ開発
                    </li>
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      イベント向けARコンテンツ
                    </li>
                  </ul>
                  {/* <button className="mt-6 bg-[#2285b1] text-white px-6 py-2 rounded-lg hover:bg-[#2285b1]/80 transition-colors">
                    詳細を見る
                  </button> */}
                </div>
              </div>

              <div
                id="web-development"
                className="service-item hover:bg-[#2285b1]/5 transition-colors"
              >
                <h2 className="font-crimson-text text-xl text-white bg-[#2285b1] p-4 rounded-t-lg">
                  Webアプリケーション開発
                </h2>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-b-lg">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    フロントエンドからバックエンドまでフルスタックで対応可能です。業務管理システム、予約システム、決済システムなど、幅広い分野でのシステム開発を手掛けています。
                  </p>
                  <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      フルスタック開発
                    </li>
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      業務効率化システム
                    </li>
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      決済システム開発
                    </li>
                  </ul>
                  {/* <button className="mt-6 bg-[#2285b1] text-white px-6 py-2 rounded-lg hover:bg-[#2285b1]/80 transition-colors">
                    詳細を見る
                  </button> */}
                </div>
              </div>

              <div
                id="mobile-development"
                className="service-item hover:bg-[#2285b1]/5 transition-colors"
              >
                <h2 className="font-crimson-text text-xl text-white bg-[#2285b1] p-4 rounded-t-lg">
                  モバイルアプリケーション開発
                </h2>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-b-lg">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    JavaScript、Java、Swift などの言語を使用し、iOS/Android
                    アプリの開発を行っています。ネイティブアプリ、ハイブリッドアプリのどちらにも対応し、音楽配信アプリや決済アプリなど、多様な実績があります。
                  </p>
                  <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      ネイティブ/ハイブリッドアプリ開発
                    </li>
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      決済アプリ開発
                    </li>
                  </ul>
                  {/* <button className="mt-6 bg-[#2285b1] text-white px-6 py-2 rounded-lg hover:bg-[#2285b1]/80 transition-colors">
                    詳細を見る
                  </button> */}
                </div>
              </div>

              <div className="service-item hover:bg-[#2285b1]/5 transition-colors">
                <h2 className="font-crimson-text text-xl text-white bg-[#2285b1] p-4 rounded-t-lg">
                  つながるIT
                </h2>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-b-lg">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    私たちが提供する「つながるIT」は、幅広い知識と技術を活かして、お客様の想いと未来をつなげる力になります。常に新しい技術を追求し、お客様のビジネスに必要な最適な技術を提供します。
                  </p>
                  <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      最新技術の活用
                    </li>
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      ビジネス課題の解決
                    </li>
                    <li>
                      <i className="fas fa-check text-[#2285b1] mr-2"></i>
                      未来志向のソリューション
                    </li>
                  </ul>
                  {/* <button className="mt-6 bg-[#2285b1] text-white px-6 py-2 rounded-lg hover:bg-[#2285b1]/80 transition-colors">
                    詳細を見る
                  </button> */}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx global>{`
        .service-item {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeIn 0.6s ease-out forwards;
        }

        @keyframes fadeIn {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .service-item:nth-child(1) {
          animation-delay: 0.1s;
        }
        .service-item:nth-child(2) {
          animation-delay: 0.2s;
        }
        .service-item:nth-child(3) {
          animation-delay: 0.3s;
        }
        .service-item:nth-child(4) {
          animation-delay: 0.4s;
        }
        .service-item:nth-child(5) {
          animation-delay: 0.5s;
        }
      `}</style>
    </div>
  );
}

export default MainComponent;
