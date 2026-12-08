'use client';
import React, { useState, useEffect, useRef } from 'react';

type Story = {
  id: string;
  media_url: string;
  timestamp: string;
  is_video: boolean;
};

const InstagramStories = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [storyList, setStoryList] = useState<Story[]>([]);
  const [hasUserStarted, setHasUserStarted] = useState(false);
  // 動画・画像は数MBあるので、セクションが画面に近づくまで読み込まない（一覧の取得と埋め込みの代替表示は従来どおり）
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // モバイル判定
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // ストーリー取得（キャッシュ無効化）
  useEffect(() => {
    const fetchStories = async () => {
      try {
        const res = await fetch('/api/instagram');
        if (!res.ok) throw new Error('取得失敗');
        setStoryList(await res.json());
      } catch (e) {
        console.error(e);
        setStoryList([]);
      }
    };
    fetchStories();
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return setInView(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setInView(true);
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 初回タップ処理（簡略化）
  const handleFirstInteraction = () => {
    if (!hasUserStarted) {
      setHasUserStarted(true);
      if (videoRef.current && storyList[0]?.is_video) {
        videoRef.current.muted = true;
        videoRef.current.loop = true; // ループ再生を有効化
        videoRef.current.play().catch((e) => console.error('再生失敗:', e));
      }
    }
  };

  return (
    <div ref={rootRef} className="w-full h-[60vh] p-4 flex justify-center items-center">
      {storyList.length === 0 ? (
        <div className="flex justify-center items-center w-full h-full">
          <iframe
            src={`https://www.instagram.com/p/DIS-In7xOLX/embed`}
            width="400"
            height="480"
            frameBorder="0"
            scrolling="no"
            loading="lazy"
            title="Instagram"
            className="border-2 border-gray-300 rounded-lg max-w-full"
            style={{ maxHeight: '80%' }}
          ></iframe>
        </div>
      ) : !inView ? null : isMobile ? (
        <div className="relative w-full h-full" style={{ maxWidth: 'calc(100vh * 9/16)' }}>
          {/* 最新のストーリーのみ表示（currentIndex=0固定） */}
          {storyList.slice(0, 1).map((story) => (
            <div
              key={story.id}
              className="relative w-full h-full"
              style={{ aspectRatio: '9/16' }}
              onClick={handleFirstInteraction}
            >
              {story.is_video ? (
                <>
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    loop // ループ再生を有効化
                    preload="metadata"
                    className="w-full h-full object-contain"
                  >
                    <source src={story.media_url} type="video/mp4" />
                  </video>
                  {!hasUserStarted && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <button
                        type="button"
                        aria-label="Instagramのストーリーを再生"
                        className="p-5 bg-white rounded-full animate-pulse shadow-lg"
                      >
                        <svg
                          className="w-16 h-16 text-blue-600"
                          aria-hidden="true"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          style={{ transform: 'translateX(2px)' }}
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </button>
                      <p className="absolute bottom-8 text-white text-lg font-medium">
                        タップして再生
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <img
                  src={story.media_url}
                  alt="Instagram Story"
                  className="w-full h-full object-contain"
                />
              )}
            </div>
          ))}
        </div>
      ) : (
        // PC表示（既存のまま）
        <div className="flex w-full h-full gap-4 justify-center">
          {storyList.slice(0, 5).map((story) => (
            <div
              key={story.id}
              className="w-1/5 h-full border-2 border-gray-300 rounded-lg overflow-hidden cursor-pointer hover:scale-125 transition-transform duration-300 hover:z-20"
              onClick={() => window.open('https://www.instagram.com/hakobunet/', '_blank')}
            >
              {story.is_video ? (
                <video playsInline autoPlay muted loop className="w-full h-full object-cover">
                  <source src={story.media_url} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={story.media_url}
                  alt="Instagram Story"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InstagramStories;
