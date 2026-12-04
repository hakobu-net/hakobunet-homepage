'use client';
import React, { useState, useEffect, useCallback } from 'react';
import NavigationMenu from '../../components/navigation-menu';

function MainComponent() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#2684af] to-[#1e6b8f] text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-noto-sans">
            LINE友だち追加で完了！
            <br />
            スマホだけで簡単チケット販売＆決済
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 font-noto-sans">
            公式LINE × オンライン決済 × QRチケット発行
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-white text-[#2684af] px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors font-noto-sans">
              無料資料をダウンロード
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-[#2684af] transition-colors font-noto-sans">
              今すぐLINEで使ってみる
            </button>
          </div>
        </div>
      </section>

      {/* Product Features */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800 font-noto-sans">
            はこぶねっとリンクでできること
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4 text-[#2684af]">
                <i className="fas fa-ticket-alt"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 font-noto-sans">
                イベントチケット販売
              </h3>
              <p className="text-gray-600 font-noto-sans">
                オンラインでチケットを販売し、QRコードで入場管理
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4 text-[#2684af]">
                <i className="fas fa-qrcode"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 font-noto-sans">
                QRチェックイン
              </h3>
              <p className="text-gray-600 font-noto-sans">
                イベント会場でスマホをかざすだけで入場確認
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4 text-[#2684af]">
                <i className="fas fa-utensils"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 font-noto-sans">
                テイクアウト注文
              </h3>
              <p className="text-gray-600 font-noto-sans">
                飲食店のテイクアウト注文を事前決済で受付
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4 text-[#2684af]">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 font-noto-sans">非接触決済</h3>
              <p className="text-gray-600 font-noto-sans">店舗でQRコードを提示するだけで決済完了</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800 font-noto-sans">
            導入メリット
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-[#2684af] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-check text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800 font-noto-sans">
                    公式LINEと連携
                  </h3>
                  <p className="text-gray-600 font-noto-sans">
                    初期設定が簡単で、すぐに始められます
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-[#2684af] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-check text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800 font-noto-sans">
                    オンライン決済
                  </h3>
                  <p className="text-gray-600 font-noto-sans">Square請求書利用で信頼性抜群</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-[#2684af] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-check text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800 font-noto-sans">
                    QRチケット発行
                  </h3>
                  <p className="text-gray-600 font-noto-sans">LINEで送信可能、紙のチケット不要</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-[#2684af] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-check text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800 font-noto-sans">
                    決済手数料3.25%
                  </h3>
                  <p className="text-gray-600 font-noto-sans">安心の固定レートで予算管理も簡単</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-[#2684af] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-check text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800 font-noto-sans">
                    翌週金曜日入金
                  </h3>
                  <p className="text-gray-600 font-noto-sans">
                    スピーディーな入金サイクルでキャッシュフロー改善
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800 font-noto-sans">
            実際の活用例
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-3xl mb-4 text-[#2684af]">
                <i className="fas fa-music"></i>
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-800 font-noto-sans">音楽ライブ</h3>
              <p className="text-gray-600 text-sm font-noto-sans">
                チケット販売から入場管理まで一括対応
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-3xl mb-4 text-[#2684af]">
                <i className="fas fa-store"></i>
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-800 font-noto-sans">マルシェ出店</h3>
              <p className="text-gray-600 text-sm font-noto-sans">事前注文受付で当日の混雑を回避</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-3xl mb-4 text-[#2684af]">
                <i className="fas fa-coffee"></i>
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-800 font-noto-sans">飲食店</h3>
              <p className="text-gray-600 text-sm font-noto-sans">テイクアウト予約＆決済で効率化</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-3xl mb-4 text-[#2684af]">
                <i className="fas fa-chalkboard-teacher"></i>
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-800 font-noto-sans">個人セミナー</h3>
              <p className="text-gray-600 text-sm font-noto-sans">講演会の集金を簡単に管理</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800 font-noto-sans">
            よくある質問
          </h2>
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold mb-3 text-gray-800 font-noto-sans">
                個人でも使えますか？
              </h3>
              <p className="text-gray-600 font-noto-sans">
                はい、個人事業主の方にもご利用いただけます。小規模なイベントや個人セミナーでも気軽にお使いください。
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold mb-3 text-gray-800 font-noto-sans">
                LINEは無料で使えますか？
              </h3>
              <p className="text-gray-600 font-noto-sans">
                公式LINEアカウントの無料プランでもご利用可能です。メッセージ数に応じて料金プランをお選びいただけます。
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold mb-3 text-gray-800 font-noto-sans">
                初期費用はかかりますか？
              </h3>
              <p className="text-gray-600 font-noto-sans">
                初期費用は無料です。決済手数料3.25%のみでご利用いただけます。
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold mb-3 text-gray-800 font-noto-sans">
                サポートはありますか？
              </h3>
              <p className="text-gray-600 font-noto-sans">
                導入から運用まで、専任スタッフがサポートいたします。お気軽にお問い合わせください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-[#2684af] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-noto-sans">
            今すぐ始めませんか？
          </h2>
          <p className="text-xl mb-8 opacity-90 font-noto-sans">
            LINE連携で簡単決済システムを体験してください
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-white text-[#2684af] px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors font-noto-sans">
              今すぐ無料で始める
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-[#2684af] transition-colors font-noto-sans">
              事例付き資料を見る
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4 font-noto-sans">はこぶねっとリンク</h3>
          <p className="text-gray-400 mb-6 font-noto-sans">
            LINE連携で簡単決済・チケット販売システム
          </p>
          <div className="border-t border-gray-700 pt-6">
            <p className="text-gray-400 text-sm font-noto-sans">
              © 2025 はこぶねっとリンク. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MainComponent;
