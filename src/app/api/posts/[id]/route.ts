import { UpdateItemCommand } from '@aws-sdk/client-dynamodb';
import { NextResponse } from 'next/server';
import { dynamoDBClient as client, getPost } from '@/lib/posts';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const post = await getPost(id);
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }
    return NextResponse.json(post);
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json({ error: 'Failed to fetch post' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const { title, description, date, category, imageUrl, youtubeId, redirectUrl, tags, keywords } =
      await request.json();

    const tagList: string[] = Array.isArray(tags) ? tags : [];
    const keywordList: string[] = Array.isArray(keywords)
      ? keywords
      : keywords
        ? keywords
            .split(',')
            .map((k: string) => k.trim())
            .filter(Boolean)
        : [];

    const setParts = [
      '#title = :title',
      'description = :description',
      '#date = :date',
      'category = :category',
      'imageUrl = :imageUrl',
      'youtubeId = :youtubeId',
      'redirectUrl = :redirectUrl',
    ];
    const removeParts: string[] = [];

    if (tagList.length > 0) setParts.push('tags = :tags');
    else removeParts.push('tags');

    if (keywordList.length > 0) setParts.push('keywords = :keywords');
    else removeParts.push('keywords');

    const updateExpression =
      `SET ${setParts.join(', ')}` +
      (removeParts.length > 0 ? ` REMOVE ${removeParts.join(', ')}` : '');

    const command = new UpdateItemCommand({
      TableName: process.env.DYNAMODB_TABLE_NAME,
      Key: { post_id: { N: id } },
      UpdateExpression: updateExpression,
      ExpressionAttributeNames: {
        '#title': 'title',
        '#date': 'date',
      },
      ExpressionAttributeValues: {
        ':title': { S: title },
        ':description': { S: description },
        ':date': { S: date },
        ':category': { S: category },
        ':imageUrl': { S: imageUrl },
        ':youtubeId': { S: youtubeId || '' },
        ':redirectUrl': { S: redirectUrl || '' },
        ...(tagList.length > 0 && { ':tags': { SS: tagList } }),
        ...(keywordList.length > 0 && { ':keywords': { SS: keywordList } }),
      },
    });

    await client.send(command);
    return NextResponse.json({ message: '更新しました' }, { status: 200 });
  } catch (error) {
    console.error('PUT Error:', error);
    return NextResponse.json({ error: 'Failed to update post' }, { status: 500 });
  }
}
