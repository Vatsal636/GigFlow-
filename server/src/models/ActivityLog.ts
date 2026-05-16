import { Schema, model, Document, Types } from 'mongoose';

export enum ActivityAction {
  LEAD_CREATED = 'LEAD_CREATED',
  LEAD_UPDATED = 'LEAD_UPDATED',
  STATUS_CHANGED = 'STATUS_CHANGED',
  NOTE_ADDED = 'NOTE_ADDED',
  NOTE_DELETED = 'NOTE_DELETED',
  LEAD_DELETED = 'LEAD_DELETED',
}

export interface IActivityLog extends Document {
  leadId: Types.ObjectId;
  userId: Types.ObjectId;
  action: ActivityAction;
  message: string;
  metadata?: any;
  createdAt: Date;
}

const activityLogSchema = new Schema<IActivityLog>(
  {
    leadId: {
      type: Schema.Types.ObjectId,
      ref: 'Lead',
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    action: {
      type: String,
      enum: Object.values(ActivityAction),
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    metadata: {
      type: Schema.Types.Mixed,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export default model<IActivityLog>('ActivityLog', activityLogSchema);
