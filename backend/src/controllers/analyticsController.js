import { asyncHandler } from '../utils/asyncHandler.js';
import { PlacementDrive } from '../models/PlacementDrive.js';
import { Application } from '../models/Application.js';
import { StudentProfile } from '../models/StudentProfile.js';

export const analyticsController = {
  getSummary: asyncHandler(async (req, res) => {
    const totalDrives = await PlacementDrive.countDocuments();
    const openDrives = await PlacementDrive.countDocuments({ status: 'open' });
    const closedDrives = await PlacementDrive.countDocuments({ status: 'closed' });
    const totalApplications = await Application.countDocuments();
    const totalStudents = await StudentProfile.countDocuments();

    // Status-wise application counts
    const applicationsByStatus = await Application.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const statusStats = {
      applied: 0,
      shortlisted: 0,
      interview: 0,
      selected: 0,
      rejected: 0,
    };

    applicationsByStatus.forEach((stat) => {
      statusStats[stat._id] = stat.count;
    });

    // Selection ratio
    const selectionRatio =
      totalApplications > 0
        ? ((statusStats.selected / totalApplications) * 100).toFixed(2)
        : 0;

    res.json({
      success: true,
      data: {
        totalDrives,
        openDrives,
        closedDrives,
        totalApplications,
        totalStudents,
        applicationsByStatus: statusStats,
        selectionRatio: `${selectionRatio}%`,
      },
    });
  }),

  getDepartmentWiseStats: asyncHandler(async (req, res) => {
    const stats = await Application.aggregate([
      {
        $lookup: {
          from: 'studentprofiles',
          localField: 'student',
          foreignField: 'user',
          as: 'profile',
        },
      },
      { $unwind: '$profile' },
      {
        $group: {
          _id: {
            department: '$profile.department',
            status: '$status',
          },
          count: { $sum: 1 },
        },
      },
      {
        $group: {
          _id: '$_id.department',
          statuses: {
            $push: {
              status: '$_id.status',
              count: '$count',
            },
          },
          total: { $sum: '$count' },
        },
      },
      { $sort: { total: -1 } },
    ]);

    res.json({
      success: true,
      data: stats,
    });
  }),

  getDriveWiseStats: asyncHandler(async (req, res) => {
    const stats = await PlacementDrive.aggregate([
      {
        $lookup: {
          from: 'applications',
          localField: '_id',
          foreignField: 'drive',
          as: 'applications',
        },
      },
      {
        $project: {
          companyName: 1,
          jobRole: 1,
          createdAt: 1,
          status: 1,
          totalApplications: { $size: '$applications' },
          selected: {
            $size: {
              $filter: {
                input: '$applications',
                as: 'app',
                cond: { $eq: ['$$app.status', 'selected'] },
              },
            },
          },
          rejected: {
            $size: {
              $filter: {
                input: '$applications',
                as: 'app',
                cond: { $eq: ['$$app.status', 'rejected'] },
              },
            },
          },
        },
      },
      { $sort: { createdAt: -1 } },
    ]);

    res.json({
      success: true,
      data: stats,
    });
  }),
};
