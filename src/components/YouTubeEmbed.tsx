'use client';
import React, { useState } from 'react';

type YouTubeEmbedProps = {
  videoId: string;
  title?: string;
  className?: string;
};

// クリックされるまではサムネイルだけ表示する（iframe は約 1MB の JS を読み込むため）
const YouTubeEmbed: React.FC<YouTubeEmbedProps> = ({
  videoId,
  title = 'YouTube video',
  className = '',
}) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={`relative w-full aspect-video rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl bg-black ${className}`}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group w-full h-full focus:outline-none focus-visible:ring-4 focus-visible:ring-primary"
          aria-label={`動画を再生: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            // ボタンの aria-label が名前になるので、alt は読み上げから外す
            alt={`${title}のサムネイル`}
            aria-hidden="true"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <svg
              className="w-16 h-12 opacity-90 group-hover:opacity-100 transition-opacity"
              viewBox="0 0 68 48"
              aria-hidden="true"
            >
              <path
                d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z"
                fill="#f00"
              />
              <path d="M45 24 27 14v20z" fill="#fff" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
};

export default YouTubeEmbed;
