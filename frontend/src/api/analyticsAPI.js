import axiosInstance from '../config/axios';

const API_URL = '/analytics';

export const analyticsAPI = {
  getSummary: () => {
    return axiosInstance.get(`${API_URL}/summary`);
  },

  getDepartmentStats: () => {
    return axiosInstance.get(`${API_URL}/department-stats`);
  },

  getDriveStats: () => {
    return axiosInstance.get(`${API_URL}/drive-stats`);
  },

  getApplicationStats: (driveId) => {
    return axiosInstance.get(`${API_URL}/application-stats/${driveId}`);
  },

  getPlacementStats: () => {
    return axiosInstance.get(`${API_URL}/placement-stats`);
  },
};

export default analyticsAPI;
