import type { PostSummary } from '@/lib/posts';

// redirectUrl があればそれ、なければ /news/{id}
export const postHref = (p: PostSummary) => p.redirectUrl || `/news/${p.post_id}`;
export const isExternal = (href: string) => /^https?:\/\//.test(href);
// 2026-05-15 → 2026/5/15
export const ymd = (d: string) => d.split('-').map(Number).join('/');
