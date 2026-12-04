'use client';
import Link from 'next/link';
import React, { useState, useEffect, useCallback } from 'react';

interface NavigationMenuProps {
  onClose?: () => void; // ← optional に変更
  isOpen?: boolean;
}

export default function NavigationMenu({ onClose, isOpen = false }: NavigationMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(isOpen);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(!isMenuOpen);
  }, [isMenuOpen]);

  const handleClose = useCallback(() => {
    setIsMenuOpen(false);
    onClose?.();
  }, [onClose]);

  const handleLinkClick = useCallback(() => {
    handleClose();
  }, [handleClose]);

  return (
    <React.Fragment>
      <header
        className={`
        fixed w-full  z-50 transition-all duration-300 bg-white/90
        ${scrolled ? 'backdrop-blur-md shadow-sm' : 'bg-transparent'}
        ${isMenuOpen ? 'h-full' : ''}
    `}
      >
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="text-2xl text-primary font-light tracking-wider">
              <img src="/png/LOGO_LOGOTYPE_TAG_C.png" alt="Logo" className="h-12" />
            </Link>

            <nav className="hidden lg:flex space-x-8 xl:space-x-12">
              <Link
                href="/"
                className="text-gray-700 hover:text-primary transition-colors text-sm tracking-wide"
              >
                トップページ
              </Link>
              <a
                href="/newsevent"
                className="text-gray-700 hover:text-primary transition-colors text-sm tracking-wide"
              >
                ニュース / イベント
              </a>
              <a
                href="/services"
                className="text-gray-700 hover:text-primary transition-colors text-sm tracking-wide"
              >
                サービス
              </a>
              <a
                href="/about"
                className="text-gray-700 hover:text-primary transition-colors text-sm tracking-wide"
              >
                会社紹介
              </a>
              <a
                href="/contact"
                className="text-gray-700 hover:text-primary transition-colors text-sm tracking-wide"
              >
                お問い合わせ
              </a>
              <a
                href="https://www.instagram.com/hakobunet"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-primary transition-colors text-sm tracking-wide"
              >
                <img src="/svg/instagram.svg" alt="Instagram" className="w-7 h-7" />
              </a>
              <a
                href="https://www.youtube.com/@hakobunet"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-primary transition-colors text-sm tracking-wide"
              >
                <img src="/svg/youtube.svg" alt="YouTube" className="w-7 h-7" />
              </a>
            </nav>

            <button
              className="flex lg:hidden items-center justify-center w-10 h-10 transition-colors relative"
              onClick={toggleMenu}
              aria-label="メニューを開く"
            >
              <div className="w-6 h-4 relative flex flex-col justify-between">
                <span
                  className={`block w-full h-0.5 bg-gray-700 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
                ></span>
                <span
                  className={`block w-full h-0.5 bg-gray-700 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}
                ></span>
                <span
                  className={`block w-full h-0.5 bg-gray-700 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
                ></span>
              </div>
            </button>
          </div>
        </div>

        <div
          className={`
          fixed inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-300
          ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
        `}
          onClick={handleClose}
        />
      </header>

      <div
        className={`
        fixed w-full  z-50 transition-all duration-300 bg-white/90`}
      >
        <div
          className={`
          fixed top-0 right-0 h-full w-80 bg-white
          transform transition-transform duration-300 ease-in-out
          ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}
          lg:hidden
        `}
        >
          <div className="p-8">
            <div className="flex justify-between items-center mb-12">
              <Link
                href="/"
                className="text-2xl text-primary font-light tracking-wider"
                onClick={handleLinkClick}
              >
                <img src="/png/LOGO_LOGOTYPE_TAG_C.png" alt="Logo" className="h-12" />
              </Link>
              <button
                className="text-gray-700 hover:text-primary transition-colors"
                onClick={handleClose}
                aria-label="メニューを閉じる"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>

            <nav className="space-y-6">
              <Link
                href="/"
                className="block text-gray-700 hover:text-primary transition-colors text-lg tracking-wide"
                onClick={handleLinkClick}
              >
                トップページ
              </Link>
              <a
                href="/newsevent"
                className="block text-gray-700 hover:text-primary transition-colors text-lg tracking-wide"
                onClick={handleLinkClick}
              >
                ニュース / イベント
              </a>
              <a
                href="/services"
                className="block text-gray-700 hover:text-primary transition-colors text-lg tracking-wide"
                onClick={handleLinkClick}
              >
                サービス
              </a>
              <a
                href="/about"
                className="block text-gray-700 hover:text-primary transition-colors text-lg tracking-wide"
                onClick={handleLinkClick}
              >
                会社紹介
              </a>
              <a
                href="/contact"
                className="block text-gray-700 hover:text-primary transition-colors text-lg tracking-wide"
                onClick={handleLinkClick}
              >
                お問い合わせ
              </a>
              <div className="flex items-center space-x-4 mt-4">
                <a
                  href="https://www.instagram.com/hakobunet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-primary transition-colors text-lg tracking-wide"
                >
                  <img src="/svg/instagram.svg" alt="Instagram" className="w-7 h-7" />
                </a>
                <a
                  href="https://www.youtube.com/@hakobunet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-primary transition-colors text-lg tracking-wide"
                  style={{ marginLeft: '10px' }}
                >
                  <img src="/svg/youtube.svg" alt="YouTube" className="w-7 h-7" />
                </a>
              </div>
            </nav>

            <div className="absolute bottom-8 left-8 right-8">
              <div className="border-t border-gray-200 mt-6 pt-6">
                <div className="text-sm text-gray-500 space-y-2">
                  <p>〒877-0011</p>
                  <p>大分県日田市中城町6番30号</p>
                  <p>
                    <a
                      href="mailto:junichi.koyama@hakobu-net.jp"
                      className="hover:text-primary transition-colors"
                    >
                      Mail: junichi.koyama@hakobu-net.jp
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}
