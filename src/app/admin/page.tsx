'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Post {
  post_id: string;
  title: string;
  date: string;
  category: string;
}

export default function AdminPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetch('/api/post')
      .then((r) => r.json())
      .then((data) => setPosts(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">投稿一覧</h1>
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 underline">
            ← トップに戻る
          </Link>
        </div>
        <Link
          href="/admin/new"
          className="bg-blue-500 text-white text-sm px-4 py-2 rounded hover:bg-blue-600"
        >
          新規投稿
        </Link>
      </div>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="タイトル・カテゴリで検索..."
        className="w-full mb-4 p-2 border rounded text-sm"
      />

      {loading ? (
        <p className="text-gray-500 text-sm">読み込み中...</p>
      ) : filtered.length === 0 ? (
        <p className="text-gray-500 text-sm">該当する投稿がありません</p>
      ) : (
        <div className="divide-y border rounded overflow-hidden">
          {filtered.map((post) => (
            <div
              key={post.post_id}
              className="flex items-center gap-3 px-4 py-3 bg-white hover:bg-gray-50"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{post.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {post.date} · {post.category}
                </p>
              </div>
              <Link
                href={`/admin/edit/${post.post_id}`}
                className="shrink-0 text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded"
              >
                編集
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
