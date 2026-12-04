import { PutItemCommand } from '@aws-sdk/client-dynamodb';
import { NextResponse } from 'next/server';
import { dynamoDBClient, listPosts } from '@/lib/posts';

export async function POST(request: Request) {
  try {
    const { tags, redirectUrl, keywords, ...rest } = await request.json();

    // tagsが配列か確認（オブジェクトの場合は変換）
    const tagList = Array.isArray(tags) ? tags : Object.values(tags || {});
    const keywordList = keywords ? keywords.split(',').map((k) => k.trim()) : [];

    const item = {
      TableName: process.env.DYNAMODB_TABLE_NAME,
      Item: {
        post_id: { N: Date.now().toString() },
        title: { S: rest.title },
        description: { S: rest.description },
        date: { S: rest.date },
        category: { S: rest.category },
        imageUrl: { S: rest.imageUrl },
        ...(redirectUrl ? { redirectUrl: { S: redirectUrl } } : {}),
        youtubeId: { S: rest.youtubeId || '' },
        createdAt: { S: new Date().toISOString() },
        ...(tagList.length > 0 && { tags: { SS: tagList } }),
        ...(keywordList.length > 0 && { keywords: { SS: keywordList } }),
      },
    };

    const command = new PutItemCommand(item);
    await dynamoDBClient.send(command);

    return NextResponse.json({ message: 'データが保存されました' }, { status: 200 });
  } catch (error) {
    console.error('DynamoDB Error:', error);
    return NextResponse.json({ error: 'サーバーエラーが発生しました' }, { status: 500 });
  }
}

export async function GET() {
  try {
    return NextResponse.json(await listPosts(), { status: 200 });
  } catch (error) {
    console.error('DynamoDB Error:', error);
    return NextResponse.json({ error: 'Failed to fetch latest posts' }, { status: 500 });
  }
}
