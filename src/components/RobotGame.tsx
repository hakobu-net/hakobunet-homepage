'use client';
import { useEffect, useRef, useState } from 'react';

// おまけステージ: 30 秒でハートを集めるミニゲーム。
// 位置は毎フレーム変わるので state に入れず、ref で DOM を直接動かす（AGENTS.md）。
// 遊んでいる間だけキーを受け付ける（ページのスクロール操作を横取りしない）。

// スプライトシート: 5列 × 2行
const COLS = 5;
const ROWS = 2;
const FRAME_W = 280;
const FRAME_H = 350;
const SCALE = 0.35;
const ROBOT_W = FRAME_W * SCALE;
const ROBOT_H = FRAME_H * SCALE;
const FOOT_OFFSET = ROBOT_H * 0.15; // スプライト下部の透明余白
const HIT_INSET = 24; // スプライト左右の透明余白（当たり判定を絞る）

const SPEED = 4;
const JUMP_POWER = 14;
const GRAVITY = 0.6;
const FPS = 10;

const DURATION = 30; // 秒
const HEART = 28; // px
const HEART_COUNT = 3;
const HEART_HEIGHTS = [8, 60, 120]; // 地面からの高さ。ジャンプの最高点は約 160px

const KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', ' '];

type Phase = 'ready' | 'playing' | 'done';
type Heart = { x: number; y: number };

const HeartIcon = () => (
  <svg
    width={HEART}
    height={HEART * 0.9}
    viewBox="0 0 10 9"
    aria-hidden="true"
    style={{ imageRendering: 'pixelated', display: 'block' }}
  >
    <path d="M1 0h3v1h2V0h3v1h1v4H9v1H8v1H7v1H6v1H4V8H3V7H2V6H1V5H0V1h1z" fill="#D9483B" />
  </svg>
);

