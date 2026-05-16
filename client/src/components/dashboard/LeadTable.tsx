import React from 'react';
import { Eye, Edit2, Trash2, User, Mail, Calendar, Tag } from 'lucide-react';
import { Lead, LeadStatus, UserRole } from '../../types';
import Button from '../ui/Button';
import RoleGuard from '../auth/RoleGuard';
import Badge from '../ui/Badge';

interface LeadTableProps {
  leads: Lead[];
  onView: (lead: Lead) => void;
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
}

const LeadTable: React.FC<LeadTableProps> = ({
  leads,
  onView,
  onEdit,
  onDelete,
  isLoading,
}) => {
  const getStatusVariant = (status: LeadStatus) => {
    switch (status) {
      case LeadStatus.NEW: return 'info';
      case LeadStatus.CONTACTED: return 'warning';
      case LeadStatus.QUALIFIED: return 'success';
      case LeadStatus.LOST: return 'error';
      default: return 'neutral';
    }
  };

  const getPriorityVariant = (priority: string) => {
    switch (priority) {
      case 'High': return 'error';
      case 'Medium': return 'warning';
      case 'Low': return 'info';
      default: return 'neutral';
    }
  };

  const getTemperatureVariant = (temp: string) => {
    switch (temp) {
      case 'Hot': return 'hot';
      case 'Warm': return 'warm';
      case 'Cold': return 'cold';
      default: return 'neutral';
    }
  };

  const SkeletonRow = () => (
    <tr className="animate-pulse border-b border-slate-100 last:border-0">
      <td className="px-6 py-4"><div className="h-4 w-32 rounded bg-slate-100" /></td>
      <td className="px-6 py-4"><div className="h-4 w-40 rounded bg-slate-100" /></td>
      <td className="px-6 py-4"><div className="h-6 w-20 rounded-full bg-slate-100" /></td>
      <td className="px-6 py-4"><div className="h-6 w-20 rounded-full bg-slate-100" /></td>
      <td className="px-6 py-4 text-center"><div className="mx-auto h-4 w-12 rounded bg-slate-100" /></td>
      <td className="px-6 py-4"><div className="h-4 w-24 rounded bg-slate-100" /></td>
      <td className="px-6 py-4"><div className="h-4 w-24 rounded bg-slate-100" /></td>
      <td className="px-6 py-4 text-right"><div className="ml-auto h-8 w-24 rounded bg-slate-100" /></td>
    </tr>
  );

  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-900">Name</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Email</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Priority</th>
              <th className="px-6 py-4 font-semibold text-slate-900 text-center">Score</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Source</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Created At</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}
          </tbody>
        </table>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <div className="mb-4 rounded-full bg-slate-50 p-4 text-slate-400">
          <User className="h-10 w-10" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">No leads found</h3>
        <p className="mt-1 text-sm text-slate-500 max-w-xs">
          Try adjusting your filters or search terms to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft lg:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-900">Name</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Email</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Priority</th>
              <th className="px-6 py-4 font-semibold text-slate-900 text-center">Score</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Source</th>
              <th className="px-6 py-4 font-semibold text-slate-900">Created At</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {leads.map((lead) => (
              <tr 
                key={lead._id} 
                className="hover:bg-slate-50/50 transition-colors"
              >
                <td className="whitespace-nowrap px-6 py-4 font-bold text-slate-900">
                  {lead.name}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                  {lead.email}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <Badge variant={getStatusVariant(lead.status)}>
                    {lead.status}
                  </Badge>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <Badge variant={getPriorityVariant(lead.priority)} className="uppercase text-[10px]">
                    {lead.priority}
                  </Badge>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-center">
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-slate-900">{lead.leadScore}</span>
                    <Badge variant={getTemperatureVariant(lead.leadTemperature)} className="text-[10px] px-1.5 py-0 mt-0.5">
                      {lead.leadTemperature}
                    </Badge>
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                  {lead.source}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                  {new Date(lead.createdAt).toLocaleDateString()}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => onView(lead)} className="hover:text-primary-600">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => onEdit(lead)} className="hover:text-indigo-600">
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <RoleGuard allowedRoles={[UserRole.ADMIN]}>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => onDelete(lead._id)}
                        className="hover:text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </RoleGuard>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List */}
      <div className="grid gap-4 lg:hidden">
        {leads.map((lead) => (
          <div key={lead._id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900">{lead.name}</h3>
                <div className="flex items-center text-xs text-slate-500 mt-1">
                  <Mail className="h-3 w-3 mr-1" />
                  {lead.email}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-900">{lead.leadScore}</span>
                  <Badge variant={getTemperatureVariant(lead.leadTemperature)} className="text-[10px]">
                    {lead.leadTemperature}
                  </Badge>
                </div>
                <div className="flex gap-1">
                  <Badge variant={getStatusVariant(lead.status)} className="scale-90 origin-right">
                    {lead.status}
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-2 border-t border-slate-50">
              <div className="flex gap-4">
                <div className="flex items-center text-xs text-slate-500">
                  <Tag className="h-3 w-3 mr-1" />
                  {lead.source}
                </div>
                <div className="flex items-center text-xs text-slate-500">
                  <Calendar className="h-3 w-3 mr-1" />
                  {new Date(lead.createdAt).toLocaleDateString()}
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => onView(lead)} className="h-8 w-8 hover:text-primary-600 hover:bg-primary-50">
                  <Eye className="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => onEdit(lead)} className="h-8 w-8 hover:text-indigo-600 hover:bg-indigo-50">
                  <Edit2 className="h-3.5 w-3.5" />
                </Button>
                <RoleGuard allowedRoles={[UserRole.ADMIN]}>
                  <Button variant="ghost" size="icon" onClick={() => onDelete(lead._id)} className="h-8 w-8 text-red-500 hover:bg-red-50">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </RoleGuard>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default LeadTable;
