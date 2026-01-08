import { asyncHandler } from '../utils/asyncHandler.js';
import { StudentProfile } from '../models/StudentProfile.js';
import path from 'path';
import fs from 'fs';

export const profileController = {
  getProfile: asyncHandler(async (req, res) => {
    const profile = await StudentProfile.findOne({ user: req.user.userId }).populate(
      'user',
      'email'
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found',
      });
    }

    res.json({
      success: true,
      data: profile,
    });
  }),

  updateProfile: asyncHandler(async (req, res) => {
    const { name, department, batch, cgpa, skills, phone } = req.body;

    const profile = await StudentProfile.findOneAndUpdate(
      { user: req.user.userId },
      { name, department, batch, cgpa, skills, phone },
      { new: true, runValidators: true }
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found',
      });
    }

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: profile,
    });
  }),

  uploadResume: asyncHandler(async (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded',
      });
    }

    const profile = await StudentProfile.findOne({ user: req.user.userId });

    if (!profile) {
      // Delete uploaded file if profile not found
      fs.unlinkSync(req.file.path);
      return res.status(404).json({
        success: false,
        message: 'Profile not found',
      });
    }

    // Delete old resume if exists
    if (profile.resumeUrl) {
      const oldPath = path.join(process.cwd(), profile.resumeUrl);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    // Update resume URL (relative path)
    profile.resumeUrl = req.file.path.replace(/\\/g, '/');
    await profile.save();

    res.json({
      success: true,
      message: 'Resume uploaded successfully',
      data: {
        resumeUrl: profile.resumeUrl,
      },
    });
  }),

  deleteResume: asyncHandler(async (req, res) => {
    const profile = await StudentProfile.findOne({ user: req.user.userId });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found',
      });
    }

    if (!profile.resumeUrl) {
      return res.status(400).json({
        success: false,
        message: 'No resume to delete',
      });
    }

    // Delete file
    const filePath = path.join(process.cwd(), profile.resumeUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    profile.resumeUrl = null;
    await profile.save();

    res.json({
      success: true,
      message: 'Resume deleted successfully',
    });
  }),
};
