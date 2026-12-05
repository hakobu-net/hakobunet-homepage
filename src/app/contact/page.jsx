'use client';
import React, { useState, useEffect, useCallback } from 'react';
import NavigationMenu from '../../components/navigation-menu';
import Footer from '../../components/Footer';

function MainComponent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiry_type: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);
  const [completionPercentage, setCompletionPercentage] = useState(0);
  const [activeField, setActiveField] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const getFormBackground = () => {
    if (formData.inquiry_type === 'service') return 'bg-[#e8f4f8]';
    if (formData.inquiry_type === 'price') return 'bg-[#f0f7ed]';
    if (formData.inquiry_type === 'support') return 'bg-[#fff4e6]';
    if (formData.inquiry_type === 'other') return 'bg-[#f8f0f8]';
    return 'bg-white';
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeModal = () => {
    setShowModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isConfirming) {
      setIsConfirming(true);
      return;
    }

    // ローディング開始
    setIsLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('送信に失敗しました');
      }

      setSubmitted(true);
      setShowModal(true);
      setIsConfirming(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiry_type: '',
        message: '',
      });
    } catch (err) {
      setError('送信に失敗しました。お手数ですが、時間をおいて再度お試しください。');
      console.error(err);
    } finally {
      // ローディング終了
      setIsLoading(false);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
    setActiveField(name);

    const requiredFields = ['name', 'email', 'inquiry_type', 'message'];
    const filledRequiredFields = requiredFields.filter((field) => formData[field]?.trim());
    setCompletionPercentage((filledRequiredFields.length / requiredFields.length) * 100);
  };
  const handleBack = () => {
    setIsConfirming(false);
  };
  const faqs = [
    {
      question: 'どのようなシステムでも対応していただけますか？',
      answer:
        'はい、バックエンド開発、AR/VR 技術、クラウドシステムなど、幅広い分野に対応しています。お客様のニーズに合わせた最適な技術でサポートいたします。',
    },
    {
      question: '開発後のサポートはありますか？',
      answer:
        '開発後も、運用に関するご相談や、追加機能の開発など、継続的なサポートを行っています。',
    },
    {
      question: '料金体系について教えてください',
      answer:
        'お客様にとって最適な価格で、質の高いシステム開発を提供します。無駄なコストを抑え、必要な機能に焦点を当てたシンプルで効果的な開発を心がけています。',
    },
    {
      question: 'プロジェクトの進め方について教えてください',
      answer:
        'お客様との信頼関係を最も大切にし、プロジェクト進行中は定期的にコミュニケーションを取りながら柔軟に対応し、お客様の期待に応えます。',
    },
  ];

  // FAQPage 構造化データ
  const faqPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://www.hakobu-net.jp/contact#faqpage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  // ContactPage 構造化データ
  const contactPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': 'https://www.hakobu-net.jp/contact#contactpage',
    url: 'https://www.hakobu-net.jp/contact',
    name: 'お問い合わせ | 合同会社はこぶねっと',
    description:
      'AR/VR開発、システム開発、Webアプリケーション開発、モバイルアプリケーション開発など、ITサービスに関するご相談を承っております。',
    inLanguage: 'ja-JP',
    isPartOf: {
      '@id': 'https://www.hakobu-net.jp/#website',
    },
    about: {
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
        name: 'お問い合わせ',
        item: 'https://www.hakobu-net.jp/contact',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 構造化データ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <NavigationMenu />

      <main className="pt-20">
        <div className="relative h-[300px] mb-16">
          <div className="absolute inset-0 bg-primary"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-white mb-4">お問い合わせ</h1>
              <p className="text-white/90">お気軽にご相談ください</p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6">
          <section className="mb-24 px-4">
            <h2 className="text-3xl text-primary mb-12 text-center font-bold">よくある質問</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <summary className="cursor-pointer p-6 font-medium text-lg flex items-center justify-between">
                    <span>{faq.question}</span>
                    <span className="transition-transform duration-300 group-open:rotate-180">
                      <i className="fas fa-chevron-down text-[#1f7ba4]"></i>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">{faq.answer}</div>
                </details>
              ))}
            </div>
          </section>

          <section className="max-w-2xl mx-auto mb-24 px-2 sm:px-4">
            <h2 className="text-3xl text-primary mb-12 text-center font-bold">
              <span className="block sm:inline">
                お問い合わせ
                <br className="block sm:hidden" />
                フォーム
              </span>
            </h2>
            <form
              onSubmit={handleSubmit}
              className={`p-4 sm:p-8 rounded-xl shadow-lg transition-all duration-500 ${getFormBackground()}`}
            >
              {!isConfirming ? (
                <>
                  <div className="form-field bg-white dark:bg-gray-800 p-4 sm:p-6">
                    <label
                      htmlFor="name"
                      className="block text-base text-gray-700 dark:text-gray-300 mb-3"
                    >
                      お名前 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="山田 太郎"
                      className="form-input w-full px-3 sm:px-4 py-3 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-[#1f7ba4] focus:border-[#1f7ba4] dark:bg-gray-800 dark:text-white text-base text-[16px] sm:text-base"
                      required
                    />
                  </div>
                  <div className="form-field bg-white dark:bg-gray-800 p-4 sm:p-6">
                    <label
                      htmlFor="email"
                      className="block text-base text-gray-700 dark:text-gray-300 mb-3"
                    >
                      メールアドレス <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      className="form-input w-full px-3 sm:px-4 py-3 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-[#1f7ba4] focus:border-[#1f7ba4] dark:bg-gray-800 dark:text-white text-base text-[16px] sm:text-base"
                      required
                    />
                  </div>
                  <div className="form-field bg-white dark:bg-gray-800 p-4 sm:p-6">
                    <label
                      htmlFor="phone"
                      className="block text-base text-gray-700 dark:text-gray-300 mb-3"
                    >
                      電話番号
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="090-1234-5678"
                      className="form-input w-full px-3 sm:px-4 py-3 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-[#1f7ba4] focus:border-[#1f7ba4] dark:bg-gray-800 dark:text-white text-base text-[16px] sm:text-base"
                    />
                  </div>
                  <div className="form-field bg-white dark:bg-gray-800 p-4 sm:p-6">
                    <label
                      htmlFor="inquiry_type"
                      className="block text-base text-gray-700 dark:text-gray-300 mb-3"
                    >
                      お問い合わせ種類 <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="inquiry_type"
                      name="inquiry_type"
                      value={formData.inquiry_type}
                      onChange={handleChange}
                      className="form-input w-full px-3 sm:px-4 py-3 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-[#1f7ba4] focus:border-[#1f7ba4] dark:bg-gray-800 dark:text-white text-base text-[16px] sm:text-base"
                      required
                    >
                      <option value="">選択してください</option>
                      <option value="service">サービスについて</option>
                      <option value="price">料金について</option>
                      <option value="support">サポートについて</option>
                      <option value="other">その他</option>
                    </select>
                  </div>
                  <div className="form-field bg-white dark:bg-gray-800 p-4 sm:p-6">
                    <label
                      htmlFor="message"
                      className="block text-base text-gray-700 dark:text-gray-300 mb-3"
                    >
                      お問い合わせ内容 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      placeholder="具体的な内容をご記入ください"
                      className="form-input w-full px-3 sm:px-4 py-3 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-[#1f7ba4] focus:border-[#1f7ba4] dark:bg-gray-800 dark:text-white text-base text-[16px] sm:text-base"
                      required
                    ></textarea>
                  </div>
                  <div className="text-center">
                    <button
                      type="submit"
                      className="form-field submit-button w-full max-w-md bg-[#1f7ba4] text-white py-4 rounded-lg hover:bg-[#1a6d8f] transition-all text-lg text-[18px] sm:text-lg"
                    >
                      送信
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-crimson-text text-gray-900 dark:text-white">
                      入力内容の確認
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">お名前</p>
                        <p className="text-gray-900 dark:text-white">{formData.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">メールアドレス</p>
                        <p className="text-gray-900 dark:text-white">{formData.email}</p>
                      </div>
                      {formData.phone && (
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">電話番号</p>
                          <p className="text-gray-900 dark:text-white">{formData.phone}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">お問い合わせ種類</p>
                        <p className="text-gray-900 dark:text-white">
                          {formData.inquiry_type === 'service' && 'サービスについて'}
                          {formData.inquiry_type === 'price' && '料金について'}
                          {formData.inquiry_type === 'support' && 'サポートについて'}
                          {formData.inquiry_type === 'other' && 'その他'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">お問い合わせ内容</p>
                        <p className="text-gray-900 dark:text-white whitespace-pre-wrap">
                          {formData.message}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="w-1/2 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                      disabled={isLoading}
                    >
                      修正する
                    </button>
                    <button
                      type="submit"
                      className="w-1/2 bg-[#1f7ba4] text-white py-3 rounded-lg hover:bg-[#1a6d8f] transition-colors relative"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="opacity-0">送信する</span>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                          </div>
                        </>
                      ) : (
                        '送信する'
                      )}
                    </button>
                  </div>
                </div>
              )}
              {submitted && showModal && (
                <div
                  className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
                  onClick={closeModal}
                >
                  <div
                    className="bg-white p-8 rounded-lg max-w-md w-full mx-4 relative"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={closeModal}
                      className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 transition-colors"
                      aria-label="閉じる"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                    <div className="stamp-content text-center">
                      <i className="fas fa-check-circle text-4xl text-green-600 mb-4"></i>
                      <p className="text-green-700 text-lg font-bold">
                        お問い合わせありがとうございます。
                      </p>
                      <p className="text-green-600 text-sm mt-2 mb-4">
                        内容を確認次第、ご連絡させていただきます。
                      </p>
                      <button
                        onClick={closeModal}
                        className="mt-2 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition-colors"
                      >
                        閉じる
                      </button>
                    </div>
                  </div>
                  <div className="confetti-container"></div>
                </div>
              )}
              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900 rounded-lg p-4">
                  <p className="text-red-700 dark:text-red-300 text-center">{error}</p>
                </div>
              )}
              {isLoading && !isConfirming && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center">
                    <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full mb-4"></div>
                    <p className="text-gray-700">送信中...</p>
                  </div>
                </div>
              )}
            </form>
          </section>
        </div>
      </main>

      <Footer />

      <style jsx global>{`
        .nav-link {
          @apply relative text-gray-700 hover:text-[#1f7ba4] transition-colors;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          @apply outline-none ring-2 ring-[#1f7ba4] border-transparent;
        }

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

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .form-field {
          opacity: 0;
          animation: slideIn 0.8s ease-out forwards;
        }

        .form-field:nth-child(1) {
          animation-delay: 0.2s;
        }
        .form-field:nth-child(2) {
          animation-delay: 0.4s;
        }
        .form-field:nth-child(3) {
          animation-delay: 0.6s;
        }
        .form-field:nth-child(4) {
          animation-delay: 0.8s;
        }
        .form-field:nth-child(5) {
          animation-delay: 1s;
        }
        .form-field:nth-child(6) {
          animation: fadeIn 1.2s ease-out forwards;
          animation-delay: 1.2s;
        }

        .submit-button {
          opacity: 0;
          animation: fadeIn 1s ease-out forwards;
          animation-delay: 1.4s;
          transition: all 0.5s ease;
          background: linear-gradient(
            90deg,
            #1f7ba4 ${(props) => props.completionPercentage}%,
            #ccc ${(props) => props.completionPercentage}%
          );
        }

        .submit-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(34, 133, 177, 0.2);
        }

        @keyframes stampIn {
          0% {
            transform: scale(2) rotate(-15deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.2) rotate(5deg);
            opacity: 0.5;
          }
          100% {
            transform: scale(1) rotate(0);
            opacity: 1;
          }
        }

        @keyframes confettiDrop {
          0% {
            transform: translateY(-100vh) rotate(0deg);
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
          }
        }

        .completion-animation {
          position: relative;
          width: 100%;
          height: 300px;
          overflow: hidden;
        }

        .stamp-container {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: stampIn 1s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        }

        .stamp {
          background: #fff;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
          position: relative;
        }

        .stamp::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          border: 2px solid #4caf50;
          border-radius: 1rem;
          animation: focusRing 2s infinite;
        }

        .confetti-container {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .confetti-container::before,
        .confetti-container::after {
          content: '🎉';
          position: absolute;
          font-size: 2rem;
          animation: confettiDrop 2s linear infinite;
        }

        .confetti-container::before {
          left: 20%;
          animation-delay: 0.5s;
        }

        .confetti-container::after {
          right: 20%;
          animation-delay: 1s;
        }

        .active-input {
          transform: scale(1.02);
          transition: transform 0.3s ease;
        }
      `}</style>
    </div>
  );
}

export default MainComponent;
