import axiosInstance from '../config/axios';

const API_URL = '/notifications';

export const notificationAPI = {
  getNotifications: (page = 1, limit = 20) => {
    return axiosInstance.get(`${API_URL}?page=${page}&limit=${limit}`);
  },

  getUnreadCount: () => {
    return axiosInstance.get(`${API_URL}/unread-count`);
  },

  markAsRead: (id) => {
    return axiosInstance.patch(`${API_URL}/${id}/read`);
  },

  markAllAsRead: () => {
    return axiosInstance.patch(`${API_URL}/mark-all-read`);
  },

  deleteNotification: (id) => {
    return axiosInstance.delete(`${API_URL}/${id}`);
  },

  deleteAllNotifications: () => {
    return axiosInstance.delete(`${API_URL}`);
  },
};

export default notificationAPI;
