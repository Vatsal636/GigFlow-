import { Response, NextFunction } from 'express';
import Lead from '../models/Lead';
import { UserRole } from '../models/User';
import { sendSuccess, sendError } from '../utils/response.util';
import { AuthRequest } from '../middleware/auth.middleware';
import * as noteService from '../services/note.service';
import * as activityService from '../services/activity.service';

export const getNotes = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const leadId = req.params.id;
    const lead = await Lead.findById(leadId);

    if (!lead) {
      return sendError(res, 'Lead not found', 404);
    }

    // RBAC check
    if (req.user?.role === UserRole.SALES && lead.createdBy.toString() !== req.user._id.toString()) {
      return sendError(res, 'Not authorized to view notes for this lead', 403);
    }

    const notes = await noteService.getLeadNotes(leadId as string);
    return sendSuccess(res, 'Notes fetched successfully', notes);
  } catch (error) {
    next(error);
  }
};

export const createNote = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const leadId = req.params.id;
    const { content } = req.body;
    const lead = await Lead.findById(leadId);

    if (!lead) {
      return sendError(res, 'Lead not found', 404);
    }

    // RBAC check
    if (req.user?.role === UserRole.SALES && lead.createdBy.toString() !== req.user._id.toString()) {
      return sendError(res, 'Not authorized to add notes to this lead', 403);
    }

    const note = await noteService.createNote(leadId as string, req.user?._id.toString() as string, content);
    return sendSuccess(res, 'Note added successfully', note, 201);
  } catch (error) {
    next(error);
  }
};

export const deleteNote = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id: leadId, noteId } = req.params;
    const lead = await Lead.findById(leadId);

    if (!lead) {
      return sendError(res, 'Lead not found', 404);
    }

    // We need to check if the note exists and ownership
    const note = await (await import('../models/LeadNote')).default.findById(noteId);
    if (!note) {
      return sendError(res, 'Note not found', 404);
    }

    // RBAC check: Admin can delete any, Sales can only delete their own
    if (req.user?.role === UserRole.SALES && note.userId.toString() !== req.user._id.toString()) {
      return sendError(res, 'Not authorized to delete this note', 403);
    }

    await noteService.deleteNote(noteId as string, req.user?._id.toString() as string, leadId as string);
    return sendSuccess(res, 'Note deleted successfully', null);
  } catch (error) {
    next(error);
  }
};

export const getActivity = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const leadId = req.params.id;
    const lead = await Lead.findById(leadId);

    if (!lead) {
      return sendError(res, 'Lead not found', 404);
    }

    // RBAC check
    if (req.user?.role === UserRole.SALES && lead.createdBy.toString() !== req.user._id.toString()) {
      return sendError(res, 'Not authorized to view activity for this lead', 403);
    }

    const activity = await activityService.getLeadActivity(leadId as string);
    return sendSuccess(res, 'Activity fetched successfully', activity);
  } catch (error) {
    next(error);
  }
};
