import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { ApiResponse, DashboardSummary } from '../types';

export const useDashboardSummary = () => {
  return useQuery({
    queryKey: ['dashboard', 'summary'],
    queryFn: async () => {
      const response = await api.get<ApiResponse<DashboardSummary>>('/dashboard/summary');
      return response.data;
    },
  });
};
