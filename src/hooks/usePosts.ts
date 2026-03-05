import { useState, useCallback } from 'react';
import { postsService } from '../services/posts/posts.service';
import type { Post, DateFilter, CreatePostInput, UpdatePostInput } from '../types';
import toast from 'react-hot-toast';

interface UsePostsReturn {
  posts: Post[];
  loading: boolean;
  hasMore: boolean;
  fetchPosts: (filter?: DateFilter, reset?: boolean) => Promise<void>;
  loadMore: () => Promise<void>;
  createPost: (input: CreatePostInput) => Promise<Post | null>;
  updatePost: (postId: string, input: UpdatePostInput) => Promise<boolean>;
  deletePost: (postId: string) => Promise<boolean>;
  getPost: (postId: string) => Promise<Post | null>;
}

export const usePosts = (userId: string | null): UsePostsReturn => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [lastDocId, setLastDocId] = useState<string | null>(null);
  const [currentFilter, setCurrentFilter] = useState<DateFilter | undefined>();

  const fetchPosts = useCallback(
    async (filter?: DateFilter) => {
      if (!userId) return;
      setLoading(true);
      try {
        const result = await postsService.getPosts(userId, filter, null);
        setPosts(result.posts);
        setHasMore(result.hasMore);
        setLastDocId(result.lastDocId);
        setCurrentFilter(filter);
      } catch {
        toast.error('Failed to load posts');
      } finally {
        setLoading(false);
      }
    },
    [userId],
  );

  const loadMore = useCallback(async () => {
    if (!userId || !hasMore || loading) return;
    setLoading(true);
    try {
      const result = await postsService.getPosts(
        userId,
        currentFilter,
        lastDocId,
      );
      setPosts((prev) => [...prev, ...result.posts]);
      setHasMore(result.hasMore);
      setLastDocId(result.lastDocId);
    } catch {
      toast.error('Failed to load more posts');
    } finally {
      setLoading(false);
    }
  }, [userId, hasMore, loading, currentFilter, lastDocId]);

  const createPost = useCallback(
    async (input: CreatePostInput): Promise<Post | null> => {
      if (!userId) return null;
      try {
        const post = await postsService.createPost(userId, input);
        return post;
      } catch {
        toast.error('Failed to save post');
        return null;
      }
    },
    [userId],
  );

  const updatePost = useCallback(
    async (postId: string, input: UpdatePostInput): Promise<boolean> => {
      if (!userId) return false;
      try {
        await postsService.updatePost(userId, postId, input);
        return true;
      } catch {
        toast.error('Failed to update post');
        return false;
      }
    },
    [userId],
  );

  const deletePost = useCallback(
    async (postId: string): Promise<boolean> => {
      if (!userId) return false;
      try {
        await postsService.deletePost(userId, postId);
        setPosts((prev) => prev.filter((p) => p.id !== postId));
        toast.success('Post deleted');
        return true;
      } catch {
        toast.error('Failed to delete post');
        return false;
      }
    },
    [userId],
  );

  const getPost = useCallback(
    async (postId: string): Promise<Post | null> => {
      if (!userId) return null;
      try {
        return await postsService.getPost(userId, postId);
      } catch {
        toast.error('Failed to load post');
        return null;
      }
    },
    [userId],
  );

  return {
    posts,
    loading,
    hasMore,
    fetchPosts,
    loadMore,
    createPost,
    updatePost,
    deletePost,
    getPost,
  };
};
