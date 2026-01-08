import axiosInstance from '../config/axios';

const API_URL = '/drives';

export const driveAPI = {
  getAllDrives: () => {
    return axiosInstance.get(`${API_URL}`);
  },

  getEligibleDrives: () => {
    return axiosInstance.get(`${API_URL}/eligible`);
  },

  getDriveById: (id) => {
    return axiosInstance.get(`${API_URL}/${id}`);
  },

  createDrive: (data) => {
    return axiosInstance.post(`${API_URL}`, data);
  },

  updateDrive: (id, data) => {
    return axiosInstance.put(`${API_URL}/${id}`, data);
  },

  deleteDrive: (id) => {
    return axiosInstance.delete(`${API_URL}/${id}`);
  },

  getDriveApplicants: (driveId, status = null) => {
    const params = status ? `?status=${status}` : '';
    return axiosInstance.get(`${API_URL}/${driveId}/applicants${params}`);
  },

  updateDriveStatus: (id, status) => {
    return axiosInstance.patch(`${API_URL}/${id}/status`, { status });
  },
};

export default driveAPI;
