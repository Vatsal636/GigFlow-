import LeadNote from '../models/LeadNote';
import { logActivity } from './activity.service';
import { ActivityAction } from '../models/ActivityLog';

export const createNote = async (leadId: string, userId: string, content: string) => {
  const note = await LeadNote.create({
    leadId,
    userId,
    content,
  });

  await logActivity(
    leadId,
    userId,
    ActivityAction.NOTE_ADDED,
    `Added a new note`
  );

  return note;
};

export const getLeadNotes = async (leadId: string) => {
  return await LeadNote.find({ leadId })
    .sort({ createdAt: -1 })
    .populate('userId', 'name role');
};

export const deleteNote = async (noteId: string, userId: string, leadId: string) => {
  await LeadNote.findByIdAndDelete(noteId);

  await logActivity(
    leadId,
    userId,
    ActivityAction.NOTE_DELETED,
    `Deleted a note`
  );
};
