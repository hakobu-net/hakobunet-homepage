'use client';
import React, { useState, useEffect } from 'react';

export default function BackToTopButton({
  className = '',
  iconSrc = '/png/LOGO_C.png',
  ariaLabel = 'ページトップへ戻る',
  showAfterScrollY = 100, // スクロール量の閾値（ピクセル単位）
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // スクロール位置が閾値を超えたら表示
      setIsVisible(window.scrollY > showAfterScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showAfterScrollY]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault();
        scrollToTop();
      }}
      className={`
        fixed bottom-6 right-6 text-white focus:outline-none
        transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}
        ${className}
      `}
      aria-label={ariaLabel}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }} // 非表示時はクリック無効
    >
      <img src={iconSrc} alt="Icon" className="w-12" />
    </a>
  );
}
