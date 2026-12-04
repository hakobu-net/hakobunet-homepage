import React from 'react';

declare module './fade-in-section' {
  interface FadeInSectionProps {
    children: React.ReactNode;
    animation?: 'fade-up' | 'fade' | 'slide-right';
    duration?: number;
    delay?: number;
    className?: string;
    threshold?: number;
    easing?: string;
    role?: string;
    'aria-label'?: string;
  }

  const FadeInSection: React.FC<FadeInSectionProps>;
  export default FadeInSection;
}
