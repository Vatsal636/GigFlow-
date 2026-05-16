import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Mail, Calendar, Tag, Clock, Eye } from 'lucide-react';
import { Lead, LeadPriority } from '../../types';
import Badge from '../ui/Badge';
import { useNavigate } from 'react-router-dom';

interface KanbanCardProps {
  lead: Lead;
}

const KanbanCard: React.FC<KanbanCardProps> = ({ lead }) => {
  const navigate = useNavigate();
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: lead._id,
    data: { lead },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    zIndex: isDragging ? 50 : undefined,
    opacity: isDragging ? 0.5 : 1,
  };

  const getPriorityVariant = (priority: LeadPriority) => {
    switch (priority) {
      case LeadPriority.HIGH: return 'error';
      case LeadPriority.MEDIUM: return 'warning';
      case LeadPriority.LOW: return 'info';
      default: return 'neutral';
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`group relative bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing ${isDragging ? 'ring-2 ring-primary-500 ring-offset-2' : ''}`}
    >
      <div className="flex justify-between items-start mb-3">
        <h4 className="font-bold text-slate-900 text-sm truncate pr-6">{lead.name}</h4>
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/dashboard/leads/${lead._id}`);
          }}
          className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-primary-600 transition-colors"
          title="View Details"
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center text-xs text-slate-500">
          <Mail className="h-3 w-3 mr-2 shrink-0" />
          <span className="truncate">{lead.email}</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3">
          <Badge variant={getPriorityVariant(lead.priority)} className="text-[10px] uppercase">
            {lead.priority}
          </Badge>
          <Badge 
            variant={lead.leadTemperature === 'Hot' ? 'hot' : lead.leadTemperature === 'Warm' ? 'warm' : 'cold'} 
            className="text-[10px] uppercase"
          >
            {lead.leadTemperature} · {lead.leadScore}
          </Badge>
          <Badge variant="neutral" className="text-[10px]">
            <Tag className="h-2.5 w-2.5 mr-1" />
            {lead.source}
          </Badge>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-50 mt-3">
          <div className="flex items-center text-[10px] text-slate-400 font-medium">
            <Clock className="h-3 w-3 mr-1" />
            {new Date(lead.createdAt).toLocaleDateString()}
          </div>
          {lead.nextFollowUpAt && (
            <div className="flex items-center text-[10px] text-amber-600 font-bold">
              <Calendar className="h-3 w-3 mr-1" />
              {new Date(lead.nextFollowUpAt).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KanbanCard;
