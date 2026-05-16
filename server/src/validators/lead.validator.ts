import { z } from 'zod';
import { LeadStatus, LeadSource, LeadPriority } from '../models/Lead';

export const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  status: z.nativeEnum(LeadStatus),
  source: z.nativeEnum(LeadSource),
  priority: z.nativeEnum(LeadPriority).optional(),
  nextFollowUpAt: z.string().datetime({ offset: true }).optional().or(z.date().optional()),
});

export const updateLeadSchema = leadSchema.partial();

export type LeadInput = z.infer<typeof leadSchema>;
export type UpdateLeadInput = z.infer<typeof updateLeadSchema>;
