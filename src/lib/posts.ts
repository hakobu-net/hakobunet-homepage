import 'server-only';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import postsData from '@/data/posts.json';

// 書き込み API（管理画面・ローカル専用）用。サイトの表示は src/data/posts.json を参照する
// 認証情報は AWS SDK が AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY から自動取得する
export const dynamoDBClient = new DynamoDBClient({ region: process.env.REGION });

export type PostSummary = {
  post_id: string;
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

// 呼び出し側の互換用（静的データなので失敗しない）
export const listPostsForISR = listPosts;

export type PostDetail = Omit<PostSummary, 'post_id' | 'redirectUrl' | 'createdAt'> & {
  id: string;
  redirectUrl: string;
};

export async function getPost(id: string): Promise<PostDetail | null> {
  const post = posts.find((p) => p.post_id === id);
  if (!post) return null;
  const { post_id, redirectUrl, createdAt: _createdAt, ...rest } = post;
  return { ...rest, id: post_id, redirectUrl: redirectUrl ?? '' };
}
