'use client';
import Link from 'next/link';
import React, { useState, useEffect, useCallback } from 'react';
import Footer from '../../components/Footer';

function MainComponent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 dark:bg-gray-900/90' : 'bg-transparent'
        } backdrop-blur-sm`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link
              href="/"
              className="text-lg font-crimson-text text-gray-900 dark:text-white tracking-wider"
            >
              はこぶねっと
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/services"
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                サービス
              </Link>
              <Link
                href="/about"
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                会社概要
              </Link>
            </div>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 dark:text-gray-300"
            >
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>

        <div
          className={`md:hidden transition-all duration-300 ${
            isMenuOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
          } overflow-hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm`}
        >
          <div className="container mx-auto px-6 py-4">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/services"
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                サービス
              </Link>
              <Link
                href="/about"
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                会社概要
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <h1 className="font-crimson-text text-2xl text-gray-900 dark:text-white mb-16 text-center">
            実績・経歴
          </h1>

          <section className="mb-16">
            <h2 className="font-crimson-text text-xl text-gray-900 dark:text-white mb-8">
              職務経歴要約
            </h2>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                経験豊富なフルスタックエンジニアとして、Web アプリケーション開発、AR/VR
                開発、モバイルアプリ開発など、多岐にわたる分野で実績があります。
                企画から設計、開発、リリースまで、一貫した対応力と誠実なサポートが強みです。
              </p>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-crimson-text text-xl text-gray-900 dark:text-white mb-8">経験</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <h3 className="font-crimson-text text-lg text-gray-900 dark:text-white mb-4">
                  開発経験
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>
                    Web アプリケーション開発:
                    フロントエンド（JavaScript、HTML、CSS）、バックエンド（PHP、Java、Python）
                  </li>
                  <li>AR/VR 開発: Unity、ARDK、WebAR などを活用した AR/VR 開発</li>
                  <li>
                    モバイルアプリ開発: iOS/Android 向けアプリの開発（ネイティブ/ハイブリッド）
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <h3 className="font-crimson-text text-lg text-gray-900 dark:text-white mb-4">
                  スキル
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>幅広いプラットフォームの活用</li>
                  <li>お客様の要望に即したシステム開発</li>
                  <li>ユーザーのニーズを的確に把握し、柔軟に対応</li>
                  <li>チームワークを重視し、効率的なプロジェクト運営</li>
                  <li>新しい技術やアイデアへの積極的な挑戦</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-crimson-text text-xl text-gray-900 dark:text-white mb-8">
              よくある質問
            </h2>
            <div className="space-y-6">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <h3 className="font-crimson-text text-lg text-gray-900 dark:text-white mb-4">
                  Q: どのようなシステムでも対応していただけますか？
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  A: はい、バックエンド開発、AR/VR
                  技術、クラウドシステムなど、幅広い分野に対応しています。お客様のニーズに合わせた最適な技術でサポートいたします。
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <h3 className="font-crimson-text text-lg text-gray-900 dark:text-white mb-4">
                  Q: 開発後のサポートはありますか？
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  A:
                  開発後も、運用に関するご相談や、追加機能の開発など、継続的なサポートを行っています。
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-crimson-text text-xl text-gray-900 dark:text-white mb-8">
              技術スキル
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                <i className="fab fa-react text-2xl text-blue-500 mb-2"></i>
                <p className="text-gray-600 dark:text-gray-400">React</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                <i className="fab fa-node-js text-2xl text-green-500 mb-2"></i>
                <p className="text-gray-600 dark:text-gray-400">Node.js</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                <i className="fas fa-database text-2xl text-purple-500 mb-2"></i>
                <p className="text-gray-600 dark:text-gray-400">SQL</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                <i className="fab fa-aws text-2xl text-orange-500 mb-2"></i>
                <p className="text-gray-600 dark:text-gray-400">AWS</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-crimson-text text-xl text-gray-900 dark:text-white mb-8">
              プロジェクト実績
            </h2>
            <div className="space-y-8">
              <div className="relative pl-8 pb-8 border-l-2 border-gray-200 dark:border-gray-700">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                  <h3 className="font-crimson-text text-lg text-gray-900 dark:text-white mb-2">
                    大規模ECサイトリニューアル
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2024年</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    年間売上100億円規模のECサイトのフルリニューアル。
                    パフォーマンス改善により、ページ読み込み時間を50%削減。
                  </p>
                </div>
              </div>

              <div className="relative pl-8 pb-8 border-l-2 border-gray-200 dark:border-gray-700">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                  <h3 className="font-crimson-text text-lg text-gray-900 dark:text-white mb-2">
                    業務管理システム開発
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2023年</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    製造業向け業務管理システムの設計・開発。
                    業務効率を30%向上させ、年間1000万円のコスト削減を実現。
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default MainComponent;
