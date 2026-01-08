import { Notification } from '../models/Notification.js';

export const notificationService = {
  async createNotification(notificationData) {
    const notification = await Notification.create(notificationData);
    return notification;
  },

  async createBulkNotifications(notificationsData) {
    const notifications = await Notification.insertMany(notificationsData);
    return notifications;
  },

  async getUserNotifications(userId, filters = {}) {
    const query = { user: userId };

    if (filters.isRead !== undefined) {
      query.isRead = filters.isRead;
    }

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(filters.limit || 50);

    return notifications;
  },

  async markAsRead(notificationId, userId) {
    const notification = await Notification.findOneAndUpdate(
      { _id: notificationId, user: userId },
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      throw new Error('Notification not found');
    }

    return notification;
  },

  async markAllAsRead(userId) {
    await Notification.updateMany({ user: userId, isRead: false }, { isRead: true });

    return { message: 'All notifications marked as read' };
  },

  async getUnreadCount(userId) {
    const count = await Notification.countDocuments({ user: userId, isRead: false });
    return count;
  },

  async deleteNotification(notificationId, userId) {
    const notification = await Notification.findOneAndDelete({
      _id: notificationId,
      user: userId,
    });

    if (!notification) {
      throw new Error('Notification not found');
    }

    return notification;
  },

  // Helper to notify eligible students about new drive
  async notifyEligibleStudents(studentIds, driveData) {
    const notifications = studentIds.map((studentId) => ({
      user: studentId,
      message: `New placement drive: ${driveData.companyName} - ${driveData.jobRole}`,
      type: 'drive',
      meta: {
        driveId: driveData._id,
        companyName: driveData.companyName,
      },
    }));

    return await this.createBulkNotifications(notifications);
  },

  // Helper to notify student about status change
  async notifyStatusChange(studentId, applicationData, driveData) {
    const statusMessages = {
      shortlisted: 'Your application has been shortlisted',
      interview: 'You have been called for an interview',
      selected: 'Congratulations! You have been selected',
      rejected: 'Your application was not successful this time',
    };

    return await this.createNotification({
      user: studentId,
      message: `${driveData.companyName}: ${statusMessages[applicationData.status]}`,
      type: 'status',
      meta: {
        driveId: driveData._id,
        applicationId: applicationData._id,
        companyName: driveData.companyName,
        newStatus: applicationData.status,
      },
    });
  },
};
