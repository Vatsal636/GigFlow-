import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { Lead, LeadStatus } from '../../types';
import KanbanCard from './KanbanCard';
import { Users } from 'lucide-react';

interface KanbanColumnProps {
  status: LeadStatus;
  leads: Lead[];
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ status, leads }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  const getStatusColor = (status: LeadStatus) => {
    switch (status) {
      case LeadStatus.NEW: return 'bg-indigo-500';
      case LeadStatus.CONTACTED: return 'bg-amber-500';
      case LeadStatus.QUALIFIED: return 'bg-emerald-500';
      case LeadStatus.LOST: return 'bg-rose-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="flex flex-col h-full min-w-[300px] w-full max-w-[350px]">
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <div className={`h-2 w-2 rounded-full ${getStatusColor(status)} shadow-sm`} />
          <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">{status}</h3>
          <span className="flex items-center justify-center h-5 w-5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 border border-slate-200">
            {leads.length}
          </span>
        </div>
      </div>

      <div
        ref={setNodeRef}
        className={`flex-1 overflow-y-auto min-h-[500px] rounded-2xl p-3 transition-colors duration-200 space-y-3 scrollbar-hide ${
          isOver ? 'bg-slate-200/50 ring-2 ring-primary-500/20 ring-inset' : 'bg-slate-100/40'
        }`}
      >
        {leads.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center px-4">
            <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-slate-300 shadow-sm mb-3">
              <Users className="h-5 w-5" />
            </div>
            <p className="text-xs font-medium text-slate-400">No leads in {status}</p>
          </div>
        ) : (
          leads.map((lead) => (
            <KanbanCard key={lead._id} lead={lead} />
          ))
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;
