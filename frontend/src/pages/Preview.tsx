import { useState, useEffect } from 'react';
import { Calendar, Tag } from 'lucide-react';
import api from '../services/api';
import Pagination from '../components/Pagination';
import type { Article } from '../types';

const Preview = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasNextPage, setHasNextPage] = useState<boolean>(false);
  
  const limit = 1;  // Limit dibuat kecil untuk menunjukkan pagination dengan jelas

  const fetchPublishedArticles = async (page: number) => {
    setLoading(true);
    try {
      const offset = (page - 1) * limit;
      const res = await api.get<Article[]>(`/article?status=published&limit=${limit}&offset=${offset}`);
      const data = res.data;
      
      setArticles(data);
      setHasNextPage(data.length === limit);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPublishedArticles(currentPage);
  }, [currentPage]);

  return (
    <div className="max-w-3xl mx-auto">
      <header className="sticky top-0 bg-x-bg/80 backdrop-blur-md z-10 border-b border-x-border px-4 py-3">
        <h1 className="text-xl font-bold">Preview Blog</h1>
      </header>

      <div className="divide-y divide-x-border">
        {loading ? (
          <div className="p-8 text-center text-x-text-muted">Loading articles...</div>
        ) : articles.length === 0 ? (
          <div className="p-8 text-center text-x-text-muted">No published articles yet.</div>
        ) : (
          articles.map((article) => (
            <article key={article.id} className="p-4 hover:bg-x-hover transition-colors cursor-pointer">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 rounded-full bg-x-blue flex items-center justify-center text-white font-bold">
                  {(article.title || 'U')[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-x-text text-sm">Admin</p>
                  <p className="text-x-text-muted text-xs flex items-center gap-1">
                    <Calendar size={12} /> Just now
                  </p>
                </div>
              </div>
              
              <h2 className="text-xl font-bold text-x-text mb-2">{article.title}</h2>
              
              {article.category && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-x-blue/10 text-x-blue text-xs font-medium mb-3">
                  <Tag size={12} /> {article.category}
                </span>
              )}
              
              <p className="text-x-text leading-relaxed whitespace-pre-wrap">
                {article.content.length > 250 ? article.content.substring(0, 250) + '...' : article.content}
              </p>
              
              {/* X-style action icons */}
              <div className="flex justify-between mt-4 max-w-md text-x-text-muted">
                <button className="flex items-center gap-2 hover:text-x-blue transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5"><path fill="currentColor" d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01z"/></svg>
                </button>
                <button className="flex items-center gap-2 hover:text-green-500 transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5"><path fill="currentColor" d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>
                </button>
                <button className="flex items-center gap-2 hover:text-x-red transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5"><path fill="currentColor" d="M16 6V4.5C16 3.12 14.88 2 13.5 2h-3C9.11 2 8 3.12 8 4.5V6H3v2h1.06l.81 11.21C4.98 20.78 6.28 22 7.86 22h8.27c1.58 0 2.88-1.22 3-2.79L19.93 8H21V6h-5zm-6-1.5c0-.28.22-.5.5-.5h3c.27 0 .5.22.5.5V6h-4V4.5zm7.13 14.57c-.04.52-.47.93-1 .93H7.86c-.53 0-.96-.41-1-.93L6.07 8h11.85l-.79 11.07z"/></svg>
                </button>
                <button className="flex items-center gap-2 hover:text-x-blue transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5"><path fill="currentColor" d="M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z"/></svg>
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      <Pagination 
        currentPage={currentPage} 
        hasNextPage={hasNextPage} 
        onPageChange={setCurrentPage} 
      />
    </div>
  );
};

export default Preview;