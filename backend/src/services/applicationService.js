import { Application } from '../models/Application.js';
import { PlacementDrive } from '../models/PlacementDrive.js';
import { StudentProfile } from '../models/StudentProfile.js';

export const applicationService = {
  async applyToDrive(userId, driveId) {
    // Check if drive exists and is open
    const drive = await PlacementDrive.findById(driveId);

    if (!drive) {
      throw new Error('Placement drive not found');
    }

    if (drive.status !== 'open') {
      throw new Error('This placement drive is closed');
    }

    if (new Date() > drive.deadline) {
      throw new Error('Application deadline has passed');
    }

    // Check eligibility
    const profile = await StudentProfile.findOne({ user: userId });

    if (!profile) {
      throw new Error('Student profile not found');
    }

    if (profile.cgpa < drive.eligibility.minCgpa) {
      throw new Error('You do not meet the minimum CGPA requirement');
    }

    if (!drive.eligibility.departments.includes(profile.department)) {
      throw new Error('Your department is not eligible for this drive');
    }

    if (!drive.eligibility.batches.includes(profile.batch)) {
      throw new Error('Your batch is not eligible for this drive');
    }

    if (drive.eligibility.skills.length > 0) {
      const hasRequiredSkill = drive.eligibility.skills.some((skill) =>
        profile.skills.some((studentSkill) =>
          studentSkill.toLowerCase().includes(skill.toLowerCase())
        )
      );

      if (!hasRequiredSkill) {
        throw new Error('You do not have the required skills for this drive');
      }
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      student: userId,
      drive: driveId,
    });

    if (existingApplication) {
      throw new Error('You have already applied to this drive');
    }

    // Create application
    const application = await Application.create({
      student: userId,
      drive: driveId,
      status: 'applied',
    });

    // Increment applicants count
    await PlacementDrive.findByIdAndUpdate(driveId, {
      $inc: { applicantsCount: 1 },
    });

    return application;
  },

  async withdrawApplication(userId, applicationId) {
    const application = await Application.findOne({
      _id: applicationId,
      student: userId,
    });

    if (!application) {
      throw new Error('Application not found');
    }

    if (application.status !== 'applied') {
      throw new Error('Cannot withdraw application after it has been processed');
    }

    await Application.findByIdAndDelete(applicationId);

    // Decrement applicants count
    await PlacementDrive.findByIdAndUpdate(application.drive, {
      $inc: { applicantsCount: -1 },
    });

    return { message: 'Application withdrawn successfully' };
  },

  async getApplicationsByDrive(driveId, filters = {}) {
    const query = { drive: driveId };

    if (filters.status) {
      query.status = filters.status;
    }

    const applications = await Application.find(query)
      .populate({
        path: 'student',
        select: 'email',
        populate: {
          path: 'user',
          model: 'StudentProfile',
          select: 'name department batch cgpa skills phone resumeUrl',
        },
      })
      .sort({ appliedAt: -1 });

    // Manually populate student profile
    const populatedApplications = await Promise.all(
      applications.map(async (app) => {
        const profile = await StudentProfile.findOne({ user: app.student._id }).lean();
        return {
          ...app.toObject(),
          studentProfile: profile,
        };
      })
    );

    return populatedApplications;
  },

  async getStudentApplications(userId, filters = {}) {
    const query = { student: userId };

    if (filters.status) {
      query.status = filters.status;
    }

    const applications = await Application.find(query)
      .populate('drive')
      .sort({ appliedAt: -1 });

    return applications;
  },

  async updateApplicationStatus(applicationId, newStatus, changedBy) {
    const application = await Application.findById(applicationId);

    if (!application) {
      throw new Error('Application not found');
    }

    application.status = newStatus;
    application.statusHistory.push({
      status: newStatus,
      changedAt: new Date(),
      changedBy,
    });

    await application.save();

    return application;
  },

  async getApplicationStats(driveId) {
    const stats = await Application.aggregate([
      { $match: { drive: driveId } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const statsMap = {
      applied: 0,
      shortlisted: 0,
      interview: 0,
      selected: 0,
      rejected: 0,
    };

    stats.forEach((stat) => {
      statsMap[stat._id] = stat.count;
    });

    return statsMap;
  },
};
