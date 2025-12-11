import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApi } from './useApi';
import { API_ENDPOINTS } from '@/lib/api-config';

export const useAdmin = () => {
  const { token } = useAuth();
  const { apiRequest } = useApi();
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ensureToken = useCallback(() => {
    if (!token) {
      setError('No authentication token');
      return false;
    }
    return true;
  }, [token]);

  const fetchUsers = useCallback(async () => {
    if (!ensureToken()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiRequest(API_ENDPOINTS.admin.userList);
      const safeData = Array.isArray(data) ? data : [];
      setUsers(safeData);
      return safeData;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch users';
      setError(message);
      console.error('Error fetching users:', err);
      setUsers([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [apiRequest, ensureToken]);

  const deleteUser = useCallback(
    async (userId: number) => {
      if (!ensureToken()) return false;

      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(API_ENDPOINTS.admin.deleteUser(userId), {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const errorMessage = await response.json().catch(() => ({ message: 'Failed to delete user' }));
          throw new Error(errorMessage.message || 'Failed to delete user');
        }

        setUsers((prev) => prev.filter((user) => user.id !== userId));
        return true;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete user';
        setError(message);
        console.error('Error deleting user:', err);
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [ensureToken, token]
  );

  return {
    users,
    isLoading,
    error,
    fetchUsers,
    deleteUser,
  };
};

