import Lead, { LeadStatus } from '../models/Lead';
import { UserRole } from '../models/User';
import { Types } from 'mongoose';

export interface DashboardSummary {
  totalLeads: number;
  newLeads: number;
  contactedLeads: number;
  qualifiedLeads: number;
  lostLeads: number;
  conversionRate: number;
  leadsThisWeek: number;
  topSource: string | null;
  leadsByStatus: Array<{ status: string; count: number }>;
  leadsBySource: Array<{ source: string; count: number }>;
  leadsCreatedOverTime: Array<{ date: string; count: number }>;
}

export const getDashboardSummary = async (userId: string, role: UserRole): Promise<DashboardSummary> => {
  const match: any = {};
  if (role === UserRole.SALES) {
    match.createdBy = new Types.ObjectId(userId);
  }

  const now = new Date();
  const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
  startOfWeek.setHours(0, 0, 0, 0);

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  // Basic counts
  const stats = await Lead.aggregate([
    { $match: match },
    {
      $facet: {
        counts: [
          {
            $group: {
              _id: null,
              total: { $sum: 1 },
              new: { $sum: { $cond: [{ $eq: ['$status', LeadStatus.NEW] }, 1, 0] } },
              contacted: { $sum: { $cond: [{ $eq: ['$status', LeadStatus.CONTACTED] }, 1, 0] } },
              qualified: { $sum: { $cond: [{ $eq: ['$status', LeadStatus.QUALIFIED] }, 1, 0] } },
              lost: { $sum: { $cond: [{ $eq: ['$status', LeadStatus.LOST] }, 1, 0] } },
            },
          },
        ],
        byStatus: [
          { $group: { _id: '$status', count: { $sum: 1 } } },
          { $project: { _id: 0, status: '$_id', count: 1 } },
        ],
        bySource: [
          { $group: { _id: '$source', count: { $sum: 1 } } },
          { $project: { _id: 0, source: '$_id', count: 1 } },
          { $sort: { count: -1 } }
        ],
        thisWeek: [
          { $match: { createdAt: { $gte: startOfWeek } } },
          { $count: 'count' }
        ],
        createdOverTime: [
          { $match: { createdAt: { $gte: sevenDaysAgo } } },
          {
            $group: {
              _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
              count: { $sum: 1 }
            }
          },
          { $sort: { _id: 1 } }
        ]
      }
    }
  ]);

  const result = stats[0];
  const counts = result.counts[0] || { total: 0, new: 0, contacted: 0, qualified: 0, lost: 0 };
  
  const totalLeads = counts.total;
  const qualifiedLeads = counts.qualified;
  const conversionRate = totalLeads > 0 ? Number(((qualifiedLeads / totalLeads) * 100).toFixed(1)) : 0;
  
  const topSource = result.bySource.length > 0 ? result.bySource[0].source : null;
  const leadsThisWeek = result.thisWeek.length > 0 ? result.thisWeek[0].count : 0;

  // Fill in missing dates for createdOverTime
  const leadsCreatedOverTime: Array<{ date: string; count: number }> = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(sevenDaysAgo);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    const found = result.createdOverTime.find((item: any) => item._id === dateStr);
    leadsCreatedOverTime.push({
      date: dateStr,
      count: found ? found.count : 0
    });
  }

  return {
    totalLeads,
    newLeads: counts.new,
    contactedLeads: counts.contacted,
    qualifiedLeads,
    lostLeads: counts.lost,
    conversionRate,
    leadsThisWeek,
    topSource,
    leadsByStatus: result.byStatus,
    leadsBySource: result.bySource,
    leadsCreatedOverTime
  };
};
