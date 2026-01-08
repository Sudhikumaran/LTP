import api from './axios';

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  refresh: () => api.post('/auth/refresh'),
};

export const profileAPI = {
  getProfile: () => api.get('/profile/me'),
  updateProfile: (data) => api.put('/profile/me', data),
  uploadResume: (formData) =>
    api.post('/profile/resume', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteResume: () => api.delete('/profile/resume'),
};

export const driveAPI = {
  getAllDrives: (params) => api.get('/drives', { params }),
  getDriveById: (id) => api.get(`/drives/${id}`),
  getEligibleDrives: () => api.get('/drives/eligible'),
  createDrive: (data) => api.post('/drives', data),
  updateDrive: (id, data) => api.patch(`/drives/${id}`, data),
  deleteDrive: (id) => api.delete(`/drives/${id}`),
};

export const applicationAPI = {
  applyToDrive: (driveId) => api.post('/applications', { driveId }),
  withdrawApplication: (id) => api.delete(`/applications/${id}`),
  getMyApplications: (params) => api.get('/applications/me', { params }),
  getApplicationsByDrive: (driveId, params) =>
    api.get(`/applications/drive/${driveId}`, { params }),
  updateApplicationStatus: (id, status) =>
    api.patch(`/applications/${id}/status`, { status }),
  getApplicationStats: (driveId) => api.get(`/applications/drive/${driveId}/stats`),
  exportApplications: (driveId) =>
    api.get(`/applications/drive/${driveId}/export`, {
      responseType: 'blob',
    }),
};

export const notificationAPI = {
  getNotifications: (params) => api.get('/notifications', { params }),
  getUnreadCount: () => api.get('/notifications/unread-count'),
  markAsRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllAsRead: () => api.patch('/notifications/read-all'),
  deleteNotification: (id) => api.delete(`/notifications/${id}`),
};

export const analyticsAPI = {
  getSummary: () => api.get('/analytics/summary'),
  getDepartmentStats: () => api.get('/analytics/department'),
  getDriveStats: () => api.get('/analytics/drives'),
};
