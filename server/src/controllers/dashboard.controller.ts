import { Response, NextFunction } from 'express';
import * as dashboardService from '../services/dashboard.service';
import { sendSuccess } from '../utils/response.util';
import { AuthRequest } from '../middleware/auth.middleware';

export const getDashboardSummary = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?._id.toString() as string;
    const role = req.user?.role as any;

    const summary = await dashboardService.getDashboardSummary(userId, role);

    return sendSuccess(res, 'Dashboard summary fetched successfully', summary);
  } catch (error) {
    next(error);
  }
};
