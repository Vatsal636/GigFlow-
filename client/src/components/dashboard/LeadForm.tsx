import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/axios';
import { Lead, LeadStatus, LeadSource, LeadPriority } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';

const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  status: z.nativeEnum(LeadStatus),
  source: z.nativeEnum(LeadSource),
  priority: z.nativeEnum(LeadPriority),
  nextFollowUpAt: z.string().optional().or(z.literal('')),
});

type LeadFormValues = z.infer<typeof leadSchema>;

interface LeadFormProps {
  initialData?: Lead;
  onSuccess: () => void;
  onCancel: () => void;
}

const LeadForm: React.FC<LeadFormProps> = ({ initialData, onSuccess, onCancel }) => {
  const queryClient = useQueryClient();
  const isEditing = !!initialData;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: initialData ? {
      ...initialData,
      nextFollowUpAt: initialData.nextFollowUpAt ? new Date(initialData.nextFollowUpAt).toISOString().slice(0, 16) : '',
    } : {
      status: LeadStatus.NEW,
      source: LeadSource.WEBSITE,
      priority: LeadPriority.MEDIUM,
      nextFollowUpAt: '',
    },
  });

  const mutation = useMutation({
    mutationFn: (data: LeadFormValues) => {
      if (isEditing) {
        return api.patch(`/leads/${initialData._id}`, data);
      }
      return api.post('/leads', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      toast.success(`Lead ${isEditing ? 'updated' : 'created'} successfully`);
      onSuccess();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || `Failed to ${isEditing ? 'update' : 'create'} lead`);
    },
  });

  const onSubmit = (data: LeadFormValues) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Full Name"
            {...register('name')}
            error={errors.name?.message}
            placeholder="e.g. John Doe"
          />
        </div>
        <div className="sm:col-span-2">
          <Input
            label="Email Address"
            type="email"
            {...register('email')}
            error={errors.email?.message}
            placeholder="e.g. john@example.com"
          />
        </div>
        
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Status</label>
          <select
            className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
            {...register('status')}
          >
            {Object.values(LeadStatus).map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
          {errors.status && <p className="text-xs font-medium text-red-500">{errors.status.message}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Source</label>
          <select
            className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
            {...register('source')}
          >
            {Object.values(LeadSource).map((source) => (
              <option key={source} value={source}>{source}</option>
            ))}
          </select>
          {errors.source && <p className="text-xs font-medium text-red-500">{errors.source.message}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Priority</label>
          <select
            className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
            {...register('priority')}
          >
            {Object.values(LeadPriority).map((priority) => (
              <option key={priority} value={priority}>{priority}</option>
            ))}
          </select>
          {errors.priority && <p className="text-xs font-medium text-red-500">{errors.priority.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <Input
            label="Next Follow-up"
            type="datetime-local"
            {...register('nextFollowUpAt')}
            error={errors.nextFollowUpAt?.message}
          />
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 pt-6 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="w-full sm:w-auto"
          isLoading={mutation.isPending}
        >
          {isEditing ? 'Save Changes' : 'Create Lead'}
        </Button>
      </div>
    </form>
  );
};

export default LeadForm;