export default function RobotGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const robotRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const heartRefs = useRef<(HTMLDivElement | null)[]>([]);
  const keys = useRef(new Set<string>());
  const [phase, setPhase] = useState<Phase>('ready');
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(DURATION);

  useEffect(() => {
    if (phase !== 'playing') return;
    const area = areaRef.current!;
    const pressed = keys.current;
    const W = () => area.clientWidth;
    let x = W() / 2 - ROBOT_W / 2;
    let y = 0;
    let vy = 0;
    let facing = 1;
    let frame = 0;
    let lastFrame = 0;
    let got = 0;
    const end = performance.now() + DURATION * 1000;

    const spawn = (h: Heart, el: HTMLDivElement | null) => {
      h.x = Math.random() * (W() - HEART);
      h.y = HEART_HEIGHTS[Math.floor(Math.random() * HEART_HEIGHTS.length)];
      if (el) el.style.transform = `translate(${h.x}px, ${-h.y}px)`;
    };
    const hearts: Heart[] = Array.from({ length: HEART_COUNT }, () => ({ x: 0, y: 0 }));
    hearts.forEach((h, i) => spawn(h, heartRefs.current[i]));

    const onDown = (e: KeyboardEvent) => {
      if (!KEYS.includes(e.key)) return;
      e.preventDefault();
      keys.current.add(e.key);
    };
    const onUp = (e: KeyboardEvent) => keys.current.delete(e.key);
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);

    let raf = 0;
    const loop = (t: number) => {
      const k = keys.current;
      const moving = k.has('ArrowLeft') !== k.has('ArrowRight');
      if (k.has('ArrowRight') && !k.has('ArrowLeft')) facing = 1;
      if (k.has('ArrowLeft') && !k.has('ArrowRight')) facing = -1;
      if (moving) x = Math.min(Math.max(x + facing * SPEED, 0), W() - ROBOT_W);
      if ((k.has('ArrowUp') || k.has(' ')) && y === 0) vy = JUMP_POWER;
      vy -= GRAVITY;
      y = Math.max(0, y + vy);
      if (y === 0) vy = 0;

      if (moving && t - lastFrame > 1000 / FPS) {
        frame = (frame + 1) % COLS;
        lastFrame = t;
      } else if (!moving) frame = 0;

      robotRef.current!.style.transform = `translate(${x}px, ${-(y - FOOT_OFFSET)}px)`;
      const s = spriteRef.current!.style;
      s.backgroundPosition = `${-frame * FRAME_W * SCALE}px 0px`;
      s.transform = facing === 1 ? 'none' : 'scaleX(-1)';

      // 当たり判定（ロボの胴体の箱とハートの箱）
      const rl = x + HIT_INSET;
      const rr = x + ROBOT_W - HIT_INSET;
      const rTop = y + ROBOT_H * 0.7;
      hearts.forEach((h, i) => {
        if (h.x + HEART > rl && h.x < rr && h.y + HEART > y && h.y < rTop) {
          got += 1;
          setScore(got);
          spawn(h, heartRefs.current[i]);
        }
      });

      const remain = Math.max(0, Math.ceil((end - t) / 1000));
      setLeft(remain); // 値が変わったときだけ再描画される
      if (remain === 0) {
        setPhase('done');
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      pressed.clear();
    };
  }, [phase]);

  const start = () => {
    setScore(0);
    setLeft(DURATION);
    setPhase('playing');
  };

  // タッチ端末用ボタン（押している間だけキーを押した扱い）
  const pad = (key: string, label: string, aria: string) => (
    <button
      type="button"
      className="pbtn"
      aria-label={aria}
      onPointerDown={(e) => {
        e.preventDefault();
        keys.current.add(key);
      }}
      onPointerUp={() => keys.current.delete(key)}
      onPointerLeave={() => keys.current.delete(key)}
      onPointerCancel={() => keys.current.delete(key)}
      style={{ padding: '0 14px', minWidth: 48 }}
    >
      {label}
    </button>
  );

  return (
    <div ref={areaRef} className="absolute inset-0 select-none" style={{ touchAction: 'none' }}>
      <div
        className="dot absolute left-3 top-2 right-3 flex justify-between z-10"
        style={{ fontSize: 16 }}
      >
        <span className="flex items-center gap-2">
          <HeartIcon /> 想い × {score}
        </span>
        {phase === 'playing' && <span aria-live="off">のこり {left} びょう</span>}
      </div>

      {phase === 'playing' &&
        Array.from({ length: HEART_COUNT }, (_, i) => (
          <div
            key={i}
            ref={(el) => {
              heartRefs.current[i] = el;
            }}
            className="absolute left-0 bottom-0"
            style={{ willChange: 'transform' }}
            aria-hidden="true"
          >
            <HeartIcon />
          </div>
        ))}

      <div
        ref={robotRef}
        className="absolute left-0 bottom-0"
        style={{
          width: ROBOT_W,
          height: ROBOT_H,
          transform: `translate(24px, ${FOOT_OFFSET}px)`,
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        <div
          ref={spriteRef}
          className="w-full h-full"
          style={{
            backgroundImage: 'url(/png/robot.webp)',
            backgroundSize: `${FRAME_W * COLS * SCALE}px ${FRAME_H * ROWS * SCALE}px`,
            backgroundPosition: '0 0',
            backgroundRepeat: 'no-repeat',
            imageRendering: 'pixelated',
          }}
        />
      </div>

      {phase !== 'playing' && (
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="box text-center" style={{ padding: '16px 24px' }}>
            {phase === 'done' ? (
              <>
                <p className="dot" style={{ margin: '0 0 4px', color: 'var(--sea2)' }}>
                  STAGE CLEAR!
                </p>
                <p className="dot" style={{ margin: '0 0 12px', fontSize: 22 }} role="status">
                  想いを {score} こ あつめた！
                </p>
              </>
            ) : (
              <p style={{ margin: '0 0 12px', fontSize: 14 }}>
                {DURATION}びょうで ハートを あつめよう。
                <br />← → で いどう、↑ か スペースで ジャンプ
              </p>
            )}
            <button type="button" className="pbtn" onClick={start}>
              ▶ {phase === 'done' ? 'もういちど' : 'スタート'}
            </button>
          </div>
        </div>
      )}

      {phase === 'playing' && (
        <div className="absolute right-3 bottom-3 z-10 gap-2 [@media(pointer:fine)]:hidden flex">
          {pad('ArrowLeft', '←', '左へ')}
          {pad('ArrowUp', '↑', 'ジャンプ')}
          {pad('ArrowRight', '→', '右へ')}
        </div>
      )}
    </div>
  );
}
