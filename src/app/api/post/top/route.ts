import { NextResponse } from 'next/server';
import { listPosts } from '@/lib/posts';

export async function GET() {
  try {
    const posts = (await listPosts()).slice(0, 3);
    return NextResponse.json(posts, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
    });
  } catch (error) {
    console.error('DynamoDB Top Posts Error:', error);
    return NextResponse.json({ error: 'Failed to fetch top posts' }, { status: 500 });
  }
}
