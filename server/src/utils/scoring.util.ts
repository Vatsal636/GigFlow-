import { ILead, LeadSource, LeadStatus, LeadPriority } from '../models/Lead';

export type LeadTemperature = 'Hot' | 'Warm' | 'Cold';

export interface LeadScoreBreakdown {
  source: number;
  status: number;
  priority: number;
  followUp: number;
  recency: number;
}

export interface LeadScoreResult {
  leadScore: number;
  leadTemperature: LeadTemperature;
  scoreBreakdown: LeadScoreBreakdown;
}

export const calculateLeadScore = (lead: ILead): LeadScoreResult => {
  const breakdown: LeadScoreBreakdown = {
    source: 0,
    status: 0,
    priority: 0,
    followUp: 0,
    recency: 0,
  };

  // 1. Source Scoring
  switch (lead.source) {
    case LeadSource.REFERRAL: breakdown.source = 30; break;
    case LeadSource.WEBSITE: breakdown.source = 20; break;
    case LeadSource.INSTAGRAM: breakdown.source = 15; break;
  }

  // 2. Status Scoring
  switch (lead.status) {
    case LeadStatus.QUALIFIED: breakdown.status = 40; break;
    case LeadStatus.CONTACTED: breakdown.status = 20; break;
    case LeadStatus.NEW: breakdown.status = 10; break;
    case LeadStatus.LOST: breakdown.status = 0; break;
  }

  // 3. Priority Scoring
  switch (lead.priority) {
    case LeadPriority.HIGH: breakdown.priority = 15; break;
    case LeadPriority.MEDIUM: breakdown.priority = 10; break;
    case LeadPriority.LOW: breakdown.priority = 5; break;
  }

  // 4. Follow-up Scoring
  if (lead.nextFollowUpAt) {
    breakdown.followUp += 10;
    
    const now = new Date();
    const followUpDate = new Date(lead.nextFollowUpAt);
    
    // Extra points if overdue and not lost
    if (followUpDate < now && lead.status !== LeadStatus.LOST) {
      breakdown.followUp += 5;
    }
  }

  // 5. Recency Scoring
  const createdAt = new Date(lead.createdAt);
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  if (createdAt > sevenDaysAgo) {
    breakdown.recency = 10;
  }

  // Calculate Total (Cap at 100)
  const totalScore = Math.min(100, 
    breakdown.source + 
    breakdown.status + 
    breakdown.priority + 
    breakdown.followUp + 
    breakdown.recency
  );

  // Determine Temperature
  let temperature: LeadTemperature = 'Cold';
  if (totalScore >= 75) temperature = 'Hot';
  else if (totalScore >= 40) temperature = 'Warm';

  return {
    leadScore: totalScore,
    leadTemperature: temperature,
    scoreBreakdown: breakdown,
  };
};
