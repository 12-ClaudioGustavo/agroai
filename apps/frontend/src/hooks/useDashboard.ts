import { useQuery } from '@tanstack/react-query';

export function useDashboard() {
  const token = localStorage.getItem('accessToken');

  const getStats = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const response = await fetch('/api/dashboard/stats', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch stats');
      }

      return response.json();
    },
    enabled: !!token,
  });

  return { getStats };
}
