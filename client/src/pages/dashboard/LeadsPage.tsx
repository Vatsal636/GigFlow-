import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, Target, UserCheck, XCircle } from 'lucide-react';
import api from '../../api/axios';
import { Lead, LeadStatus, type ApiResponse } from '../../types';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import LeadTable from '../../components/dashboard/LeadTable';
import LeadFilters from '../../components/dashboard/LeadFilters';
import LeadForm from '../../components/dashboard/LeadForm';
import Card from '../../components/ui/Card';

const LeadsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const [filters, setFilters] = useState({
    status: '',
    source: '',
    search: '',
    sort: 'latest',
    page: 1,
  });

  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);

  // Simple debounce
  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 500);
    return () => clearTimeout(handler);
  }, [filters.search]);

  // Fetch leads
  const { data, isLoading } = useQuery({
    queryKey: ['leads', { ...filters, search: debouncedSearch }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.source) params.append('source', filters.source);
      if (debouncedSearch) params.append('search', debouncedSearch);
      if (filters.sort) params.append('sort', filters.sort);
      params.append('page', filters.page.toString());

      const response = await api.get<ApiResponse<Lead[]>>(`/leads?${params.toString()}`);
      return response.data;
    },
  });

  // Export CSV
  const handleExport = async () => {
    setIsExporting(true);
    try {
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.source) params.append('source', filters.source);
      if (debouncedSearch) params.append('search', debouncedSearch);
      
      const response = await api.get(`/leads/export/csv?${params.toString()}`, {
        responseType: 'blob',
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `leads-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('Leads exported successfully');
    } catch (error) {
      toast.error('Failed to export leads');
    } finally {
      setIsExporting(false);
    }
  };

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/leads/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      toast.success('Lead deleted successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete lead');
    },
  });

  const handleFilterChange = (name: string, value: string) => {
    setFilters((prev) => ({ ...prev, [name]: value, page: 1 }));
  };

  const handleReset = () => {
    setFilters({
      status: '',
      source: '',
      search: '',
      sort: 'latest',
      page: 1,
    });
  };

  // Stats calculation
  const stats = useMemo(() => {
    const leads = data?.data || [];
    return [
      { label: 'Total Leads', value: data?.pagination?.total || 0, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
      { label: 'New Leads', value: leads.filter(l => l.status === LeadStatus.NEW).length, icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
      { label: 'Qualified', value: leads.filter(l => l.status === LeadStatus.QUALIFIED).length, icon: UserCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
      { label: 'Lost', value: leads.filter(l => l.status === LeadStatus.LOST).length, icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
    ];
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Leads Dashboard</h2>
          <p className="text-sm text-slate-500">Manage and track your sales opportunities</p>
        </div>
        <Button onClick={() => { setEditingLead(null); setIsModalOpen(true); }} className="shadow-lg shadow-primary-500/20">
          <Plus className="mr-2 h-4 w-4" />
          Create New Lead
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-0 border-none shadow-soft">
            <div className="flex items-center gap-4 p-5">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <LeadFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleReset}
        onExport={handleExport}
        isExporting={isExporting}
      />

      <LeadTable
        leads={data?.data || []}
        isLoading={isLoading}
        onView={(lead) => navigate(`/dashboard/leads/${lead._id}`)}
        onEdit={(lead) => { setEditingLead(lead); setIsModalOpen(true); }}
        onDelete={(id) => { if (window.confirm('Are you sure you want to delete this lead?')) deleteMutation.mutate(id); }}
      />

      {/* Pagination */}
      {data?.pagination && data.pagination.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-3 sm:px-6 rounded-xl mt-6 shadow-sm">
          <div className="flex flex-1 justify-between sm:hidden">
            <Button
              variant="outline"
              disabled={!data.pagination.hasPrevPage}
              onClick={() => handleFilterChange('page', (filters.page - 1).toString())}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              disabled={!data.pagination.hasNextPage}
              onClick={() => handleFilterChange('page', (filters.page + 1).toString())}
            >
              Next
            </Button>
          </div>
          <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-700">
                Showing <span className="font-medium">{(filters.page - 1) * 10 + 1}</span> to{' '}
                <span className="font-medium">
                  {Math.min(filters.page * 10, data.pagination.total)}
                </span>{' '}
                of <span className="font-medium">{data.pagination.total}</span> leads
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={!data.pagination.hasPrevPage}
                onClick={() => handleFilterChange('page', (filters.page - 1).toString())}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={!data.pagination.hasNextPage}
                onClick={() => handleFilterChange('page', (filters.page + 1).toString())}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingLead ? 'Edit Lead' : 'Create New Lead'}
        size="md"
      >
        <LeadForm
          initialData={editingLead || undefined}
          onSuccess={() => setIsModalOpen(false)}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default LeadsPage;
