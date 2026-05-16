import { Response, NextFunction } from 'express';
import { Parser } from 'json2csv';
import Lead, { ILead } from '../models/Lead';
import { UserRole } from '../models/User';
import { sendSuccess, sendError } from '../utils/response.util';
import { AuthRequest } from '../middleware/auth.middleware';
import * as activityService from '../services/activity.service';
import { ActivityAction } from '../models/ActivityLog';
import { LeadStatus as ILeadStatus } from '../models/Lead';
import { calculateLeadScore } from '../utils/scoring.util';

export const getLeads = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { status, source, search, sort, page = 1, limit = 10 } = req.query;

    let query: any = {};

    // RBAC: Sales users only see their own leads
    if (req.user?.role === UserRole.SALES) {
      query.createdBy = req.user._id;
    }

    if (status) query.status = status;
    if (source) query.source = source;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    
    let sortQuery: any = { createdAt: -1 };
    if (sort === 'oldest') sortQuery = { createdAt: 1 };

    const total = await Lead.countDocuments(query);
    const leads = await Lead.find(query)
      .sort(sortQuery)
      .skip(skip)
      .limit(Number(limit))
      .populate('createdBy', 'name email role');

    const totalPages = Math.ceil(total / Number(limit));

    const leadsWithScores = leads.map(lead => ({
      ...lead.toObject(),
      ...calculateLeadScore(lead),
    }));

    return sendSuccess(res, 'Leads fetched successfully', leadsWithScores, 200, {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages,
      hasNextPage: Number(page) < totalPages,
      hasPrevPage: Number(page) > 1,
    });
  } catch (error) {
    next(error);
  }
};

export const createLead = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { name, email, status, source } = req.body;

    const lead = await Lead.create({
      name,
      email,
      status,
      source,
      priority: req.body.priority,
      nextFollowUpAt: req.body.nextFollowUpAt,
      createdBy: req.user?._id,
    });

    await activityService.logActivity(
      lead._id.toString(),
      req.user?._id.toString() as string,
      ActivityAction.LEAD_CREATED,
      `Lead ${lead.name} was created`
    );

    return sendSuccess(res, 'Lead created successfully', lead, 201);
  } catch (error) {
    next(error);
  }
};

export const getLead = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('createdBy', 'name email role');

    if (!lead) {
      return sendError(res, 'Lead not found', 404);
    }

    // RBAC check
    if (req.user?.role === UserRole.SALES && lead.createdBy.toString() !== req.user._id.toString()) {
      return sendError(res, 'Not authorized to access this lead', 403);
    }

    const leadWithScore = {
      ...lead.toObject(),
      ...calculateLeadScore(lead),
    };

    return sendSuccess(res, 'Lead fetched successfully', leadWithScore);
  } catch (error) {
    next(error);
  }
};

export const updateLead = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    let lead = await Lead.findById(req.params.id);

    if (!lead) {
      return sendError(res, 'Lead not found', 404);
    }

    // RBAC check
    if (req.user?.role === UserRole.SALES && lead.createdBy.toString() !== req.user._id.toString()) {
      return sendError(res, 'Not authorized to update this lead', 403);
    }

    const oldStatus = lead.status;
    const isStatusChange = req.body.status && req.body.status !== oldStatus;

    lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (isStatusChange) {
      await activityService.logActivity(
        lead?._id.toString() as string,
        req.user?._id.toString() as string,
        ActivityAction.STATUS_CHANGED,
        `Status changed from ${oldStatus} to ${lead?.status}`,
        { from: oldStatus, to: lead?.status }
      );
    } else {
      await activityService.logActivity(
        lead?._id.toString() as string,
        req.user?._id.toString() as string,
        ActivityAction.LEAD_UPDATED,
        `Lead details were updated`
      );
    }

    const leadWithScore = {
      ...lead?.toObject(),
      ...calculateLeadScore(lead!),
    };

    return sendSuccess(res, 'Lead updated successfully', leadWithScore);
  } catch (error) {
    next(error);
  }
};

export const deleteLead = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return sendError(res, 'Lead not found', 404);
    }

    // RBAC check: Only admin can delete (Sales is restricted via middleware but double checking here)
    if (req.user?.role !== UserRole.ADMIN) {
      return sendError(res, 'Not authorized to delete leads', 403);
    }

    await Lead.findByIdAndDelete(req.params.id);

    await activityService.logActivity(
      req.params.id as string,
      req.user?._id.toString() as string,
      ActivityAction.LEAD_DELETED,
      `Lead ${lead.name} was deleted by Admin`
    );

    return sendSuccess(res, 'Lead deleted successfully', null);
  } catch (error) {
    next(error);
  }
};

export const exportLeads = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { status, source, search, sort } = req.query;

    let query: any = {};

    // RBAC: Sales users only export their own leads
    if (req.user?.role === UserRole.SALES) {
      query.createdBy = req.user._id;
    }

    if (status) query.status = status;
    if (source) query.source = source;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    let sortQuery: any = { createdAt: -1 };
    if (sort === 'oldest') sortQuery = { createdAt: 1 };

    const leads = await Lead.find(query).sort(sortQuery).populate('createdBy', 'name');

    const leadsWithScores = leads.map(lead => ({
      ...lead.toObject(),
      ...calculateLeadScore(lead),
    }));

    const fields = [
      { label: 'Name', value: 'name' },
      { label: 'Email', value: 'email' },
      { label: 'Status', value: 'status' },
      { label: 'Source', value: 'source' },
      { label: 'Priority', value: 'priority' },
      { label: 'Score', value: 'leadScore' },
      { label: 'Temperature', value: 'leadTemperature' },
      { label: 'Created At', value: 'createdAt' },
      { label: 'Agent', value: 'createdBy.name' }
    ];
    
    const parser = new Parser({ fields });
    const csv = parser.parse(leadsWithScores);

    res.header('Content-Type', 'text/csv');
    res.attachment('leads.csv');
    return res.send(csv);
  } catch (error) {
    next(error);
  }
};
