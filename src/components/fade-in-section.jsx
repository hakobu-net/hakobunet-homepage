'use client';
import React, { useState, useRef, useEffect, memo } from 'react';

const FadeInSection = memo(
  ({
    children,
    animation = 'fade-up',
    duration = 800,
    delay = 0,
    className = '',
    threshold = 0.1,
    easing = 'ease-out',
    role = 'region',
    'aria-label': ariaLabel,
  }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [hasAnimated, setHasAnimated] = useState(false);
    const domRef = useRef(null);

    useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasAnimated) {
              setIsVisible(true);
              setHasAnimated(true);
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold,
          rootMargin: '50px',
        }
      );

      const currentElement = domRef.current;
      if (currentElement) {
        observer.observe(currentElement);
      }

      return () => {
        if (currentElement) {
          observer.unobserve(currentElement);
        }
      };
    }, [threshold, hasAnimated]);

    const getInitialStyles = () => {
      switch (animation) {
        case 'fade-up':
          return {
            opacity: 0,
            transform: 'translateY(30px)',
          };
        case 'fade':
          return {
            opacity: 0,
          };
        case 'slide-right':
          return {
            opacity: 0,
            transform: 'translateX(-30px)',
          };
        default:
          return {
            opacity: 0,
            transform: 'translateY(30px)',
          };
      }
    };

    const getFinalStyles = () => {
      return {
        opacity: 1,
        transform: 'translate(0)',
      };
    };

    return (
      <div
        ref={domRef}
        className={`${className}`}
        role={role}
        aria-label={ariaLabel}
        style={{
          ...getInitialStyles(),
          ...(isVisible ? getFinalStyles() : {}),
          transition: `all ${duration}ms ${easing} ${delay}ms`,
          willChange: 'opacity, transform',
          backfaceVisibility: 'hidden',
          transform: 'translateZ(0)',
          perspective: '1000px',
        }}
      >
        {children}
      </div>
    );
  }
);

FadeInSection.displayName = 'FadeInSection';

export default FadeInSection;

function StoryComponent() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="space-y-32">
        <FadeInSection animation="fade-up" duration={800}>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">フェードアップ</h2>
            <p>下から上にフェードインする基本的なアニメーション</p>
          </div>
        </FadeInSection>

        <FadeInSection animation="fade" duration={1000} delay={200}>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">フェードイン</h2>
            <p>透明から不透明へとフェードインします</p>
          </div>
        </FadeInSection>

        <FadeInSection animation="slide-right" duration={600}>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">スライドイン</h2>
            <p>左から右へスライドしながらフェードイン</p>
          </div>
        </FadeInSection>

        <FadeInSection animation="fade-up" duration={1200} easing="ease-in-out">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">カスタム速度</h2>
            <p>イージングとデュレーションをカスタマイズ</p>
          </div>
        </FadeInSection>

        <FadeInSection animation="fade-up" duration={800} threshold={0.5}>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">カスタムしきい値</h2>
            <p>要素がより見えてからアニメーション開始</p>
          </div>
        </FadeInSection>
      </div>
    </div>
  );
}
