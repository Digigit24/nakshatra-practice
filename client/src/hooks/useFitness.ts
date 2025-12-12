import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApi } from './useApi';
import { API_ENDPOINTS } from '@/lib/api-config';

export const useFitness = () => {
  const { token } = useAuth();
  const { apiRequest } = useApi();
  const [plans, setPlans] = useState<any[]>([]);
  const [workoutLogs, setWorkoutLogs] = useState<any[]>([]);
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
      const data = await apiRequest(API_ENDPOINTS.fitness.plans);
      const safeData = Array.isArray(data) ? data : [];
      setPlans(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch fitness plans';
      setError(message);
      console.error('Error fetching fitness plans:', err);
      setPlans([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const fetchPlanDetail = useCallback(
    async (id: number) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.fitness.planDetail(id));
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch plan detail';
        setError(message);
        console.error('Error fetching plan detail:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  const fetchWorkoutLogs = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.fitness.workoutLogsList);
      const payload = (data as any)?.data ?? data;
      const candidates = [
        payload,
        (payload as any)?.results,
        (payload as any)?.logs,
        (payload as any)?.items,
        (payload as any)?.workout_logs,
        (payload as any)?.workoutLogs,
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
      setWorkoutLogs(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch workout logs';
      setError(message);
      console.error('Error fetching workout logs:', err);
      setWorkoutLogs([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const createWorkoutLog = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.fitness.workoutLogs, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setWorkoutLogs((prev) => [data, ...prev]);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create workout log';
        setError(message);
        console.error('Error creating workout log:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  const createExercise = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.fitness.exerciseCreate, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create exercise';
        setError(message);
        console.error('Error creating exercise:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  return {
    plans,
    workoutLogs,
    isLoading,
    error,
    fetchPlans,
    fetchPlanDetail,
    fetchWorkoutLogs,
    createWorkoutLog,
    createExercise,
  };
};
