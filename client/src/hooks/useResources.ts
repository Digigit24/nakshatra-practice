import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApi } from './useApi';
import { API_ENDPOINTS } from '@/lib/api-config';

export const useResources = () => {
  const { token } = useAuth();
  const { apiRequest } = useApi();
  const [resources, setResources] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ensureToken = useCallback(() => {
    if (!token) {
      setError('No authentication token');
      return false;
    }
    return true;
  }, [token]);

  const fetchResources = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.resources.list);
      const safeData = Array.isArray(data) ? data : [];
      setResources(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch resources';
      setError(message);
      console.error('Error fetching resources:', err);
      setResources([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const createResource = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.resources.create, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setResources((prev) => [data, ...prev]);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create resource';
        setError(message);
        console.error('Error creating resource:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  return {
    resources,
    isLoading,
    error,
    fetchResources,
    createResource,
  };
};

