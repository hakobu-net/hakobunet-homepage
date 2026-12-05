'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { PostSummary } from '@/lib/posts';
import s from './news.module.css';
import Wbr from '@/components/site/Wbr';

// category は表示名に変換済みで渡される
type Item = Pick<PostSummary, 'post_id' | 'title' | 'date' | 'category' | 'redirectUrl'> & {
  titleParts: string[];
};

const PER_PAGE = 10;
const TAG_BG = ['#F2C14E', '#7CC8EA', '#A3D9F0'];

const fmt = (d: string) => {
  const [y, m, day] = d.split('-').map(Number);
  return `${y}/${m}/${day}`;
};

export default function NewsList({ posts }: { posts: Item[] }) {
  const [cat, setCat] = useState('');
  const [page, setPage] = useState(1);

  const cats = [...new Set(posts.map((p) => p.category))];
  const shown = cat ? posts.filter((p) => p.category === cat) : posts;
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const slice = shown.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const pick = (c: string) => {
    setCat(c);
    setPage(1);
  };

  return (
    <>
      <div className={`${s.cats} dot`} role="group" aria-label="カテゴリで絞り込む">
        {['', ...cats].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => pick(c)}>
            {c || 'すべて'}
          </button>
        ))}
      </div>
      <ul className={s.nl}>
        {slice.map((p) => {
          const external = !!p.redirectUrl;
          const content = (
            <>
              <span className={`${s.d} dot`}>
                {p === posts[0] && <span style={{ color: 'var(--red)' }}>NEW! </span>}
                {fmt(p.date)}
              </span>
              <span>
                <span
                  className="tag"
                  style={{ background: TAG_BG[cats.indexOf(p.category) % TAG_BG.length] }}
                >
                  {p.category}
                </span>
              </span>
              <span className={s.t}>
                <Wbr parts={p.titleParts} />
              </span>
              <span className={`${s.ar} dot`} aria-hidden="true">
                ▶
              </span>
            </>
          );
          return (
            <li key={p.post_id}>
              {external ? (
                <a href={p.redirectUrl} target="_blank" rel="noopener noreferrer" className="box">
                  {content}
                </a>
              ) : (
                <Link href={`/news/${p.post_id}`} className="box">
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      {pages > 1 && (
        <nav className={`${s.pg} dot`} aria-label="ページ送り">
          <button
            type="button"
            aria-label="前のページ"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            ◀
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === page ? 'page' : undefined}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            aria-label="次のページ"
            disabled={page === pages}
            onClick={() => setPage(page + 1)}
          >
            ▶
          </button>
        </nav>
      )}
    </>
  );
}
