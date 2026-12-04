'use client';
import React from 'react';

type YouTubeEmbedProps = {
  videoId: string;
  title?: string;
  className?: string;
};

const YouTubeEmbed: React.FC<YouTubeEmbedProps> = ({
  videoId,
  title = 'YouTube video',
  className = '',
}) => {
  return (
    <div
      className={`relative w-full aspect-video rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl ${className}`}
    >
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
        loading="lazy"
      />
    </div>
  );
};

export default YouTubeEmbed;
