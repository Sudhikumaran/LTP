import { asyncHandler } from '../utils/asyncHandler.js';
import { driveService } from '../services/driveService.js';
import { notificationService } from '../services/notificationService.js';

export const driveController = {
  createDrive: asyncHandler(async (req, res) => {
    const drive = await driveService.createDrive(req.body, req.user.userId);

    // Get eligible students and notify them
    const eligibleStudentIds = await driveService.getEligibleStudents(drive._id);
    
    if (eligibleStudentIds.length > 0) {
      await notificationService.notifyEligibleStudents(eligibleStudentIds, drive);

      // Emit Socket.IO event (will be handled in socket service)
      if (req.io) {
        eligibleStudentIds.forEach((studentId) => {
          req.io.to(`user:${studentId}`).emit('drive:new', {
            drive: drive.toObject(),
          });
        });
      }
    }

    res.status(201).json({
      success: true,
      message: 'Placement drive created successfully',
      data: drive,
    });
  }),

  getAllDrives: asyncHandler(async (req, res) => {
    const { status } = req.query;
    const drives = await driveService.getAllDrives({ status });

    res.json({
      success: true,
      data: drives,
    });
  }),

  getDriveById: asyncHandler(async (req, res) => {
    const drive = await driveService.getDriveById(req.params.id);

    res.json({
      success: true,
      data: drive,
    });
  }),

  updateDrive: asyncHandler(async (req, res) => {
    const drive = await driveService.updateDrive(req.params.id, req.body);

    // Emit Socket.IO event for drive update
    if (req.io) {
      req.io.to(`drive:${drive._id}`).emit('drive:updated', {
        drive: drive.toObject(),
      });
    }

    res.json({
      success: true,
      message: 'Placement drive updated successfully',
      data: drive,
    });
  }),

  deleteDrive: asyncHandler(async (req, res) => {
    await driveService.deleteDrive(req.params.id);

    res.json({
      success: true,
      message: 'Placement drive deleted successfully',
    });
  }),

  getEligibleDrives: asyncHandler(async (req, res) => {
    const drives = await driveService.getEligibleDrives(req.user.userId);

    res.json({
      success: true,
      data: drives,
    });
  }),
};
