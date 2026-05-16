export enum UserRole {
  ADMIN = 'admin',
  SALES = 'sales',
}

export enum LeadStatus {
  NEW = 'New',
  CONTACTED = 'Contacted',
  QUALIFIED = 'Qualified',
  LOST = 'Lost',
}

export enum LeadSource {
  WEBSITE = 'Website',
  INSTAGRAM = 'Instagram',
  REFERRAL = 'Referral',
}

export enum LeadPriority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export type LeadTemperature = 'Hot' | 'Warm' | 'Cold';

export interface LeadScoreBreakdown {
  source: number;
  status: number;
  priority: number;
  followUp: number;
  recency: number;
}

export interface Lead {
  _id: string;
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  priority: LeadPriority;
  nextFollowUpAt?: string;
  leadScore: number;
  leadTemperature: LeadTemperature;
  scoreBreakdown: LeadScoreBreakdown;
  createdBy: {
    _id: string;
    name: string;
    email: string;
    role: UserRole;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface StatusChartItem {
  status: string;
  count: number;
}

export interface SourceChartItem {
  source: string;
  count: number;
}

export interface TimelineChartItem {
  date: string;
  count: number;
}

export interface DashboardSummary {
  totalLeads: number;
  newLeads: number;
  contactedLeads: number;
  qualifiedLeads: number;
  lostLeads: number;
  conversionRate: number;
  leadsThisWeek: number;
  topSource: string | null;
  leadsByStatus: StatusChartItem[];
  leadsBySource: SourceChartItem[];
  leadsCreatedOverTime: TimelineChartItem[];
}

export interface LeadNote {
  _id: string;
  leadId: string;
  userId: {
    _id: string;
    name: string;
    role: UserRole;
  };
  content: string;
  createdAt: string;
  updatedAt: string;
}

export enum ActivityAction {
  LEAD_CREATED = 'LEAD_CREATED',
  LEAD_UPDATED = 'LEAD_UPDATED',
  STATUS_CHANGED = 'STATUS_CHANGED',
  NOTE_ADDED = 'NOTE_ADDED',
  NOTE_DELETED = 'NOTE_DELETED',
  LEAD_DELETED = 'LEAD_DELETED',
}

export interface ActivityLog {
  _id: string;
  leadId: string;
  userId: {
    _id: string;
    name: string;
    role: UserRole;
  };
  action: ActivityAction;
  message: string;
  metadata?: any;
  createdAt: string;
}
