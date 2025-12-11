import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApi } from './useApi';
import { API_ENDPOINTS } from '@/lib/api-config';

export const useMeditation = () => {
  const { token } = useAuth();
  const { apiRequest } = useApi();
  const [plans, setPlans] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ensureToken = useCallback(() => {
    if (!token) {
      setError('No authentication token');
      return false;
    }
    return true;
  }, [token]);

  const fetchPlans = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.meditation.plans);
      const safeData = Array.isArray(data) ? data : [];
      setPlans(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch meditation plans';
      setError(message);
      console.error('Error fetching meditation plans:', err);
      setPlans([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const fetchSessions = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.meditation.sessionList);
      const safeData = Array.isArray(data)
        ? data
        : (data as any)?.data && Array.isArray((data as any).data)
          ? (data as any).data
          : (data as any)?.results && Array.isArray((data as any).results)
            ? (data as any).results
            : (data as any)?.sessions && Array.isArray((data as any).sessions)
              ? (data as any).sessions
              : [];
      setSessions(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch meditation sessions';
      setError(message);
      console.error('Error fetching meditation sessions:', err);
      setSessions([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const createSession = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.meditation.sessionCreate, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setSessions((prev) => [data, ...prev]);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create meditation session';
        setError(message);
        console.error('Error creating meditation session:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  return {
    plans,
    sessions,
    isLoading,
    error,
    fetchPlans,
    fetchSessions,
    createSession,
  };
};
