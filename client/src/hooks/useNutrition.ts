import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApi } from './useApi';
import { API_ENDPOINTS } from '@/lib/api-config';

export const useNutrition = () => {
  const { token } = useAuth();
  const { apiRequest } = useApi();
  const [meals, setMeals] = useState<any[]>([]);
  const [mealLogs, setMealLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ensureToken = useCallback(() => {
    if (!token) {
      setError('No authentication token');
      return false;
    }
    return true;
  }, [token]);

  const fetchMeals = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.nutrition.meals);
      const safeData = Array.isArray(data) ? data : [];
      setMeals(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch meals';
      setError(message);
      console.error('Error fetching meals:', err);
      setMeals([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const fetchMealDetail = useCallback(
    async (id: number) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.nutrition.mealDetail(id));
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch meal detail';
        setError(message);
        console.error('Error fetching meal detail:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  const fetchMealLogs = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.nutrition.mealLogsList);
      // normalize various shapes from backend
      const payload = (data as any)?.data ?? data;
      const candidates = [
        payload,
        (payload as any)?.results,
        (payload as any)?.logs,
        (payload as any)?.items,
        (payload as any)?.data,
        (payload as any)?.mealLogs,
        (payload as any)?.meal_logs,
      ];
      const firstArray =
        candidates.find((c) => Array.isArray(c)) ||
        Object.values(payload || {}).find((v) => Array.isArray(v));
      const safeData = Array.isArray(firstArray)
        ? firstArray
        : Array.isArray(payload)
          ? payload
          : [];
      setMealLogs(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch meal logs';
      setError(message);
      console.error('Error fetching meal logs:', err);
      setMealLogs([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const createMealLog = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.nutrition.mealLogs, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setMealLogs((prev) => [data, ...prev]);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create meal log';
        setError(message);
        console.error('Error creating meal log:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  const addCalorieEntry = useCallback(
    async (payload: any) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.nutrition.calorieEntry, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to add calorie entry';
        setError(message);
        console.error('Error adding calorie entry:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  const addFoodToMealPlan = useCallback(
    async (mealPlanId: number, payload: any = {}) => {
      if (!ensureToken()) return null;

      setIsLoading(true);
      setError(null);

      try {
        const data = await apiRequest(API_ENDPOINTS.nutrition.addFoodToMealPlan(mealPlanId), {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to add food to meal plan';
        setError(message);
        console.error('Error adding food to meal plan:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest, ensureToken]
  );

  return {
    meals,
    mealLogs,
    isLoading,
    error,
    fetchMeals,
    fetchMealDetail,
    fetchMealLogs,
    createMealLog,
    addCalorieEntry,
    addFoodToMealPlan,
  };
};
