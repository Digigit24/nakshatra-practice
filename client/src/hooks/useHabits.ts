import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApi } from './useApi';
import { API_ENDPOINTS } from '@/lib/api-config';

export const useHabits = () => {
  const { token } = useAuth();
  const { apiRequest } = useApi();
  const [habitTemplates, setHabitTemplates] = useState<any[]>([]);
  const [habits, setHabits] = useState<any[]>([]);
  const [habitLogs, setHabitLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Robustly extract an array from various backend response shapes
  const toArray = (payload: any): any[] => {
    if (Array.isArray(payload)) return payload;
    if (!payload || typeof payload !== 'object') return [];

    // common paginated shape: { count, results: [...] }
    if (Array.isArray((payload as any).results)) return (payload as any).results;

    // nested under habits: { habits: { count, results: [...] } }
    if ((payload as any).habits && Array.isArray((payload as any).habits.results)) {
      return (payload as any).habits.results;
    }

    // nested data.data pattern
    if ((payload as any).data && Array.isArray((payload as any).data.data)) {
      return (payload as any).data.data;
    }

    if ((payload as any).habits && Array.isArray((payload as any).habits.data)) {
      return (payload as any).habits.data;
    }

    // common candidates in DRF/paginated responses
    const candidates = [
      (payload as any).data,
      (payload as any).results,
      (payload as any).habits,
      (payload as any).items,
      (payload as any).logs,
      (payload as any).list,
      (payload as any).records,
    ];

    for (const candidate of candidates) {
      if (Array.isArray(candidate)) return candidate;
    }

    // nested data.results pattern
    if ((payload as any).data && Array.isArray((payload as any).data.results)) {
      return (payload as any).data.results;
    }

    // as a fallback, if any object value is an array, return the first such array
    const values = Object.values(payload);
    const firstArray = values.find((v) => Array.isArray(v));
    if (Array.isArray(firstArray)) return firstArray as any[];

    // last resort: return values if they themselves form an array
    return Array.isArray(values) ? values : [];
  };

  const ensureToken = useCallback(() => {
    if (!token) {
      setError('No authentication token');
      return false;
    }
    return true;
  }, [token]);

  const fetchHabitTemplates = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.habits.habitTemplates);
      const safeData = Array.isArray(data) ? data : [];
      setHabitTemplates(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch habit templates';
      setError(message);
      console.error('Error fetching habit templates:', err);
      setHabitTemplates([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const fetchHabits = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.habits.habits);
      const safeData = toArray(data).map((h: any) => ({
        ...h,
        // normalize common fields from the provided Django model
        name: h.name ?? h.title ?? h.template?.title ?? 'Habit',
        completed: h.completed ?? h.is_completed ?? false,
        start_date: h.start_date ?? h.startDate,
        template_title: h.template_title ?? h.template?.title,
      }));
      setHabits(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch habits';
      setError(message);
      console.error('Error fetching habits:', err);
      setHabits([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const createHabit = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.habits.habits, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setHabits((prev) => [data, ...prev]);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create habit';
        setError(message);
        console.error('Error creating habit:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  const fetchHabitLogs = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.habits.habitLogs);
      const safeData = toArray(data).map((log: any) => ({
        ...log,
        completed: log.completed ?? log.is_completed ?? false,
        log_date: log.log_date ?? log.date ?? log.logDate,
      }));
      setHabitLogs(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch habit logs';
      setError(message);
      console.error('Error fetching habit logs:', err);
      setHabitLogs([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const createHabitLog = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.habits.habitLogs, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setHabitLogs((prev) => [data, ...prev]);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create habit log';
        setError(message);
        console.error('Error creating habit log:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  return {
    habitTemplates,
    habits,
    habitLogs,
    isLoading,
    error,
    fetchHabitTemplates,
    fetchHabits,
    createHabit,
    fetchHabitLogs,
    createHabitLog,
  };
};
