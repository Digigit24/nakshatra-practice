import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApi } from './useApi';
import { API_ENDPOINTS } from '@/lib/api-config';

export const usePatients = () => {
  const { token } = useAuth();
  const { apiRequest } = useApi();
  const [profile, setProfile] = useState<any | null>(null);
  const [templates, setTemplates] = useState<any[]>([]);
  const [config, setConfig] = useState<any | null>(null);
  const [vitals, setVitals] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ensureToken = useCallback(() => {
    if (!token) {
      setError('No authentication token');
      return false;
    }
    return true;
  }, [token]);

  const fetchProfile = useCallback(async () => {
    if (!ensureToken()) return null;

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.patients.me);
      const normalized = (data as any)?.patient || data;
      setProfile(normalized);
      return normalized;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch patient profile';
      setError(message);
      console.error('Error fetching patient profile:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const fetchTemplates = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.patients.templates);
      const safeData = Array.isArray(data) ? data : [];
      setTemplates(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch patient templates';
      setError(message);
      console.error('Error fetching patient templates:', err);
      setTemplates([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const fetchConfig = useCallback(async () => {
    if (!ensureToken()) return null;

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.patients.config);
      const normalized = (data as any)?.config || data;
      setConfig(normalized);
      return normalized;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch patient config';
      setError(message);
      console.error('Error fetching patient config:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const updateConfig = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.patients.config, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setConfig(data);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update patient config';
        setError(message);
        console.error('Error updating patient config:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  const fetchVitals = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.patients.vitals);
      const safeData = Array.isArray(data)
        ? data
        : Array.isArray((data as any)?.data)
          ? (data as any).data
          : Array.isArray((data as any)?.results)
            ? (data as any).results
            : Array.isArray((data as any)?.vitals)
              ? (data as any).vitals
              : [];
      setVitals(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch vitals';
      setError(message);
      console.error('Error fetching vitals:', err);
      setVitals([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const addVital = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.patients.vitals, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setVitals((prev) => [data, ...prev]);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to add vital';
        setError(message);
        console.error('Error adding vital:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  return {
    profile,
    templates,
    config,
    vitals,
    isLoading,
    error,
    fetchProfile,
    fetchTemplates,
    fetchConfig,
    updateConfig,
    fetchVitals,
    addVital,
  };
};
