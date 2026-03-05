import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthContext } from '../contexts/AuthContext';
import { usePosts } from '../hooks/usePosts';
import { PostCard } from '../components/posts/PostCard';
import { DateNavigator } from '../components/posts/DateNavigator';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Button } from '../components/common/Button';
import type { DateFilter } from '../types';

const HomePage = () => {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { posts, loading, hasMore, fetchPosts, loadMore, deletePost } =
    usePosts(user?.id ?? null);

  const now = new Date();
  const [filter, setFilter] = useState<DateFilter>(() => {
    const dateParam = searchParams.get('date');
    if (dateParam) {
      const [year, month, day] = dateParam.split('-').map(Number);
      return { type: 'day', year, month: month - 1, day };
    }
    return { type: 'all', year: now.getFullYear() };
  });

  useEffect(() => {
    if (user) fetchPosts(filter);
  }, [user, filter, fetchPosts]);

  const handleFilterChange = (newFilter: DateFilter) => {
    setFilter(newFilter);
    fetchPosts(newFilter);
  };

  return (
    <div className="animate-fade-in">
      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">
            {filter.type === 'all'
              ? 'All Posts'
              : filter.type === 'year'
              ? `Posts in ${filter.year}`
              : filter.type === 'month'
              ? `Posts this month`
              : `Posts on this day`}
          </h1>
          <p className="text-sm text-text-muted mt-0.5">
            {posts.length > 0
              ? `${posts.length}${hasMore ? '+' : ''} post${posts.length !== 1 ? 's' : ''}`
              : loading
              ? 'Loading...'
              : 'Nothing here yet'}
          </p>
        </div>
        <DateNavigator filter={filter} onChange={handleFilterChange} />
      </div>

      {/* Empty state */}
      {!loading && posts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
          <div className="w-16 h-16 rounded-2xl bg-bg-elevated border border-border-subtle flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
            </svg>
          </div>
          <h3 className="text-text-primary font-semibold mb-2">
            {filter.type === 'all' ? 'No posts yet' : 'Nothing here'}
          </h3>
          <p className="text-text-muted text-sm mb-6 max-w-xs">
            {filter.type === 'all'
              ? 'Start writing your first post. Your thoughts deserve a home.'
              : 'Try a different time period or write something new.'}
          </p>
          <Button onClick={() => navigate('/write')} variant="primary">
            Write something
          </Button>
        </div>
      )}

      {/* Post grid */}
      {posts.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onDelete={deletePost} />
          ))}
        </div>
      )}

      {/* Load more */}
      {hasMore && !loading && (
        <div className="flex justify-center mt-8">
          <Button variant="secondary" onClick={loadMore}>
            Load more
          </Button>
        </div>
      )}

      {loading && (
        <div className="flex justify-center mt-8">
          <LoadingSpinner />
        </div>
      )}
    </div>
  );
};

export default HomePage;
