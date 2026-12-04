import 'server-only';
import { cache } from 'react';
import { DynamoDBClient, GetItemCommand, ScanCommand } from '@aws-sdk/client-dynamodb';
import type { AttributeValue } from '@aws-sdk/client-dynamodb';

// 認証情報は AWS SDK が AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY から自動取得する
export const dynamoDBClient = new DynamoDBClient({ region: process.env.REGION });

type Item = Record<string, AttributeValue>;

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

const toSummary = (item: Item): PostSummary => ({
  post_id: item.post_id.N,
  title: item.title?.S ?? '',
  description: item.description?.S ?? '',
  imageUrl: item.imageUrl?.S ?? '',
  date: item.date?.S ?? '',
  category: item.category?.S ?? '',
  createdAt: item.createdAt?.S,
  youtubeId: item.youtubeId?.S ?? '',
  redirectUrl: item.redirectUrl?.S || null,
  tags: item.tags?.SS ?? [],
  keywords: item.keywords?.SS ?? [],
});

// 日付の新しい順。失敗時は例外を投げる（呼び出し側でフォールバックを決める）
// ponytail: 全件 Scan。投稿が数千件規模になったら GSI + Query に切り替える
export async function listPosts(): Promise<PostSummary[]> {
  const items: Item[] = [];
  let ExclusiveStartKey: Item | undefined;
  do {
    const res = await dynamoDBClient.send(
      new ScanCommand({ TableName: process.env.DYNAMODB_TABLE_NAME, ExclusiveStartKey })
    );
    items.push(...(res.Items ?? []));
    ExclusiveStartKey = res.LastEvaluatedKey;
  } while (ExclusiveStartKey);
  return items
    .map(toSummary)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// ISR ページ用。ビルド時の失敗は空配列で続行（ビルドを止めない）、
// 再生成時の失敗は例外を投げて Next.js に前回の正常なキャッシュを配信させる
export async function listPostsForISR(): Promise<PostSummary[]> {
  try {
    return await listPosts();
  } catch (error) {
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    console.error('listPosts failed during build, rendering without posts:', error);
    return [];
  }
}

export type PostDetail = Omit<PostSummary, 'post_id' | 'redirectUrl' | 'createdAt'> & {
  id: string;
  redirectUrl: string;
};

// 見つからなければ null。generateMetadata と page の二重取得を cache で 1 回にまとめる
export const getPost = cache(async (id: string): Promise<PostDetail | null> => {
  if (!/^\d+$/.test(id)) return null;
  const res = await dynamoDBClient.send(
    new GetItemCommand({ TableName: process.env.DYNAMODB_TABLE_NAME, Key: { post_id: { N: id } } })
  );
  if (!res.Item) return null;
  const { post_id, redirectUrl, createdAt: _createdAt, ...rest } = toSummary(res.Item);
  return { ...rest, id: post_id, redirectUrl: redirectUrl ?? '' };
});
