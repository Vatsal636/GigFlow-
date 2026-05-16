import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import { ApiResponse, Lead, LeadNote, ActivityLog } from '../types';
import toast from 'react-hot-toast';

export const useLead = (id: string) => {
  return useQuery({
    queryKey: ['leads', id],
    queryFn: async () => {
      const response = await api.get<ApiResponse<Lead>>(`/leads/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useLeadNotes = (leadId: string) => {
  return useQuery({
    queryKey: ['leads', leadId, 'notes'],
    queryFn: async () => {
      const response = await api.get<ApiResponse<LeadNote[]>>(`/leads/${leadId}/notes`);
      return response.data;
    },
    enabled: !!leadId,
  });
};

export const useCreateLeadNote = (leadId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (content: string) => {
      const response = await api.post<ApiResponse<LeadNote>>(`/leads/${leadId}/notes`, { content });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads', leadId, 'notes'] });
      queryClient.invalidateQueries({ queryKey: ['leads', leadId, 'activity'] });
      toast.success('Note added successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to add note');
    },
  });
};

export const useDeleteLeadNote = (leadId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (noteId: string) => {
      const response = await api.delete<ApiResponse<null>>(`/leads/${leadId}/notes/${noteId}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads', leadId, 'notes'] });
      queryClient.invalidateQueries({ queryKey: ['leads', leadId, 'activity'] });
      toast.success('Note deleted successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete note');
    },
  });
};

export const useLeadActivity = (leadId: string) => {
  return useQuery({
    queryKey: ['leads', leadId, 'activity'],
    queryFn: async () => {
      const response = await api.get<ApiResponse<ActivityLog[]>>(`/leads/${leadId}/activity`);
      return response.data;
    },
    enabled: !!leadId,
  });
};
