'use client';
import { useState, FormEvent, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import MarkdownPreview from '../../../components/MarkdownPreview';

interface FormData {
  title: string;
  description: string;
  date: string;
  category: string;
  imageUrl: string;
  youtubeId: string;
  redirectUrl: string;
  keywords: string;
}

export default function NewPostPage() {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    date: '',
    category: '',
    youtubeId: '',
    imageUrl: '',
    redirectUrl: '',
    keywords: '',
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const router = useRouter();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const uploadImage = async () => {
    if (!imageFile) return null;
    setIsUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', imageFile);
      const response = await fetch('/api/upload', { method: 'POST', body: fd });
      if (!response.ok) throw new Error('画像アップロードに失敗しました');
      const { url } = await response.json();
      return url;
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const newErrors: Partial<FormData> = {};
    if (!formData.title) newErrors.title = 'タイトルは必須です';
    if (!formData.description) newErrors.description = '説明は必須です';
    if (!formData.date) newErrors.date = '日付は必須です';
    if (!formData.category) newErrors.category = 'カテゴリは必須です';
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const imageUrl = imageFile ? await uploadImage() : '/png/hakobunet.png';
      const response = await fetch('/api/post', {
        method: 'POST',
        body: JSON.stringify({
          ...formData,
          imageUrl,
          tags,
          redirectUrl: formData.redirectUrl || undefined,
        }),
      });
      if (!response.ok) throw new Error('投稿に失敗しました');
      router.push('/admin');
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : 'エラーが発生しました');
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">ニュースを投稿</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">タイトル*</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">説明*</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2 border rounded h-32"
            placeholder="**太字**や[リンク](https://example.com)が使えます"
          />
          <div className="mt-2 p-4 border rounded bg-gray-50">
            <MarkdownPreview content={formData.description || 'プレビューがここに表示されます'} />
          </div>
          {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">日付*</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">カテゴリ*</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="">選択してください</option>
            <option value="Event">イベント</option>
            <option value="News">ニュース</option>
            <option value="Other">その他</option>
          </select>
          {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">画像（任意）</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full p-2 border rounded"
            disabled={isUploading}
          />
          {errors.imageUrl && <p className="text-red-500 text-sm">{errors.imageUrl}</p>}
          {preview && (
            <div className="mt-2">
              <img src={preview} alt="プレビュー" className="w-32 h-32 object-cover" />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">YouTube動画ID（任意）</label>
          <input
            type="text"
            name="youtubeId"
            value={formData.youtubeId}
            onChange={handleChange}
            placeholder="例: dQw4w9WgXcQ"
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">画面遷移先URL（任意）</label>
          <input
            type="url"
            name="redirectUrl"
            value={formData.redirectUrl}
            onChange={handleChange}
            placeholder="例: https://example.com"
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">キーワード（カンマ区切り）</label>
          <input
            type="text"
            name="keywords"
            value={formData.keywords}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="例: SEO, ウェブ開発, マーケティング"
          />
          <p className="text-xs text-gray-500 mt-1">
            検索エンジン向けキーワードをカンマで区切って入力
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">タグ</label>
          <div className="flex">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              className="border p-2 rounded-l flex-grow"
              placeholder="タグを入力"
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="bg-blue-500 text-white px-4 rounded-r"
            >
              追加
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => (
              <span key={tag} className="bg-gray-200 px-2 py-1 rounded flex items-center">
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="ml-1 text-gray-500 hover:text-red-500"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:bg-gray-400"
            disabled={isUploading}
          >
            {isUploading ? '処理中...' : '投稿する'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin')}
            className="bg-gray-200 text-gray-700 py-2 px-4 rounded hover:bg-gray-300"
          >
            キャンセル
          </button>
        </div>
      </form>
    </div>
  );
}
