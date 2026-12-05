'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import styles from './home.module.css';

// reduced-motion も縦積み扱い（home.module.css の縦モード @media と同じ条件）
const VERTICAL =
  '(max-width:767px) and (orientation:portrait),(max-height:640px),(prefers-reduced-motion: reduce)';
const clamp = (v: number) => Math.max(0, Math.min(1, v));

// スクロール量に応じて航海（パネル・背景・方舟）を動かす。高頻度イベントなので state を使わず DOM を直接更新する
export default function VoyageController({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const voy = rootRef.current;
    if (!voy) return;
    const q = <T extends HTMLElement>(k: string) => voy.querySelector<T>(`[data-v="${k}"]`)!;
    const track = q('track');
    const clouds = q('clouds');
    const wv = q('wv');
    const wv2 = q('wv2');
    const skyg = q('skyg');
    const seag = q('seag');
    const mtn = q('mtn');
    const ship = q('ship');
    const stg = q('stg');
    const stgName = q('stgName');
    // セリフ欄はサーバー側の再描画で差し替わることがあるので、使うたびに取り直す
    const say = () => q('say');
    const panels = Array.from(voy.querySelectorAll<HTMLElement>('[data-name]'));
    const n = panels.length;
    const mq = window.matchMedia(VERTICAL);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    let stopT: ReturnType<typeof setTimeout> | undefined;
    let last = -1;
    let lastP = -1;
    let raf = 0;

    const progress = () => {
      const r = voy.getBoundingClientRect();
      const vh = window.innerHeight;
      return clamp(-r.top / Math.max(1, r.height - (mq.matches ? vh * 0.6 : vh)));
    };
    const currentIndex = (p: number) => {
      if (!mq.matches) return Math.round(p * (n - 1));
      let idx = 0;
      panels.forEach((pn, i) => {
        if (pn.getBoundingClientRect().top < window.innerHeight * 0.45) idx = i;
      });
      return idx;
    };
    // サービスのアイテム：ゲットすると GET!（aria-pressed）＋ロボがジャンプしてセリフ。
    // ボタンが再描画で差し替わっても効くよう、毎回 voy から取り直す
    const items = () => Array.from(voy.querySelectorAll<HTMLButtonElement>('[data-svc]'));
    let hopT: ReturnType<typeof setTimeout> | undefined;
    const svcIdx = panels.findIndex((pn) => pn.querySelector('[data-svc]'));
    const get = (btn: HTMLButtonElement, loud = true) => {
      btn.setAttribute('aria-pressed', 'true');
      if (!loud) return;
      const s = say();
      s.textContent = `はこぶロボ「${btn.dataset.svc} を ゲット！」`;
      s.hidden = false;
      voy.dataset.hop = '';
      clearTimeout(hopT);
      hopT = setTimeout(() => delete voy.dataset.hop, 350);
    };
    // タップでゲット
    const onItem = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-svc]');
      if (btn) get(btn);
    };
    // スクロールで自動ゲット：アイテムが画面の所定位置まで来たら左から順にゲット、戻ると未ゲットに戻す
    const autoGet = (vertical: boolean) => {
      for (const btn of items()) {
        const r = btn.getBoundingClientRect();
        const reached = vertical
          ? r.top < window.innerHeight * 0.6
          : r.left + r.width / 2 < window.innerWidth * 0.6;
        const got = btn.getAttribute('aria-pressed') === 'true';
        if (reached && !got) get(btn, last === svcIdx);
        else if (!reached && got) btn.setAttribute('aria-pressed', 'false');
      }
    };
    const render = () => {
      const p = progress();
      const vertical = mq.matches;
      const still = reduce.matches;
      // reduced-motion では背景・方舟を初期位置（p=0）に固定し、スクロール連動で動かさない
      const v = still ? 0 : p;
      track.style.transform = vertical ? '' : `translate3d(${-p * 80}%,0,0)`;
      clouds.style.transform = `translate3d(${-v * 30}%,0,0)`;
      wv.style.transform = `translate3d(${-v * 1800}px,0,0)`;
      wv2.style.transform = `translate3d(${-v * 2600}px,0,0)`;
      const g = clamp((v - 0.15) / 0.35);
      skyg.style.opacity = String(g);
      seag.style.opacity = String(g);
      mtn.style.transform = `translate3d(${-v * 12}%,${(1 - clamp((v - 0.45) / 0.3)) * 100}%,0)`;
      if (vertical) {
        // 船は航海の終わりで右へ抜けていく。航海の下端が画面下に来た時点（次のセクションが海に重なり始める）で
        // ちょうど画面外に出るようにする（重なると船が沈没していくように見えるため）
        const r = voy.getBoundingClientRect();
        const e = still ? 0 : clamp(-r.top / Math.max(1, r.height - window.innerHeight));
        ship.style.setProperty('--shipX', `${8 + e * (window.innerWidth - 8)}px`);
      }
      const idx = currentIndex(p);
      if (idx !== last) {
        last = idx;
        stg.textContent = String(idx + 1);
        stgName.textContent = panels[idx].dataset.name ?? '';
        say().hidden = true; // ロボのセリフはサービスのステージでだけ出す
      }
      autoGet(vertical);
      if (p !== lastP && !still) {
        voy.dataset.walking = '';
        clearTimeout(stopT);
        stopT = setTimeout(() => delete voy.dataset.walking, 250);
      }
      lastP = p;
    };
    const goTo = (i: number) => {
      const idx = Math.max(0, Math.min(n - 1, i));
      const top = mq.matches
        ? window.scrollY + panels[idx].getBoundingClientRect().top - 56
        : voy.offsetTop + (idx / (n - 1)) * (voy.offsetHeight - window.innerHeight);
      window.scrollTo({ top, behavior: reduce.matches ? 'auto' : 'smooth' });
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        render();
      });
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (mq.matches || t?.closest('input,textarea,select,[contenteditable],[role="slider"]'))
        return;
      const r = voy.getBoundingClientRect();
      if (r.top > 0 || r.bottom < window.innerHeight) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(last + 1);
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(last - 1);
      }
    };
    const onStart = (e: Event) => {
      e.preventDefault();
      goTo(1);
    };
    // 画面外のパネルにフォーカスが移ったらそのパネルまで進める（stage の横ずれも戻す）
    const stage = voy.firstElementChild as HTMLElement;
    const onFocusIn = (e: FocusEvent) => {
      stage.scrollLeft = 0;
      if (mq.matches) return;
      const i = panels.findIndex((pn) => pn.contains(e.target as Node));
      if (i >= 0 && i !== last) goTo(i);
    };
    const onStageScroll = () => {
      if (stage.scrollLeft) stage.scrollLeft = 0;
    };
    voy.addEventListener('focusin', onFocusIn);
    stage.addEventListener('scroll', onStageScroll);
    voy.addEventListener('click', onItem);

    const onPrev = () => goTo(last - 1);
    const onNext = () => goTo(last + 1);

    const prev = q('prev');
    const next = q('next');
    const start = q('start');
    prev.addEventListener('click', onPrev);
    next.addEventListener('click', onNext);
    start.addEventListener('click', onStart);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    mq.addEventListener('change', onScroll);
    reduce.addEventListener('change', onScroll);
    // 縦モードの固定レイヤー（海・方舟・山・空）は航海セクションが画面外なら隠す
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) delete voy.dataset.away;
      else voy.dataset.away = '';
    });
    io.observe(voy);
    render();

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(stopT);
      clearTimeout(hopT);
      voy.removeEventListener('click', onItem);
      voy.removeEventListener('focusin', onFocusIn);
      stage.removeEventListener('scroll', onStageScroll);
      prev.removeEventListener('click', onPrev);
      next.removeEventListener('click', onNext);
      start.removeEventListener('click', onStart);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mq.removeEventListener('change', onScroll);
      reduce.removeEventListener('change', onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <section ref={rootRef} className={styles.voy} aria-label="はこぶロボの航海">
      {children}
    </section>
  );
}
