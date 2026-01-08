import { asyncHandler } from '../utils/asyncHandler.js';
import { applicationService } from '../services/applicationService.js';
import { notificationService } from '../services/notificationService.js';
import { PlacementDrive } from '../models/PlacementDrive.js';
import { stringify } from 'csv-stringify';

export const applicationController = {
  applyToDrive: asyncHandler(async (req, res) => {
    const { driveId } = req.body;
    const application = await applicationService.applyToDrive(req.user.userId, driveId);

    // Populate for response
    await application.populate('drive');

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      data: application,
    });
  }),

  withdrawApplication: asyncHandler(async (req, res) => {
    const result = await applicationService.withdrawApplication(
      req.user.userId,
      req.params.id
    );

    res.json({
      success: true,
      ...result,
    });
  }),

  getMyApplications: asyncHandler(async (req, res) => {
    const { status } = req.query;
    const applications = await applicationService.getStudentApplications(req.user.userId, {
      status,
    });

    res.json({
      success: true,
      data: applications,
    });
  }),

  getApplicationsByDrive: asyncHandler(async (req, res) => {
    const { status } = req.query;
    const applications = await applicationService.getApplicationsByDrive(req.params.driveId, {
      status,
    });

    res.json({
      success: true,
      data: applications,
    });
  }),

  updateApplicationStatus: asyncHandler(async (req, res) => {
    const { status } = req.body;
    const application = await applicationService.updateApplicationStatus(
      req.params.id,
      status,
      req.user.userId
    );

    await application.populate('drive');
    await application.populate('student', 'email');

    // Notify student about status change
    const drive = await PlacementDrive.findById(application.drive._id);
    await notificationService.notifyStatusChange(application.student._id, application, drive);

    // Emit Socket.IO event
    if (req.io) {
      req.io.to(`user:${application.student._id}`).emit('application:status', {
        applicationId: application._id,
        driveId: application.drive._id,
        status: application.status,
        companyName: drive.companyName,
      });

      // Also emit to drive room for applicant board updates
      req.io.to(`drive:${application.drive._id}`).emit('application:updated', {
        application: application.toObject(),
      });
    }

    res.json({
      success: true,
      message: 'Application status updated successfully',
      data: application,
    });
  }),

  getApplicationStats: asyncHandler(async (req, res) => {
    const stats = await applicationService.getApplicationStats(req.params.driveId);

    res.json({
      success: true,
      data: stats,
    });
  }),

  exportApplications: asyncHandler(async (req, res) => {
    const applications = await applicationService.getApplicationsByDrive(req.params.driveId);

    const csvData = applications.map((app) => ({
      Name: app.studentProfile?.name || 'N/A',
      Email: app.student?.email || 'N/A',
      Department: app.studentProfile?.department || 'N/A',
      Batch: app.studentProfile?.batch || 'N/A',
      CGPA: app.studentProfile?.cgpa || 'N/A',
      Skills: app.studentProfile?.skills?.join(', ') || 'N/A',
      Phone: app.studentProfile?.phone || 'N/A',
      Status: app.status,
      AppliedAt: new Date(app.appliedAt).toLocaleString(),
    }));

    stringify(csvData, { header: true }, (err, output) => {
      if (err) {
        throw err;
      }

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename=applications-${req.params.driveId}.csv`
      );
      res.send(output);
    });
  }),
};
