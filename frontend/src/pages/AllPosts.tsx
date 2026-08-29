import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import api from '../services/api';
import type { Article } from '../types';

type TabType = 'Published' | 'Drafts';

const TABS: TabType[] = ['Published', 'Drafts'];

const AllPosts = () => {
  const [activeTab, setActiveTab] = useState<TabType>('Published');
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const statusMap: Record<TabType, string> = { 
        Published: 'published', 
        Drafts: 'draft', 
      };
      
      const res = await api.get<Article[]>(`/article?status=${statusMap[activeTab]}&limit=100&offset=0`);
      setArticles(res.data); // Response adalah array langsung
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, [activeTab]);

  const handleTrash = async (id: string | number) => {
    if (window.confirm('Move this article to trash?')) {
      try {
        // Pindah ke trash dengan mengupdate status menggunakan PUT
        await api.delete(`/article/${id}`);
        fetchArticles(); 
      } catch (error) {
        alert('Failed to trash article');
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <header className="sticky top-0 bg-x-bg/80 backdrop-blur-md z-10 border-b border-x-border px-4 py-3">
        <h1 className="text-xl font-bold">All Posts</h1>
      </header>

      <div className="flex border-b border-x-border">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-4 text-center font-medium transition-colors relative hover:bg-x-hover ${
              activeTab === tab ? 'text-x-text' : 'text-x-text-muted'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-x-blue rounded-full"></div>
            )}
          </button>
        ))}
      </div>

      <div className="divide-y divide-x-border">
        {loading ? (
          <div className="p-8 text-center text-x-text-muted">Loading...</div>
        ) : articles.length === 0 ? (
          <div className="p-8 text-center text-x-text-muted">No articles found in {activeTab}.</div>
        ) : (
          articles.map((article) => (
            <div key={article.id} className="flex items-center justify-between p-4 hover:bg-x-hover transition-colors">
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-x-text truncate">{article.title}</h3>
                <p className="text-sm text-x-text-muted">{article.category || 'Uncategorized'}</p>
              </div>
              <div className="flex items-center gap-4 ml-4">
                <button 
                  onClick={() => navigate(`/posts/edit/${article.id}`)}
                  className="p-2 rounded-full text-x-text-muted hover:text-x-blue hover:bg-x-blue/10 transition-colors"
                  title="Edit"
                >
                  <Pencil size={18} />
                </button>
                <button 
                  onClick={() => handleTrash(article.id)}
                  className="p-2 rounded-full text-x-text-muted hover:text-x-red hover:bg-x-red/10 transition-colors"
                  title="Trash"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllPosts;