import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApi } from './useApi';
import { API_ENDPOINTS } from '@/lib/api-config';

export const useHealth = () => {
  const { token } = useAuth();
  const { apiRequest } = useApi();
  const [vitalTypes, setVitalTypes] = useState<any[]>([]);
  const [vitalLogs, setVitalLogs] = useState<any[]>([]);
  const [healthMetrics, setHealthMetrics] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // normalize various response shapes into an array
  const toArray = (payload: any): any[] => {
    if (Array.isArray(payload)) return payload;
    if (!payload || typeof payload !== 'object') return [];
    const candidates = [
      (payload as any).data,
      (payload as any).results,
      (payload as any).items,
      (payload as any).logs,
      (payload as any).records,
    ];
    for (const candidate of candidates) {
      if (Array.isArray(candidate)) return candidate;
    }
    const values = Object.values(payload);
    const firstArray = values.find((v) => Array.isArray(v));
    if (Array.isArray(firstArray)) return firstArray as any[];
    return Array.isArray(values) ? values : [];
  };

  // normalize a single vital record for consistent UI consumption
  const normalizeVital = (v: any) => ({
    ...v,
    type: v.type ?? v.vital_type ?? v.name ?? v.title,
    value: v.value ?? v.reading ?? v.measure ?? v.result,
    recorded_at: v.recorded_at ?? v.recordedAt ?? v.log_date ?? v.date ?? v.created_at,
  });

  const ensureToken = useCallback(() => {
    if (!token) {
      setError('No authentication token');
      return false;
    }
    return true;
  }, [token]);

  const fetchVitalTypes = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.health.vitalTypes);
      const safeData = Array.isArray(data) ? data : [];
      setVitalTypes(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch vital types';
      setError(message);
      console.error('Error fetching vital types:', err);
      setVitalTypes([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const fetchVitalLogs = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      // Prefer patient vitals endpoint; fallback to metrics list if needed
      const data = await apiRequest(
        API_ENDPOINTS.health.vitalLogs || API_ENDPOINTS.health.metricsList
      );
      const safeData = toArray(data).map(normalizeVital);
      setVitalLogs(safeData);
      setHealthMetrics(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch vital logs';
      setError(message);
      console.error('Error fetching vital logs:', err);
      setVitalLogs([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  // Explicit fetcher for health metrics (alias to fetchVitalLogs for clarity)
  const fetchHealthMetrics = useCallback(async () => {
    return fetchVitalLogs();
  }, [fetchVitalLogs]);

  const createVitalLog = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        // Use new metrics log endpoint; fallback to legacy vitalLogs if needed
        const data = await apiRequest(API_ENDPOINTS.health.metricsLog || API_ENDPOINTS.health.vitalLogs, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        const normalized = normalizeVital(data);
        setVitalLogs((prev) => [normalized, ...prev]);
        setHealthMetrics((prev) => [normalized, ...prev]);
        return normalized;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create vital log';
        setError(message);
        console.error('Error creating vital log:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  return {
    vitalTypes,
    vitalLogs,
    healthMetrics,
    isLoading,
    error,
    fetchVitalTypes,
    fetchVitalLogs,
    fetchHealthMetrics,
    createVitalLog,
  };
};
