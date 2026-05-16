import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User, { UserRole } from '../models/User';
import Lead, { LeadStatus, LeadSource, LeadPriority } from '../models/Lead';
import LeadNote from '../models/LeadNote';
import ActivityLog, { ActivityAction } from '../models/ActivityLog';

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Lead.deleteMany({});
    await LeadNote.deleteMany({});
    await ActivityLog.deleteMany({});
    console.log('Cleared existing data.');

    // Create Admin User
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@gigflow.com',
      password: 'Admin@123',
      role: UserRole.ADMIN,
    });

    // Create Sales User
    const sales = await User.create({
      name: 'Sales User',
      email: 'sales@gigflow.com',
      password: 'Sales@123',
      role: UserRole.SALES,
    });

    console.log('Users created.');

    const leadsData = [
      {
        name: 'Rahul Sharma',
        email: 'rahul@example.com',
        status: LeadStatus.QUALIFIED,
        source: LeadSource.REFERRAL,
        priority: LeadPriority.HIGH,
        createdBy: admin._id,
        nextFollowUpAt: new Date(Date.now() + 86400000), // Tomorrow
      },
      {
        name: 'Sneha Gupta',
        email: 'sneha@example.com',
        status: LeadStatus.NEW,
        source: LeadSource.WEBSITE,
        priority: LeadPriority.MEDIUM,
        createdBy: admin._id,
      },
      {
        name: 'Amit Patel',
        email: 'amit@example.com',
        status: LeadStatus.CONTACTED,
        source: LeadSource.INSTAGRAM,
        priority: LeadPriority.HIGH,
        createdBy: sales._id,
        nextFollowUpAt: new Date(Date.now() - 86400000), // Yesterday (Overdue)
      },
      {
        name: 'Priya Singh',
        email: 'priya@example.com',
        status: LeadStatus.LOST,
        source: LeadSource.WEBSITE,
        priority: LeadPriority.LOW,
        createdBy: sales._id,
      },
      {
        name: 'Vikram Mehta',
        email: 'vikram@example.com',
        status: LeadStatus.NEW,
        source: LeadSource.REFERRAL,
        priority: LeadPriority.MEDIUM,
        createdBy: admin._id,
      },
      {
        name: 'Ananya Iyer',
        email: 'ananya@example.com',
        status: LeadStatus.CONTACTED,
        source: LeadSource.WEBSITE,
        priority: LeadPriority.HIGH,
        createdBy: sales._id,
        nextFollowUpAt: new Date(Date.now() + 172800000), // 2 days from now
      }
    ];

    const leads = await Lead.insertMany(leadsData);
    console.log(`${leads.length} leads created.`);

    // Add some notes and activity logs
    for (const lead of leads) {
      // Activity: Lead Created
      await ActivityLog.create({
        leadId: lead._id,
        userId: lead.createdBy,
        action: ActivityAction.LEAD_CREATED,
        message: `Lead ${lead.name} was added to the system`,
      });

      if (lead.status === LeadStatus.CONTACTED || lead.status === LeadStatus.QUALIFIED) {
        // Activity: Status Change
        await ActivityLog.create({
          leadId: lead._id,
          userId: lead.createdBy,
          action: ActivityAction.STATUS_CHANGED,
          message: `Status updated to ${lead.status}`,
          metadata: { to: lead.status }
        });

        // Add a note
        await LeadNote.create({
          leadId: lead._id,
          userId: lead.createdBy,
          content: `Highly interested in the premium package. Scheduled a follow-up call.`,
        });

        await ActivityLog.create({
          leadId: lead._id,
          userId: lead.createdBy,
          action: ActivityAction.NOTE_ADDED,
          message: 'Added a note regarding package interest',
        });
      }
    }

    console.log('Activity logs and notes generated.');
    console.log('Seeding completed successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seed();
