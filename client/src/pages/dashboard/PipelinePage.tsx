import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { RefreshCcw } from 'lucide-react';
import api from '../../api/axios';
import { Lead, LeadStatus, type ApiResponse } from '../../types';
import KanbanBoard from '../../components/pipeline/KanbanBoard';
import Button from '../../components/ui/Button';

const PipelinePage: React.FC = () => {
  const queryClient = useQueryClient();

  // Fetch leads with a high limit for the pipeline view
  const { data, isLoading, refetch, isRefetching } = useQuery<ApiResponse<Lead[]>>({
    queryKey: ['leads', 'pipeline'],
    queryFn: async () => {
      const response = await api.get('/leads', {
        params: { limit: 1000 } // Get all leads for the board
      });
      return response.data;
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ leadId, status }: { leadId: string; status: LeadStatus }) => {
      const response = await api.patch(`/leads/${leadId}`, { status });
      return response.data;
    },
    onMutate: async ({ leadId, status }) => {
      // Cancel any outgoing refetches (so they don't overwrite our optimistic update)
      await queryClient.cancelQueries({ queryKey: ['leads', 'pipeline'] });

      // Snapshot the previous value
      const previousLeads = queryClient.getQueryData<ApiResponse<Lead[]>>(['leads', 'pipeline']);

      // Optimistically update to the new value
      if (previousLeads) {
        queryClient.setQueryData(['leads', 'pipeline'], {
          ...previousLeads,
          data: previousLeads.data.map((lead) =>
            lead._id === leadId ? { ...lead, status } : lead
          ),
        });
      }

      return { previousLeads };
    },
    onError: (_err, _variables, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousLeads) {
        queryClient.setQueryData(['leads', 'pipeline'], context.previousLeads);
      }
      toast.error('Failed to update lead status');
    },
    onSuccess: () => {
      toast.success('Lead status updated');
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-summary'] });
    },
    onSettled: () => {
      // Always refetch after error or success to ensure we're in sync with the server
      queryClient.invalidateQueries({ queryKey: ['leads', 'pipeline'] });
    },
  });

  const handleStatusChange = (leadId: string, newStatus: LeadStatus) => {
    updateStatusMutation.mutate({ leadId, status: newStatus });
  };

  return (
    <div className="space-y-8 h-full">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Sales Pipeline</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and track your leads through the sales stages.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => refetch()} 
            isLoading={isRefetching}
            className="h-10"
          >
            <RefreshCcw className={`h-4 w-4 mr-2 ${isRefetching ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="min-w-[300px] w-full max-w-[350px] animate-pulse">
              <div className="h-4 w-24 bg-slate-100 rounded mb-4" />
              <div className="h-[500px] bg-slate-50 rounded-2xl" />
            </div>
          ))}
        </div>
      ) : (
        <KanbanBoard 
          leads={data?.data || []} 
          onStatusChange={handleStatusChange} 
        />
      )}
    </div>
  );
};

export default PipelinePage;
