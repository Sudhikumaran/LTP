import { asyncHandler } from '../utils/asyncHandler.js';
import { notificationService } from '../services/notificationService.js';

export const notificationController = {
  getNotifications: asyncHandler(async (req, res) => {
    const { isRead, limit } = req.query;
    
    const filters = {
      isRead: isRead === 'true' ? true : isRead === 'false' ? false : undefined,
      limit: limit ? parseInt(limit) : undefined,
    };

    const notifications = await notificationService.getUserNotifications(
      req.user.userId,
      filters
    );

    res.json({
      success: true,
      data: notifications,
    });
  }),

  markAsRead: asyncHandler(async (req, res) => {
    const notification = await notificationService.markAsRead(
      req.params.id,
      req.user.userId
    );

    res.json({
      success: true,
      message: 'Notification marked as read',
      data: notification,
    });
  }),

  markAllAsRead: asyncHandler(async (req, res) => {
    const result = await notificationService.markAllAsRead(req.user.userId);

    res.json({
      success: true,
      ...result,
    });
  }),

  getUnreadCount: asyncHandler(async (req, res) => {
    const count = await notificationService.getUnreadCount(req.user.userId);

    res.json({
      success: true,
      data: { count },
    });
  }),

  deleteNotification: asyncHandler(async (req, res) => {
    await notificationService.deleteNotification(req.params.id, req.user.userId);

    res.json({
      success: true,
      message: 'Notification deleted successfully',
    });
  }),
};
