import 'server-only';
import postsData from '@/data/posts.json';

// お知らせは src/data/posts.json の静的データ。更新は JSON と public/images/posts を編集してデプロイする

export type PostSummary = {
  post_id: string; // URL のスラッグ（/news/{post_id}）
  legacy_id?: string; // 旧URLの数字ID（next.config.js でリダイレクト）
  title: string;
  description: string;
  imageUrl: string;
  date: string;
  category: string;
  createdAt?: string;
  youtubeId: string;
  redirectUrl: string | null;
  tags: string[];
  keywords: string[];
};

// posts.json は日付の新しい順に並べて保存してある
const posts = postsData as PostSummary[];

export async function listPosts(): Promise<PostSummary[]> {
  return posts;
}

export type PostDetail = Omit<
  PostSummary,
  'post_id' | 'legacy_id' | 'redirectUrl' | 'createdAt'
> & {
  id: string;
  redirectUrl: string;
};

export async function getPost(id: string): Promise<PostDetail | null> {
  const post = posts.find((p) => p.post_id === id);
  if (!post) return null;
  const { post_id, redirectUrl, createdAt: _createdAt, legacy_id: _legacy, ...rest } = post;
  return { ...rest, id: post_id, redirectUrl: redirectUrl ?? '' };
}

// Markdown 本文から記号を除いたプレーンテキスト（meta description・構造化データ用）
export const plainText = (md: string) =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // 画像
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // リンクは文字だけ残す
    .replace(/^\s*(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '') // 見出し・引用・箇条書きの記号
    .replace(/^\s*-{3,}\s*$/gm, '') // 区切り線
    .replace(/[*_`~]/g, '') // 強調
    .replace(/\s+/g, ' ')
    .trim();

// カテゴリの表示名
export const CATEGORY_LABEL: Record<string, string> = {
  News: 'お知らせ',
  Event: 'イベント',
  Other: 'その他',
};
