import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Mail, 
  Calendar, 
  Tag, 
  MapPin, 
  User, 
  Edit3, 
  History, 
  MessageSquare, 
  Layout,
  AlertCircle
} from 'lucide-react';
import { useLead } from '../../hooks/useLeadDetails';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import LeadForm from '../../components/dashboard/LeadForm';
import NoteList from '../../components/leads/NoteList';
import LeadTimeline from '../../components/leads/LeadTimeline';
import { LeadPriority, LeadStatus } from '../../types';

const LeadDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'activity'>('overview');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { data: response, isLoading, error } = useLead(id || '');
  const lead = response?.data;

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-8">
        <div className="h-20 bg-slate-100 rounded-2xl w-full" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
             <div className="h-64 bg-slate-100 rounded-2xl" />
          </div>
          <div className="h-96 bg-slate-100 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error || !lead) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="h-16 w-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Lead Not Found</h2>
        <p className="text-slate-500 mt-2">The lead you're looking for doesn't exist or you don't have access.</p>
        <Button onClick={() => navigate('/dashboard/leads')} className="mt-6" variant="outline">
          Back to Leads
        </Button>
      </div>
    );
  }

  const getPriorityColor = (priority: LeadPriority) => {
    switch (priority) {
      case LeadPriority.HIGH: return 'error';
      case LeadPriority.MEDIUM: return 'warning';
      case LeadPriority.LOW: return 'info';
      default: return 'neutral';
    }
  };

  const getStatusColor = (status: LeadStatus) => {
    switch (status) {
      case LeadStatus.QUALIFIED: return 'success';
      case LeadStatus.NEW: return 'info';
      case LeadStatus.CONTACTED: return 'warning';
      case LeadStatus.LOST: return 'error';
      default: return 'neutral';
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Layout },
    { id: 'notes', label: 'Notes', icon: MessageSquare },
    { id: 'activity', label: 'Activity', icon: History },
  ];

  const getTemperatureVariant = (temp: string) => {
    switch (temp) {
      case 'Hot': return 'hot';
      case 'Warm': return 'warm';
      case 'Cold': return 'cold';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard/leads')}
            className="p-2 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-200"
          >
            <ArrowLeft className="h-5 w-5 text-slate-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{lead.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={getStatusColor(lead.status)}>{lead.status}</Badge>
              <Badge variant={getPriorityColor(lead.priority)} className="uppercase text-[10px]">{lead.priority} Priority</Badge>
              <Badge variant={getTemperatureVariant(lead.leadTemperature)} className="uppercase text-[10px]">{lead.leadTemperature}</Badge>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={() => setIsEditModalOpen(true)} variant="outline">
            <Edit3 className="mr-2 h-4 w-4" />
            Edit Lead
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200 p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === tab.id 
                    ? 'bg-white text-indigo-600 shadow-sm border border-slate-200' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-4">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="Contact Information" className="border-none shadow-soft h-full">
                  <div className="space-y-4 pt-2">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</p>
                        <p className="text-sm font-medium text-slate-900 mt-0.5">{lead.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Source</p>
                        <p className="text-sm font-medium text-slate-900 mt-0.5">{lead.source}</p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card title="Sales Intelligence" className="border-none shadow-soft h-full">
                  <div className="space-y-4 pt-2">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                        <Calendar className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Next Follow-up</p>
                        <p className="text-sm font-medium text-slate-900 mt-0.5">
                          {lead.nextFollowUpAt ? new Date(lead.nextFollowUpAt).toLocaleString() : 'Not Scheduled'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                        <Tag className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Created Date</p>
                        <p className="text-sm font-medium text-slate-900 mt-0.5">
                          {new Date(lead.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card title="Ownership" className="md:col-span-2 border-none shadow-soft">
                   <div className="flex items-center gap-4 pt-2">
                      <div className="h-12 w-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
                        <User className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Assigned Agent</p>
                        <p className="text-lg font-bold text-slate-900">{lead.createdBy.name}</p>
                        <p className="text-xs text-slate-500 font-medium">{lead.createdBy.email} • <span className="uppercase">{lead.createdBy.role}</span></p>
                      </div>
                   </div>
                </Card>
              </div>
            )}

            {activeTab === 'notes' && <NoteList leadId={lead._id} />}
            
            {activeTab === 'activity' && <LeadTimeline leadId={lead._id} />}
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
           <Card className="border-none shadow-soft bg-gradient-to-br from-indigo-600 to-indigo-700 text-white p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">Lead Score</h3>
                  <p className="text-indigo-100 text-sm mt-1">Rule-based prioritization</p>
                </div>
                <Badge variant={getTemperatureVariant(lead.leadTemperature)} className="bg-white/20 border-white/30 text-white hover:bg-white/30 transition-colors">
                  {lead.leadTemperature}
                </Badge>
              </div>
              
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-black italic">{lead.leadScore}</span>
                <span className="text-indigo-200 font-bold uppercase tracking-widest text-xs">Points / 100</span>
              </div>

              <div className="mt-8 space-y-3 pt-6 border-t border-white/10">
                <div className="flex justify-between text-xs">
                  <span className="text-indigo-200 font-medium">Source Strength</span>
                  <span className="font-bold">+{lead.scoreBreakdown.source}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-indigo-200 font-medium">Status Progression</span>
                  <span className="font-bold">+{lead.scoreBreakdown.status}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-indigo-200 font-medium">Priority Bonus</span>
                  <span className="font-bold">+{lead.scoreBreakdown.priority}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-indigo-200 font-medium">Follow-up Commitment</span>
                  <span className="font-bold">+{lead.scoreBreakdown.followUp}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-indigo-200 font-medium">Recency Factor</span>
                  <span className="font-bold">+{lead.scoreBreakdown.recency}</span>
                </div>
              </div>
           </Card>

           <Card title="Quick Insight" className="border-none shadow-soft">
              <p className="text-sm text-slate-600 leading-relaxed">
                {lead.leadTemperature === 'Hot' ? 'This lead is highly engaged. Recommended to follow up within 24 hours.' : 
                 lead.leadTemperature === 'Warm' ? 'Active interest shown. Ensure all questions are answered.' : 
                 'Low engagement. May require more nurturing or re-engagement campaign.'}
              </p>
           </Card>
        </div>
      </div>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Lead"
        size="md"
      >
        <LeadForm
          initialData={lead}
          onSuccess={() => setIsEditModalOpen(false)}
          onCancel={() => setIsEditModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default LeadDetailsPage;
