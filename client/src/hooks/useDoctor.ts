import { useState, useCallback } from 'react';
import { useApi } from '@/hooks/useApi';
import { API_ENDPOINTS } from '@/lib/api-config';

export const useDoctor = () => {
  const { apiRequest } = useApi();
  const [consultations, setConsultations] = useState<any[]>([]);
  const [fitnessPlans, setFitnessPlans] = useState<any[]>([]);
  const [workoutLogs, setWorkoutLogs] = useState<any[]>([]);
  const [habitTemplates, setHabitTemplates] = useState<any[]>([]);
  const [habits, setHabits] = useState<any[]>([]);
  const [habitLogs, setHabitLogs] = useState<any[]>([]);
  const [vitalTypes, setVitalTypes] = useState<any[]>([]);
  const [vitalLogs, setVitalLogs] = useState<any[]>([]);
  const [meditationPlans, setMeditationPlans] = useState<any[]>([]);
  const [meditationSessions, setMeditationSessions] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<any[]>([]);
  const [meals, setMeals] = useState<any[]>([]);
  const [mealLogs, setMealLogs] = useState<any[]>([]);
  const [calorieEntries, setCalorieEntries] = useState<any[]>([]);
  const [resources, setResources] = useState<any[]>([]);
  const [patientVitals, setPatientVitals] = useState<any[]>([]);
  const [patientConfig, setPatientConfig] = useState<any | null>(null);
  const [patientDetails, setPatientDetails] = useState<any | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchList = useCallback(
    async (endpoint: string, setter: (data: any[]) => void) => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await apiRequest(endpoint, { requiresAuth: true });
        const safe = Array.isArray(data)
          ? data
          : Array.isArray((data as any)?.results)
            ? (data as any).results
            : Array.isArray((data as any)?.data)
              ? (data as any).data
              : [];
        setter(safe);
        return safe;
      } catch (e: any) {
        setError(e?.message || 'Failed to load');
        setter([]);
        return [];
      } finally {
        setIsLoading(false);
      }
    },
    [apiRequest]
  );

  const fetchConsultations = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.consultations.list, setConsultations), [fetchList]);
  const fetchFitnessPlans = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.fitness.plans, setFitnessPlans), [fetchList]);
  const fetchWorkoutLogs = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.fitness.workoutLogsList, setWorkoutLogs), [fetchList]);
  const fetchHabitTemplates = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.habits.habitTemplates, setHabitTemplates), [fetchList]);
  const fetchHabits = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.habits.habits, setHabits), [fetchList]);
  const fetchHabitLogs = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.habits.habitLogs, setHabitLogs), [fetchList]);
  const fetchVitalTypes = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.health.vitalTypes, setVitalTypes), [fetchList]);
  const fetchVitalLogs = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.health.vitalLogs, setVitalLogs), [fetchList]);
  const fetchMeditationPlans = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.meditation.plans, setMeditationPlans), [fetchList]);
  const fetchMeditationSessions = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.meditation.sessionList, setMeditationSessions), [fetchList]);
  const fetchMetrics = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.metrics.metricsList, setMetrics), [fetchList]);
  const fetchMeals = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.nutrition.meals, setMeals), [fetchList]);
  const fetchMealLogs = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.nutrition.mealLogsList, setMealLogs), [fetchList]);
  const fetchCalorieEntries = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.nutrition.calorieEntry, setCalorieEntries), [fetchList]);
  const fetchResources = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.resources.list, setResources), [fetchList]);
  const fetchPatientVitals = useCallback(() => fetchList(API_ENDPOINTS.adminDoctor.patients.vitals, setPatientVitals), [fetchList]);

  const fetchPatientConfig = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await apiRequest(API_ENDPOINTS.adminDoctor.patients.config, { requiresAuth: true });
      const normalized = (data as any)?.data || data;
      setPatientConfig(normalized);
      return normalized;
    } catch (e: any) {
      setError(e?.message || 'Failed to load patient config');
      setPatientConfig(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest]);

  const fetchPatientDetails = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await apiRequest(API_ENDPOINTS.adminDoctor.patients.details, { requiresAuth: true });
      setPatientDetails((data as any)?.data || data);
      return (data as any)?.data || data;
    } catch (e: any) {
      setError(e?.message || 'Failed to load patient details');
      setPatientDetails(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest]);

  return {
    consultations,
    fitnessPlans,
    workoutLogs,
    habitTemplates,
    habits,
    habitLogs,
    vitalTypes,
    vitalLogs,
    meditationPlans,
    meditationSessions,
    metrics,
    meals,
    mealLogs,
    calorieEntries,
    resources,
    patientVitals,
    patientConfig,
    patientDetails,
    isLoading,
    error,
    fetchConsultations,
    fetchFitnessPlans,
    fetchWorkoutLogs,
    fetchHabitTemplates,
    fetchHabits,
    fetchHabitLogs,
    fetchVitalTypes,
    fetchVitalLogs,
    fetchMeditationPlans,
    fetchMeditationSessions,
    fetchMetrics,
    fetchMeals,
    fetchMealLogs,
    fetchCalorieEntries,
    fetchResources,
    fetchPatientVitals,
    fetchPatientConfig,
    fetchPatientDetails,
  };
};
