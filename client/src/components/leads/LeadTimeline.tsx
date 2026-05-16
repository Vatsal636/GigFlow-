import React from 'react';
import { 
  UserPlus, 
  RefreshCw, 
  MessageSquare, 
  Trash2, 
  AlertCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useLeadActivity } from '../../hooks/useLeadDetails';
import { ActivityAction } from '../../types';

interface LeadTimelineProps {
  leadId: string;
}

const LeadTimeline: React.FC<LeadTimelineProps> = ({ leadId }) => {
  const { data: response, isLoading } = useLeadActivity(leadId);

  if (isLoading) {
    return <div className="animate-pulse space-y-8 py-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex gap-4">
          <div className="h-10 w-10 rounded-full bg-slate-100" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-1/4 bg-slate-100 rounded" />
            <div className="h-3 w-1/2 bg-slate-100 rounded" />
          </div>
        </div>
      ))}
    </div>;
  }

  const activities = response?.data || [];

  const getActionIcon = (action: ActivityAction) => {
    switch (action) {
      case ActivityAction.LEAD_CREATED: return <UserPlus className="h-5 w-5 text-indigo-600" />;
      case ActivityAction.LEAD_UPDATED: return <RefreshCw className="h-5 w-5 text-blue-600" />;
      case ActivityAction.STATUS_CHANGED: return <RefreshCw className="h-5 w-5 text-emerald-600" />;
      case ActivityAction.NOTE_ADDED: return <MessageSquare className="h-5 w-5 text-amber-600" />;
      case ActivityAction.NOTE_DELETED: return <Trash2 className="h-5 w-5 text-rose-600" />;
      case ActivityAction.LEAD_DELETED: return <AlertCircle className="h-5 w-5 text-red-600" />;
      default: return <Clock className="h-5 w-5 text-slate-600" />;
    }
  };

  const getActionColor = (action: ActivityAction) => {
    switch (action) {
      case ActivityAction.LEAD_CREATED: return 'bg-indigo-50 border-indigo-100';
      case ActivityAction.LEAD_UPDATED: return 'bg-blue-50 border-blue-100';
      case ActivityAction.STATUS_CHANGED: return 'bg-emerald-50 border-emerald-100';
      case ActivityAction.NOTE_ADDED: return 'bg-amber-50 border-amber-100';
      case ActivityAction.NOTE_DELETED: return 'bg-rose-50 border-rose-100';
      case ActivityAction.LEAD_DELETED: return 'bg-red-50 border-red-100';
      default: return 'bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="relative space-y-8 py-4 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-slate-200 before:via-slate-200 before:to-transparent">
      {activities.length === 0 ? (
        <div className="text-center py-12 text-slate-400 text-sm italic">
          No activity logs found.
        </div>
      ) : (
        activities.map((activity) => (
          <div key={activity._id} className="relative flex items-start gap-4">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-sm z-10 ${getActionColor(activity.action)}`}>
              {getActionIcon(activity.action)}
            </div>
            <div className="flex-1 pt-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-900">{activity.message}</p>
                <time className="text-[11px] font-semibold text-slate-400 uppercase tracking-tight">
                  {new Date(activity.createdAt).toLocaleString()}
                </time>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                by <span className="font-semibold text-slate-700">{activity.userId.name}</span> ({activity.userId.role})
              </p>
              {activity.action === ActivityAction.STATUS_CHANGED && activity.metadata && (
                <div className="mt-3 flex items-center gap-2">
                   <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 uppercase">{activity.metadata.from}</span>
                   <ArrowRight className="h-3 w-3 text-slate-400" />
                   <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-600 uppercase">{activity.metadata.to}</span>
                </div>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default LeadTimeline;
