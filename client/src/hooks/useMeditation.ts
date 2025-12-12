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

  const fetchSessions = useCallback(
    async (patientId?: string | number) => {
      if (!ensureToken()) return [];

      setIsLoading(true);
      setError(null);

      try {
        const url = patientId
          ? `${API_ENDPOINTS.meditation.sessionList}?patient=${encodeURIComponent(
              patientId
            )}`
          : API_ENDPOINTS.meditation.sessionList;
        const data = await apiRequest(url);
        const payload = (data as any)?.data ?? data;
        const candidates = [
          payload,
          (payload as any)?.results,
          (payload as any)?.sessions,
          (payload as any)?.items,
          (payload as any)?.data,
        ];
        const firstArray =
          candidates.find((c) => Array.isArray(c)) ||
          Object.values(payload || {}).find((v) => Array.isArray(v));
        const safeData = Array.isArray(firstArray)
          ? firstArray
          : Array.isArray(payload)
            ? payload
            : [];
        const filtered = patientId
          ? safeData.filter(
              (s: any) =>
                String(
                  s.patient ??
                    s.patient_id ??
                    s.user ??
                    s.user_id ??
                    ''
                ) === String(patientId)
            )
          : safeData;
        setSessions(filtered);
        return filtered;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch meditation sessions';
        setError(message);
        console.error('Error fetching meditation sessions:', err);
        setSessions([]);
        return [];
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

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
