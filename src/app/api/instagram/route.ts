import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic'; // はい、これはNext.jsのルートハンドラでバックエンドキャッシュを無効化する正しい設定です。

export async function GET() {
  const INSTAGRAM_USER_ID = process.env.INSTAGRAM_ID; // InstagramユーザーID
  const FIELDS = 'id,media_type,media_url,thumbnail_url,timestamp'; // 取得するフィールド
  const ACCESS_TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN; // 環境変数からトークンを取得

  if (!ACCESS_TOKEN) {
    return NextResponse.json(
      { error: 'Instagramアクセストークンが設定されていません' },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      `https://graph.facebook.com/v19.0/${INSTAGRAM_USER_ID}/stories?fields=${FIELDS}&access_token=${ACCESS_TOKEN}`,
      {
        cache: 'no-store', // キャッシュを無効化
      }
    );

    if (!response.ok) {
      throw new Error('Instagram APIからのデータ取得に失敗しました');
    }

    const data = await response.json();
    type IGStory = {
      id: string;
      media_type?: string;
      media_url?: string;
      thumbnail_url?: string;
      timestamp: string;
    };
    // 動画ストーリーはGraph APIがmedia_urlを返さない仕様のため、thumbnail_urlにフォールバックする
    const stories = ((data.data || []) as IGStory[]).map((item) => ({
      id: item.id,
      timestamp: item.timestamp,
      media_url: item.media_url || item.thumbnail_url || '',
      is_video: Boolean(item.media_type === 'VIDEO' && item.media_url),
    }));
    return NextResponse.json(stories);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'ストーリーの取得中にエラーが発生しました' },
      { status: 500 }
    );
  }
}
