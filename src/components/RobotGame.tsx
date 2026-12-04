'use client';
import React, { useEffect, useRef, useState, useCallback } from 'react';

// スプライトシート: 5列 × 2行
const COLS = 5;
const ROWS = 2;
const FRAME_W = 280;
const FRAME_H = 350;

const SCALE = 0.35;

const SPEED = 3;
const JUMP_POWER = 14;
const GRAVITY = 0.6;
const FPS = 10;
// スプライットフレーム下部の透明余白（ずれる場合は調整）
const FOOT_OFFSET_RATIO = 0.15; // DISPLAY_H に対する割合
// ↑矢印の横オフセット（フレーム内のロボット視覚的中心に合わせる）
const ARROW_UP_OFFSET_X = -11; // px（右にずらす場合は正、左は負）

export default function RobotGame() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [posX, setPosX] = useState(80);
  const [posY, setPosY] = useState(0);
  const [frame, setFrame] = useState(0);
  const [facingRight, setFacingRight] = useState(true);

  const keysRef = useRef<Set<string>>(new Set());
  const velYRef = useRef(0);
  const posXRef = useRef(0);

  useEffect(() => {
    if (window.innerWidth >= 1024) {
      posXRef.current = window.innerWidth * 0.1;
    }
  }, []);
  const posYRef = useRef(0);
  const frameRef = useRef(0);
  const lastFrameTimeRef = useRef(0);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', ' '].includes(e.key)) {
        e.preventDefault();
      }
      keysRef.current.add(e.key);
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    const loop = (time: number) => {
      const displayW = FRAME_W * SCALE;
      const keys = keysRef.current;
      const maxX = (containerRef.current?.offsetWidth ?? 800) - displayW;

      let moving = false;

      if (keys.has('ArrowRight')) {
        posXRef.current = Math.min(posXRef.current + SPEED, maxX);
        setFacingRight(true);
        moving = true;
      }
      if (keys.has('ArrowLeft')) {
        posXRef.current = Math.max(posXRef.current - SPEED, 0);
        setFacingRight(false);
        moving = true;
      }
      if ((keys.has('ArrowUp') || keys.has(' ')) && posYRef.current === 0) {
        velYRef.current = JUMP_POWER;
      }

      velYRef.current -= GRAVITY;
      posYRef.current = Math.max(0, posYRef.current + velYRef.current);
      if (posYRef.current <= 0) {
        velYRef.current = 0;
      }

      if (moving) {
        if (time - lastFrameTimeRef.current > 1000 / FPS) {
          frameRef.current = (frameRef.current + 1) % COLS;
          lastFrameTimeRef.current = time;
        }
      } else {
        frameRef.current = 0;
      }

      setPosX(posXRef.current);
      setPosY(posYRef.current);
      setFrame(frameRef.current);

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const touchLeft = useCallback(() => {
    keysRef.current.add('ArrowLeft');
  }, []);
  const touchRight = useCallback(() => {
    keysRef.current.add('ArrowRight');
  }, []);
  const touchJump = useCallback(() => {
    keysRef.current.add('ArrowUp');
  }, []);
  const touchEnd = useCallback((key: string) => {
    keysRef.current.delete(key);
  }, []);

  const displayW = FRAME_W * SCALE;
  const displayH = FRAME_H * SCALE;
  const footOffset = displayH * FOOT_OFFSET_RATIO;
  const bgX = -(frame * FRAME_W);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none select-none z-0">
      {/* ロボット本体 + PCの操作矢印 */}
      <div
        className="absolute"
        style={{
          left: posX,
          bottom: posY - footOffset,
          width: displayW,
          height: displayH,
        }}
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'url(/png/robot.png)',
            backgroundSize: `${FRAME_W * COLS * SCALE}px ${FRAME_H * ROWS * SCALE}px`,
            backgroundPosition: `${bgX * SCALE}px 0px`,
            backgroundRepeat: 'no-repeat',
            transform: facingRight ? 'none' : 'scaleX(-1)',
            imageRendering: 'pixelated',
            filter: 'brightness(1.2)',
          }}
        />
        {/* PC用: ロボット周囲の操作ボタン風矢印 */}
        <div className="absolute inset-0 hidden lg:block pointer-events-none">
          {/* ↑ 上中央 */}
          <div
            className="absolute animate-bounce"
            style={{
              left: `calc(50% + ${ARROW_UP_OFFSET_X}px)`,
              top: '-1rem',
              transform: `translateX(-50%)`,
            }}
          >
            <div className="bg-white/30 border border-white/50 rounded text-white text-xs w-6 h-6 flex items-center justify-center shadow">
              ↑
            </div>
          </div>
          {/* ← 左中央 */}
          <div
            className="absolute top-1/2 -translate-y-1/2 animate-bounce"
            style={{ right: '100%' }}
          >
            <div className="bg-white/30 border border-white/50 rounded text-white text-xs w-6 h-6 flex items-center justify-center shadow">
              ←
            </div>
          </div>
          {/* → 右中央 */}
          <div
            className="absolute top-1/2 -translate-y-1/2 animate-bounce"
            style={{ left: '100%' }}
          >
            <div className="bg-white/30 border border-white/50 rounded text-white text-xs w-6 h-6 flex items-center justify-center shadow">
              →
            </div>
          </div>
        </div>
      </div>

      {/* タッチ操作ボタン（スマホ用） */}
      <div className="absolute bottom-3 right-4 flex gap-2 pointer-events-auto lg:hidden">
        <button
          className="bg-white/30 text-white rounded-lg px-4 py-2 text-lg active:bg-white/50"
          onTouchStart={touchLeft}
          onTouchEnd={() => touchEnd('ArrowLeft')}
        >
          ←
        </button>
        <button
          className="bg-white/30 text-white rounded-lg px-4 py-2 text-lg active:bg-white/50"
          onTouchStart={touchJump}
          onTouchEnd={() => touchEnd('ArrowUp')}
        >
          ↑
        </button>
        <button
          className="bg-white/30 text-white rounded-lg px-4 py-2 text-lg active:bg-white/50"
          onTouchStart={touchRight}
          onTouchEnd={() => touchEnd('ArrowRight')}
        >
          →
        </button>
      </div>
    </div>
  );
}
