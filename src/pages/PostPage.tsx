import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuthContext } from '../contexts/AuthContext';
import { usePosts } from '../hooks/usePosts';
import type { Post } from '../types';
import { formatPostDate, formatShortDate } from '../utils/date.utils';
import { estimateReadTime } from '../utils/text.utils';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Button } from '../components/common/Button';

const PostPage = () => {
  const { postId } = useParams<{ postId: string }>();
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const { getPost, deletePost } = usePosts(user?.id ?? null);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!postId || !user) return;
    getPost(postId).then((p) => {
      if (p) setPost(p);
      else setNotFound(true);
      setLoading(false);
    });
  }, [postId, user, getPost]);

  const handleDelete = async () => {
    if (!postId || !confirm('Delete this post?')) return;
    const ok = await deletePost(postId);
    if (ok) navigate('/');
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner />
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
        <h2 className="text-xl font-semibold text-text-primary mb-2">Post not found</h2>
        <p className="text-text-muted mb-6">This post doesn't exist or was deleted.</p>
        <Button onClick={() => navigate('/')}>Go home</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Nav */}
      <div className="flex items-center justify-between mb-8">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/')}
          icon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          }
        >
          Journal
        </Button>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate(`/write/${post.id}`)}
            icon={
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
              </svg>
            }
          >
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            icon={
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            }
          >
            Delete
          </Button>
        </div>
      </div>

      {/* Post content */}
      <article className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden shadow-card">
        <div className="px-8 pt-8 pb-4 border-b border-border-subtle">
          <h1 className="text-3xl font-bold text-text-primary leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-text-muted">
            <time dateTime={post.createdAt.toISOString()}>
              {formatPostDate(post.createdAt)}
            </time>
            <span className="w-1 h-1 rounded-full bg-border-strong" />
            <span>{estimateReadTime(post.wordCount)}</span>
            <span className="w-1 h-1 rounded-full bg-border-strong" />
            <span>{post.wordCount} words</span>
          </div>
          {post.updatedAt > post.createdAt && (
            <p className="text-xs text-text-muted mt-2">
              Edited {formatShortDate(post.updatedAt)}
            </p>
          )}
        </div>

        {/* Rendered HTML */}
        <div
          className="px-8 py-6 prose prose-invert prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </div>
  );
};

export default PostPage;
