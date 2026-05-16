import { Router } from 'express';
import {
  getLeads,
  createLead,
  getLead,
  updateLead,
  deleteLead,
  exportLeads,
} from '../controllers/lead.controller';
import {
  getNotes,
  createNote,
  deleteNote,
  getActivity,
} from '../controllers/note.controller';
import { protect, authorize } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { leadSchema, updateLeadSchema } from '../validators/lead.validator';
import { UserRole } from '../models/User';

const router = Router();

router.use(protect);

router.get('/', getLeads);
router.post('/', validate(leadSchema), createLead);
router.get('/export/csv', exportLeads);
router.get('/:id', getLead);
router.patch('/:id', validate(updateLeadSchema), updateLead);
router.delete('/:id', authorize(UserRole.ADMIN), deleteLead);

// Notes & Activity
router.get('/:id/notes', getNotes);
router.post('/:id/notes', createNote);
router.delete('/:id/notes/:noteId', deleteNote);
router.get('/:id/activity', getActivity);

export default router;
