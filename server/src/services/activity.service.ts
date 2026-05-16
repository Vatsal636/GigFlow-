import ActivityLog, { ActivityAction } from '../models/ActivityLog';

export const logActivity = async (
  leadId: string,
  userId: string,
  action: ActivityAction,
  message: string,
  metadata?: any
) => {
  try {
    await ActivityLog.create({
      leadId,
      userId,
      action,
      message,
      metadata,
    });
  } catch (error) {
    console.error('Error logging activity:', error);
    // We don't throw here to avoid breaking the main request flow
  }
};

export const getLeadActivity = async (leadId: string) => {
  return await ActivityLog.find({ leadId })
    .sort({ createdAt: -1 })
    .populate('userId', 'name role');
};
