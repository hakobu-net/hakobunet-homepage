import React from 'react';
import Image from 'next/image';

const Loading = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white dark:bg-gray-900 z-50">
      {/* 揺れるロゴアイコン */}
      <div className="animate-sway">
        <Image
          src="/png/LOGO_C.png"
          alt="はこぶねっとロゴ"
          width={120}
          height={120}
          className="drop-shadow-lg"
          priority
        />
      </div>

      {/* 読み込みメッセージ（フェードインアニメーション） */}
      <p className="mt-6 text-gray-500 dark:text-gray-400 animate-fade-in">読み込み中...</p>
    </div>
  );
};

export default Loading;
