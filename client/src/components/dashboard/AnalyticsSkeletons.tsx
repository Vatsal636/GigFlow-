import React from 'react';
import Card from '../ui/Card';

export const StatCardSkeleton: React.FC = () => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
    {[...Array(6)].map((_, i) => (
      <Card key={i} className="p-0 border-none shadow-soft animate-pulse">
        <div className="flex items-center gap-3 p-4">
          <div className="h-10 w-10 rounded-xl bg-slate-100" />
          <div className="space-y-2">
            <div className="h-3 w-16 rounded bg-slate-100" />
            <div className="h-5 w-10 rounded bg-slate-100" />
          </div>
        </div>
      </Card>
    ))}
  </div>
);

export const ChartSkeleton: React.FC = () => (
  <Card className="h-[400px] border-none shadow-soft animate-pulse">
    <div className="h-6 w-32 rounded bg-slate-100 mb-6" />
    <div className="h-[280px] w-full rounded bg-slate-50" />
  </Card>
);
