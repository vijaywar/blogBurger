import { useNavigate, useParams } from 'react-router-dom';
import { useAuthContext } from '../contexts/AuthContext';
import { usePosts } from '../hooks/usePosts';
import { PostEditor } from '../components/editor/PostEditor';
import { Button } from '../components/common/Button';
import { useEffect, useState } from 'react';
import type { Post } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const WritePage = () => {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const { postId } = useParams<{ postId?: string }>();
  const { createPost, updatePost, getPost } = usePosts(user?.id ?? null);

  const [existingPost, setExistingPost] = useState<Post | null>(null);
  const [loadingPost, setLoadingPost] = useState(!!postId);
  const [savedPostId, setSavedPostId] = useState<string | null>(postId ?? null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (postId && user) {
      getPost(postId).then((post) => {
        if (post) setExistingPost(post);
        else toast.error('Post not found');
        setLoadingPost(false);
      });
    }
  }, [postId, user, getPost]);

  const handleSave = async (data: {
    title: string;
    content: string;
    contentText: string;
    wordCount: number;
  }) => {
    setIsSaving(true);
    try {
      if (savedPostId) {
        await updatePost(savedPostId, data);
      } else {
        const post = await createPost({ ...data, tags: [] });
        if (post) {
          setSavedPostId(post.id);
          // Update URL without re-rendering
          window.history.replaceState(null, '', `/write/${post.id}`);
        }
      }
    } finally {
      setIsSaving(false);
    }
  };

  if (loadingPost) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Back nav */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(savedPostId ? `/post/${savedPostId}` : '/')}
          icon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          }
        >
          {savedPostId ? 'View post' : 'Back'}
        </Button>
        <span className="text-xs text-text-muted">
          {savedPostId ? 'Editing' : 'New post'} · Auto-saves as you type
        </span>
      </div>

      {/* Editor fills the space */}
      <PostEditor
        initialTitle={existingPost?.title}
        initialContent={existingPost?.content}
        onSave={handleSave}
        isSaving={isSaving}
      />
    </div>
  );
};

export default WritePage;
