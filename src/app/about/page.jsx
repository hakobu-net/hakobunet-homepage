'use client';
import React, { useState, useEffect, useCallback } from 'react';
import NavigationMenu from '../../components/navigation-menu';
import Footer from '../../components/Footer';
import Image from 'next/image';

function MainComponent() {
  // AboutPage 構造化データ
  const aboutPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': 'https://www.hakobu-net.jp/about#aboutpage',
    url: 'https://www.hakobu-net.jp/about',
    name: '会社概要 | 合同会社はこぶねっと',
    description:
      '合同会社はこぶねっとの会社概要。社名の由来、特徴、代表メッセージ、会社情報をご紹介します。大分県日田市のIT企業です。',
    inLanguage: 'ja-JP',
    isPartOf: {
      '@id': 'https://www.hakobu-net.jp/#website',
    },
    about: {
      '@id': 'https://www.hakobu-net.jp/#organization',
    },
    mainEntity: {
      '@id': 'https://www.hakobu-net.jp/#organization',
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
        name: '会社概要',
        item: 'https://www.hakobu-net.jp/about',
      },
    ],
  };

  // Person (CEO) 構造化データ
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://www.hakobu-net.jp/about#ceo',
    name: '小山純市',
    givenName: '純市',
    familyName: '小山',
    jobTitle: 'CEO & CTO',
    worksFor: {
      '@id': 'https://www.hakobu-net.jp/#organization',
    },
    image: 'https://www.hakobu-net.jp/png/junichi_koyama.png',
    email: 'junichi.koyama@hakobu-net.jp',
    description:
      '合同会社はこぶねっとの代表取締役CEO兼CTO。お客様の想いをカタチにするため、AR/VR開発、システム開発を中心に技術とビジネスの両面からサービスを提供。',
    knowsAbout: [
      'AR/VR開発',
      'Unity',
      'システム開発',
      'Webアプリケーション開発',
      'モバイルアプリ開発',
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* 構造化データ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <NavigationMenu />
      <main className="pt-20">
        <section id="about" className="py-24 px-6 border-t-4 border-[#1f7ba4]">
          <div className="container mx-auto max-w-4xl">
            <h2 className="font-hannari text-3xl mb-6 text-center text-[#1f7ba4] py-3">
              社名の由来
            </h2>
            <div className="text-center mb-10">
              <p className="font-hannari text-[#1f7ba4] text-xl relative inline-block mx-auto pb-3 after:content-[''] after:absolute after:bottom-0 after:left-1/4 after:right-1/4 after:h-[1px] after:bg-[#1f7ba4]/30 after:w-1/2">
                「はこぶねっと」に込めた4つの想い
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1f7ba4]/10 rounded-full -mr-12 -mt-12"></div>
                <i className="fas fa-box text-[#1f7ba4] text-3xl mb-4"></i>
                <h3 className="font-hannari text-xl text-gray-900 dark:text-white mb-4">
                  1. &quot;箱&quot;に込めた原点
                </h3>
                <p className="font-hannari text-gray-600 dark:text-gray-400">
                  CEOの両親は、日田で紙箱をつくる仕事をしています。
                  私たちもその&quot;箱&quot;のように、人や想いをやさしく包み、
                  地元である日田で寄り添いながら 歩んでいきたいと考えています。
                </p>
              </div>

              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1f7ba4]/10 rounded-full -mr-12 -mt-12"></div>
                <i className="fas fa-truck text-[#1f7ba4] text-3xl mb-4"></i>
                <h3 className="font-hannari text-xl text-gray-900 dark:text-white mb-4">
                  2. &quot;運ぶ&quot;という価値
                </h3>
                <p className="font-hannari text-gray-600 dark:text-gray-400">
                  ITを通じて、人と人、情報や想いをつなぐ。 ただ届けるのではなく、価値を運び、
                  誰かの役に立つつながりを生み出していきたいと思っています。
                </p>
              </div>

              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1f7ba4]/10 rounded-full -mr-12 -mt-12"></div>
                <i className="fas fa-ship text-[#1f7ba4] text-3xl mb-4"></i>
                <h3 className="font-hannari text-xl text-gray-900 dark:text-white mb-4">
                  3. ノアの方舟のように
                </h3>
                <p className="font-hannari text-gray-600 dark:text-gray-400">
                  大切な人や想いをのせて、 安心できる場所を一緒につくりたい。
                  メインカラーも海と、日田の大きな川をイメージした色です。
                </p>
              </div>

              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1f7ba4]/10 rounded-full -mr-12 -mt-12"></div>
                <i className="fas fa-network-wired text-[#1f7ba4] text-3xl mb-4"></i>
                <h3 className="font-hannari text-xl text-gray-900 dark:text-white mb-4">
                  4. &quot;はこぶ&quot;＋&quot;ネットワーク&quot;
                </h3>
                <p className="font-hannari text-gray-600 dark:text-gray-400">
                  親しみやすさとコミュニケーションを大切にしているので
                  温かみを感じるひらがなにしました。
                </p>
              </div>
            </div>

            <div className="mt-8 text-center pt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
              <p className="font-hannari text-gray-600 dark:text-gray-400 mb-6">
                温かく、そして前に進めるチームでありたいと願っています。
              </p>
              <p className="text-[#1f7ba4] font-bold text-center text-2xl mt-2">
                「想いをカタチに、未来を運ぶ」
              </p>
            </div>
          </div>
        </section>

        <section
          id="features"
          className="py-24 px-6 bg-gray-50 dark:bg-gray-800/50 border-t-4 border-[#1f7ba4]"
        >
          <div className="container mx-auto max-w-4xl">
            <h2 className="font-hannari text-3xl mb-12 text-center text-[#1f7ba4] py-3">
              私たちの特徴
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1f7ba4]/10 rounded-full -mr-12 -mt-12"></div>
                <i className="fas fa-lightbulb text-[#1f7ba4] text-3xl mb-4"></i>
                <h3 className="font-hannari text-xl text-gray-900 dark:text-white mb-4">創造性</h3>
                <p className="font-hannari text-gray-600 dark:text-gray-400">
                  独創的なアイデアで課題を解決します
                </p>
              </div>
              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1f7ba4]/10 rounded-full -mr-12 -mt-12"></div>
                <i className="fas fa-code text-[#1f7ba4] text-3xl mb-4"></i>
                <h3 className="font-hannari text-xl text-gray-900 dark:text-white mb-4">技術力</h3>
                <p className="font-hannari text-gray-600 dark:text-gray-400">
                  最新技術で効率的な開発を実現
                </p>
              </div>
              <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1f7ba4]/10 rounded-full -mr-12 -mt-12"></div>
                <i className="fas fa-heart text-[#1f7ba4] text-3xl mb-4"></i>
                <h3 className="font-hannari text-xl text-gray-900 dark:text-white mb-4">
                  信頼関係
                </h3>
                <p className="font-hannari text-gray-600 dark:text-gray-400">
                  お客様との長期的な関係を大切に
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="ceo-message"
          className="py-16 px-6 bg-white dark:bg-gray-900 border-t-4 border-[#1f7ba4]"
        >
          <div className="container mx-auto max-w-3xl">
            <h2 className="font-hannari text-3xl mb-8 text-center text-[#1f7ba4]">
              代表メッセージ
            </h2>
            <div className="flex flex-col md:flex-row items-stretch gap-6 md:gap-12 items-center justify-center max-w-6xl mx-auto w-full">
              <div className="flex-shrink-0 mb-6 md:mb-0 text-center">
                <Image
                  src="/png/junichi_koyama.png"
                  width={224}
                  height={224}
                  sizes="(min-width: 768px) 224px, 160px"
                  alt="合同会社はこぶねっと 代表取締役CEO 小山純市 - AR/VR開発・システム開発を手がける大分県日田市のIT企業経営者"
                  className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-full border-4 border-[#1f7ba4] shadow-md bg-gray-100 dark:bg-gray-800 mx-auto"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between min-h-[10rem]">
                <p className="font-hannari text-gray-700 dark:text-gray-200 mb-4 leading-relaxed">
                  合同会社はこぶねっとは、「想いをカタチに、未来を運ぶ」を理念に掲げ、お客様一人ひとりの課題や夢に寄り添い、最適なITソリューションを提供しています。
                  <br />
                  技術の進化が著しい現代においても、私たちは人と人とのつながりや信頼を大切にし、共に成長できるパートナーであり続けたいと考えています。
                  <br />
                </p>
                <p className="font-hannari text-gray-700 dark:text-gray-200 mb-4 leading-relaxed">
                  これからも地域社会やお客様の発展に貢献できるよう、挑戦と創造を続けてまいります。
                </p>

                <div className="text-right mt-6">
                  <span className="block font-hannari text-[#1f7ba4] dark:text-[#1f7ba4] text-sm font-medium tracking-wider">
                    CEO & CTO
                  </span>
                  <span className="block font-hannari text-gray-800 dark:text-gray-100 text-lg mt-1">
                    小山 純市
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 px-6 bg-gray-50 dark:bg-gray-800/50 border-t-4 border-[#1f7ba4]">
          <div className="container mx-auto max-w-4xl">
            <h2 className="font-hannari text-3xl mb-12 text-center text-[#1f7ba4] py-3">
              会社情報
            </h2>

            <div className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#1f7ba4]/10 rounded-full -mr-12 -mt-12"></div>
              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-4 items-center py-3 border-b border-[#1f7ba4]/10">
                  <span className="col-span-3 font-hannari text-gray-900 dark:text-white">
                    会社名
                  </span>
                  <span className="col-span-9 font-hannari text-gray-600 dark:text-gray-400">
                    合同会社はこぶねっと
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-4 items-center py-3 border-b border-[#1f7ba4]/10">
                  <span className="col-span-3 font-hannari text-gray-900 dark:text-white">
                    所在地
                  </span>
                  <span className="col-span-9 font-hannari text-gray-600 dark:text-gray-400">
                    〒877-0011
                    <br />
                    大分県日田市中城町6番30号
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-4 items-center py-3 border-b border-[#1f7ba4]/10">
                  <span className="col-span-3 font-hannari text-gray-900 dark:text-white">
                    設立年月日
                  </span>
                  <span className="col-span-9 font-hannari text-gray-600 dark:text-gray-400">
                    2024年11月29日
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-4 items-center py-3 border-b border-[#1f7ba4]/10">
                  <span className="col-span-3 font-hannari text-gray-900 dark:text-white">
                    資本金
                  </span>
                  <span className="col-span-9 font-hannari text-gray-600 dark:text-gray-400">
                    100万円
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-4 items-center py-3 border-b border-[#1f7ba4]/10">
                  <span className="col-span-3 font-hannari text-gray-900 dark:text-white">
                    代表
                  </span>
                  <span className="col-span-9 font-hannari text-gray-600 dark:text-gray-400">
                    小山純市
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-4 items-center py-3 border-b border-[#1f7ba4]/10">
                  <span className="col-span-3 font-hannari text-gray-900 dark:text-white">
                    事業内容
                  </span>
                  <span className="col-span-9 font-hannari text-gray-600 dark:text-gray-400">
                    ソフトウェア開発
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-4 items-center py-3">
                  <span className="col-span-3 font-hannari text-gray-900 dark:text-white">
                    メールアドレス
                  </span>
                  <a
                    href="mailto:junichi.koyama@hakobu-net.jp"
                    className="col-span-9 font-hannari text-[#1f7ba4] dark:text-[#1f7ba4] hover:underline transition-colors break-all"
                  >
                    junichi.koyama@hakobu-net.jp
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 group">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-all duration-300 transform group-hover:-translate-y-1 group-hover:shadow-lg">
                <div className="relative h-[300px] w-full border border-gray-100 dark:border-gray-700 rounded-xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3333.75103214992!2d130.93421347654666!3d33.32532377343944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x35416a2197a818a3%3A0xb964c57e76115be7!2z44CSODc3LTAwMTEg5aSn5YiG55yM5pel55Sw5biC5Lit5Z-O55S677yW4oiS77yT77yQ!5e0!3m2!1sja!2sjp!4v1746669252039!5m2!1sja!2sjp&markers=color:red%7C33.3253238,130.9342135"
                    className="absolute inset-0 w-full h-full"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    title="合同会社はこぶねっと 所在地の地図"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                  <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-white/20 dark:border-gray-600/20"></div>
                </div>
                <div className="p-4 text-center">
                  <p className="font-hannari text-sm text-gray-500 dark:text-gray-400">
                    大分県日田市中城町6番30号
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx global>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          main section {
            animation: fadeIn 1s ease-out;
          }

          main section > div {
            animation: fadeIn 1s ease-out;
            animation-fill-mode: both;
          }

          main section:nth-child(2) > div {
            animation-delay: 0.2s;
          }

          main section:nth-child(3) > div {
            animation-delay: 0.4s;
          }
        `}
      </style>
    </div>
  );
}

export default MainComponent;
