import { useNavigate } from 'react-router-dom';
import type { Post } from '../../types';
import { formatPostDate, formatRelativeDate } from '../../utils/date.utils';
import { getExcerpt, estimateReadTime } from '../../utils/text.utils';

interface PostCardProps {
  post: Post;
  onDelete?: (id: string) => void;
}

const ACCENT_GRADIENTS = [
  'from-violet-500/20 to-purple-600/5',
  'from-blue-500/20 to-cyan-600/5',
  'from-emerald-500/20 to-teal-600/5',
  'from-rose-500/20 to-pink-600/5',
  'from-amber-500/20 to-orange-600/5',
  'from-indigo-500/20 to-blue-600/5',
];

const ACCENT_DOTS = [
  'bg-violet-400',
  'bg-blue-400',
  'bg-emerald-400',
  'bg-rose-400',
  'bg-amber-400',
  'bg-indigo-400',
];

const getAccentIndex = (id: string) => {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) & 0xffffffff;
  return Math.abs(hash) % ACCENT_GRADIENTS.length;
};

export const PostCard = ({ post, onDelete }: PostCardProps) => {
  const navigate = useNavigate();
  const accentIdx = getAccentIndex(post.id);
  const excerpt = getExcerpt(post.content, 180);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Delete this post?')) {
      onDelete?.(post.id);
    }
  };

  return (
    <article
      onClick={() => navigate(`/post/${post.id}`)}
      className="group relative bg-bg-card border border-border-subtle rounded-2xl overflow-hidden
        cursor-pointer transition-all duration-300
        hover:border-accent-500/40 hover:shadow-card-hover hover:-translate-y-0.5
        animate-slide-up"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/post/${post.id}`)}
      aria-label={`Open post: ${post.title}`}
    >
      {/* Gradient accent top bar */}
      <div
        className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${ACCENT_GRADIENTS[accentIdx]}`}
      />
      <div
        className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${ACCENT_GRADIENTS[accentIdx]} opacity-30 pointer-events-none`}
      />

      <div className="relative p-6">
        {/* Title row */}
        <div className="flex items-start gap-3 mb-3">
          <span
            className={`mt-1.5 flex-shrink-0 w-2 h-2 rounded-full ${ACCENT_DOTS[accentIdx]}`}
          />
          <h2 className="text-lg font-semibold text-text-primary leading-snug group-hover:text-accent-300 transition-colors line-clamp-2">
            {post.title || 'Untitled'}
          </h2>
        </div>

        {/* Excerpt */}
        {excerpt && (
          <p className="text-sm text-text-secondary leading-relaxed mb-4 pl-5 line-clamp-3">
            {excerpt}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pl-5">
          <div className="flex items-center gap-3 text-xs text-text-muted">
            <time dateTime={post.createdAt.toISOString()} title={formatPostDate(post.createdAt)}>
              {formatRelativeDate(post.createdAt)}
            </time>
            <span className="w-1 h-1 rounded-full bg-border-strong" />
            <span>{estimateReadTime(post.wordCount)}</span>
            <span className="w-1 h-1 rounded-full bg-border-strong" />
            <span>{post.wordCount} words</span>
          </div>

          {onDelete && (
            <button
              onClick={handleDelete}
              className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 cursor-pointer"
              title="Delete post"
              aria-label="Delete post"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
