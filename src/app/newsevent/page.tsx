import NewsEventClient from '@/components/NewsEventClient';
import { listPosts } from '@/lib/posts';

// カードには本文の冒頭だけ渡す（全文をクライアントに送らない）
const excerpt = (md: string) =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/[#*>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 150);

export default async function NewsEventPage() {
  const posts = (await listPosts()).map(({ keywords: _k, createdAt: _c, youtubeId: _y, ...p }) => ({
    ...p,
    redirectUrl: p.redirectUrl ?? '',
    description: excerpt(p.description),
  }));
  return <NewsEventClient posts={posts} />;
}
