import { MetadataRoute } from 'next';
import { listPosts } from '@/lib/posts';
import { SERVICE_ITEMS } from '@/data/services';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.hakobu-net.jp';

  // 静的ページの定義
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/company`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/service`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/news`,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/experience`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/hakobunetlink`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/hakobunetdesk`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICE_ITEMS.map((s) => ({
    url: `${baseUrl}/service/${s.id}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // 動的な投稿ページ
  const dynamicPages: MetadataRoute.Sitemap = (await listPosts()).map((post) => ({
    url: `${baseUrl}/news/${post.post_id}`,
    ...(post.date && { lastModified: new Date(post.date) }),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages, ...dynamicPages];
}
