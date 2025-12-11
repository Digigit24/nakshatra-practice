import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApi } from './useApi';
import { API_ENDPOINTS } from '@/lib/api-config';

export const useCommunity = () => {
  const { token } = useAuth();
  const { apiRequest } = useApi();
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ensureToken = useCallback(() => {
    if (!token) {
      setError('No authentication token');
      return false;
    }
    return true;
  }, [token]);

  const createPost = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.community.createPost, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setPosts((prev) => [data, ...prev]);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create post';
        setError(message);
        console.error('Error creating post:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  const createComment = useCallback(
    async (postId: number, payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.community.createComment(postId), {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create comment';
        setError(message);
        console.error('Error creating comment:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  return {
    posts,
    isLoading,
    error,
    createPost,
    createComment,
  };
};

