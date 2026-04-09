import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

interface AnalysisCreate {
  imageUrl: string;
  cropType: 'CORN' | 'CASSAVA' | 'COFFEE';
  latitude?: number;
  longitude?: number;
}

export function useAnalysis() {
  const queryClient = useQueryClient();
  const token = localStorage.getItem('accessToken');

  const createAnalysis = useMutation({
    mutationFn: async (data: AnalysisCreate) => {
      const response = await fetch('/api/analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to create analysis');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['analyses'] });
    },
  });

  const getAnalyses = useQuery({
    queryKey: ['analyses'],
    queryFn: async () => {
      const response = await fetch('/api/analysis', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch analyses');
      }

      return response.json();
    },
    enabled: !!token,
  });

  return { createAnalysis, getAnalyses };
}
