import 'server-only';
import postsData from '@/data/posts.json';

// お知らせは src/data/posts.json の静的データ。更新は JSON と public/images/posts を編集してデプロイする

export type PostSummary = {
  post_id: string; // URL のスラッグ（/news/{post_id}）
  legacy_id?: string; // 旧URLの数字ID（next.config.js でリダイレクト）
  title: string;
  seoTitle?: string; // <title> 用の短いタイトル（title が長い記事だけ。検索結果は60字程度で切れる）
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

// カテゴリの表示名
export const CATEGORY_LABEL: Record<string, string> = {
  News: 'お知らせ',
  Event: 'イベント',
  Other: 'その他',
};
