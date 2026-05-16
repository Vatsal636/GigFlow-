import React from 'react';
import { Users, Target, UserCheck, TrendingUp, Calendar, Zap } from 'lucide-react';
import { useDashboardSummary } from '../../hooks/useDashboard';
import Card from '../../components/ui/Card';
import { StatCardSkeleton, ChartSkeleton } from '../../components/dashboard/AnalyticsSkeletons';
import { StatusChart, SourceChart, TimelineChart } from '../../components/dashboard/AnalyticsCharts';

const DashboardHome: React.FC = () => {
  const { data: response, isLoading } = useDashboardSummary();
  const data = response?.data;

  if (isLoading) {
    return (
      <div className="space-y-8">
        <StatCardSkeleton />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
        <ChartSkeleton />
      </div>
    );
  }

  const stats = [
    { 
      label: 'Total Leads', 
      value: data?.totalLeads || 0, 
      icon: Users, 
      color: 'text-indigo-600', 
      bg: 'bg-indigo-50' 
    },
    { 
      label: 'New Leads', 
      value: data?.newLeads || 0, 
      icon: Target, 
      color: 'text-blue-600', 
      bg: 'bg-blue-50' 
    },
    { 
      label: 'Qualified', 
      value: data?.qualifiedLeads || 0, 
      icon: UserCheck, 
      color: 'text-emerald-600', 
      bg: 'bg-emerald-50' 
    },
    { 
      label: 'Conv. Rate', 
      value: `${data?.conversionRate || 0}%`, 
      icon: TrendingUp, 
      color: 'text-amber-600', 
      bg: 'bg-amber-50' 
    },
    { 
      label: 'This Week', 
      value: data?.leadsThisWeek || 0, 
      icon: Calendar, 
      color: 'text-purple-600', 
      bg: 'bg-purple-50' 
    },
    { 
      label: 'Top Source', 
      value: data?.topSource || 'N/A', 
      icon: Zap, 
      color: 'text-rose-600', 
      bg: 'bg-rose-50' 
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Dashboard Overview</h2>
        <p className="text-slate-500 mt-1">Track your performance and lead pipeline metrics.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-0 border-none shadow-soft transition-all duration-300 hover:shadow-md">
            <div className="flex items-center gap-3 p-4">
              <div className={`${stat.bg} ${stat.color} p-2.5 rounded-xl`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card title="Leads by Status" description="Distribution of leads across different stages">
          <StatusChart data={data?.leadsByStatus || []} />
        </Card>
        
        <Card title="Leads by Source" description="Where your leads are coming from">
          <SourceChart data={data?.leadsBySource || []} />
        </Card>
      </div>

      <Card title="Lead Acquisition Trend" description="Leads created over the last 7 days">
        <TimelineChart data={data?.leadsCreatedOverTime || []} />
      </Card>
    </div>
  );
};

export default DashboardHome;
