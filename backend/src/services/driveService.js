import { PlacementDrive } from '../models/PlacementDrive.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { User } from '../models/User.js';

export const driveService = {
  async createDrive(driveData, adminId) {
    const drive = await PlacementDrive.create({
      ...driveData,
      createdBy: adminId,
    });

    return drive;
  },

  async getAllDrives(filters = {}) {
    const query = {};

    if (filters.status) {
      query.status = filters.status;
    }

    const drives = await PlacementDrive.find(query)
      .sort({ createdAt: -1 })
      .populate('createdBy', 'email');

    return drives;
  },

  async getDriveById(driveId) {
    const drive = await PlacementDrive.findById(driveId).populate('createdBy', 'email');

    if (!drive) {
      throw new Error('Placement drive not found');
    }

    return drive;
  },

  async updateDrive(driveId, updateData) {
    const drive = await PlacementDrive.findByIdAndUpdate(driveId, updateData, {
      new: true,
      runValidators: true,
    });

    if (!drive) {
      throw new Error('Placement drive not found');
    }

    return drive;
  },

  async deleteDrive(driveId) {
    const drive = await PlacementDrive.findByIdAndDelete(driveId);

    if (!drive) {
      throw new Error('Placement drive not found');
    }

    return drive;
  },

  async getEligibleDrives(userId) {
    const profile = await StudentProfile.findOne({ user: userId });

    if (!profile) {
      throw new Error('Student profile not found');
    }

    const eligibleDrives = await PlacementDrive.find({
      status: 'open',
      deadline: { $gte: new Date() },
      'eligibility.minCgpa': { $lte: profile.cgpa },
      'eligibility.departments': profile.department,
      'eligibility.batches': profile.batch,
    }).sort({ createdAt: -1 });

    // Further filter by skills if required
    const filteredDrives = eligibleDrives.filter((drive) => {
      if (drive.eligibility.skills.length === 0) {
        return true; // No skill requirement
      }

      // Check if student has at least one required skill
      return drive.eligibility.skills.some((skill) =>
        profile.skills.some((studentSkill) => 
          studentSkill.toLowerCase().includes(skill.toLowerCase())
        )
      );
    });

    return filteredDrives;
  },

  async getEligibleStudents(driveId) {
    const drive = await PlacementDrive.findById(driveId);

    if (!drive) {
      throw new Error('Placement drive not found');
    }

    const query = {
      cgpa: { $gte: drive.eligibility.minCgpa },
      department: { $in: drive.eligibility.departments },
      batch: { $in: drive.eligibility.batches },
    };

    const profiles = await StudentProfile.find(query)
      .populate('user', 'email isActive')
      .lean();

    // Filter by skills if required
    let eligibleProfiles = profiles.filter((profile) => profile.user.isActive);

    if (drive.eligibility.skills.length > 0) {
      eligibleProfiles = eligibleProfiles.filter((profile) =>
        drive.eligibility.skills.some((skill) =>
          profile.skills.some((studentSkill) =>
            studentSkill.toLowerCase().includes(skill.toLowerCase())
          )
        )
      );
    }

    return eligibleProfiles.map((profile) => profile.user._id);
  },
};
