import React from 'react';
import { Search, Download, RotateCcw } from 'lucide-react';
import { LeadStatus, LeadSource } from '../../types';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface LeadFiltersProps {
  filters: {
    status: string;
    source: string;
    search: string;
    sort: string;
  };
  onFilterChange: (name: string, value: string) => void;
  onReset: () => void;
  onExport: () => void;
  isExporting: boolean;
}

const LeadFilters: React.FC<LeadFiltersProps> = ({
  filters,
  onFilterChange,
  onReset,
  onExport,
  isExporting,
}) => {
  return (
    <Card className="mb-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="flex-1">
          <Input
            label="Search Leads"
            placeholder="Search by name or email..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:flex lg:gap-4">
          <div className="space-y-1.5 lg:w-40">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <select
              className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
              value={filters.status}
              onChange={(e) => onFilterChange('status', e.target.value)}
            >
              <option value="">All Status</option>
              {Object.values(LeadStatus).map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5 lg:w-40">
            <label className="text-sm font-medium text-slate-700">Source</label>
            <select
              className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
              value={filters.source}
              onChange={(e) => onFilterChange('source', e.target.value)}
            >
              <option value="">All Sources</option>
              {Object.values(LeadSource).map((source) => (
                <option key={source} value={source}>{source}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5 lg:w-40">
            <label className="text-sm font-medium text-slate-700">Sort By</label>
            <select
              className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
              value={filters.sort}
              onChange={(e) => onFilterChange('sort', e.target.value)}
            >
              <option value="latest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>

          <div className="flex items-end gap-2 sm:col-span-1 lg:flex-none">
            <Button
              variant="secondary"
              onClick={onReset}
              className="w-full lg:w-auto"
              title="Reset Filters"
            >
              <RotateCcw className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Reset</span>
            </Button>
            <Button
              variant="outline"
              onClick={onExport}
              isLoading={isExporting}
              className="w-full lg:w-auto"
            >
              <Download className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default LeadFilters;
