import axiosInstance from '../config/axios';

const API_URL = '/applications';

export const applicationAPI = {
  getMyApplications: () => {
    return axiosInstance.get(`${API_URL}/my-applications`);
  },

  applyForDrive: (driveId) => {
    return axiosInstance.post(`${API_URL}`, { driveId });
  },

  withdrawApplication: (applicationId) => {
    return axiosInstance.patch(`${API_URL}/${applicationId}/withdraw`);
  },

  getApplicationById: (id) => {
    return axiosInstance.get(`${API_URL}/${id}`);
  },

  updateApplicationStatus: (id, status) => {
    return axiosInstance.patch(`${API_URL}/${id}/status`, { status });
  },

  getDriveApplications: (driveId) => {
    return axiosInstance.get(`${API_URL}/drive/${driveId}`);
  },

  getApplicationStats: (driveId) => {
    return axiosInstance.get(`${API_URL}/stats/${driveId}`);
  },

  bulkUpdateStatus: (applicationIds, status) => {
    return axiosInstance.patch(`${API_URL}/bulk-update`, { applicationIds, status });
  },

  downloadApplicants: (driveId, status) => {
    return axiosInstance.get(`${API_URL}/download/${driveId}`, {
      params: { status },
      responseType: 'blob',
    });
  },
};

export default applicationAPI;
