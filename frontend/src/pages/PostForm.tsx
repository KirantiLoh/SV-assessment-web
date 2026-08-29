import { useState, useEffect, type ChangeEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import type { Article, ArticleFormData } from '../types';

const PostForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<ArticleFormData>({
    title: '',
    content: '',
    category: '',
    status: 'draft',
  });
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (isEdit && id) {
      const fetchArticle = async () => {
        setLoading(true);
        try {
          const res = await api.get<Article>(`/article/${id}`);
          const data = res.data; // Response adalah object langsung
          setFormData({
            title: data.title || '',
            content: data.content || '',
            category: data.category || '',
            status: data.status === 'published' ? 'published' : 'draft',
          });
        } catch (error) {
          alert('Failed to load article');
          navigate('/posts');
        } finally {
          setLoading(false);
        }
      };
      fetchArticle();
    }
  }, [id, isEdit, navigate]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (status: 'published' | 'draft') => {
    if (!formData.title.trim()) {
      alert('Title is required');
      return;
    }

    setLoading(true);
    try {
      const payload = { ...formData, status };
      
      if (isEdit && id) {
        // Update menggunakan PUT
        await api.put(`/article/${id}`, payload);
      } else {
        // Create menggunakan POST
        await api.post('/article', payload);
      }
      
      navigate('/posts');
    } catch (error) {
      alert('Failed to save article');
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return <div className="p-8 text-center text-x-text-muted">Loading editor...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <header className="sticky top-0 bg-x-bg/80 backdrop-blur-md z-10 border-b border-x-border px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold">{isEdit ? 'Edit Article' : 'Add New Article'}</h1>
        <div className="flex gap-3">
          <button
            onClick={() => handleSubmit('draft')}
            disabled={loading}
            className="px-5 py-2 rounded-full font-bold border border-x-border text-x-text hover:bg-x-hover transition-colors disabled:opacity-50"
          >
            Draft
          </button>
          <button
            onClick={() => handleSubmit('published')}
            disabled={loading}
            className="px-5 py-2 rounded-full font-bold bg-x-blue text-white hover:bg-blue-600 transition-colors disabled:opacity-50"
          >
            Publish
          </button>
        </div>
      </header>

      <div className="p-4 space-y-6">
        <div>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Article Title"
            className="w-full bg-transparent text-2xl font-bold placeholder-x-text-muted focus:outline-none border-b border-x-border focus:border-x-blue pb-2 transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-x-text-muted mb-1">Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g. Technology, Lifestyle"
            className="w-full bg-x-surface border border-x-border rounded-xl px-4 py-3 text-x-text placeholder-x-text-muted focus:outline-none focus:border-x-blue transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-x-text-muted mb-1">Content</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="What's happening?"
            rows={12}
            className="w-full bg-x-surface border border-x-border rounded-xl px-4 py-3 text-x-text placeholder-x-text-muted focus:outline-none focus:border-x-blue transition-colors resize-none"
          />
        </div>
      </div>
    </div>
  );
};

export default PostForm;