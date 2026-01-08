import axiosInstance from '../config/axios';

const API_URL = '/profile';

export const profileAPI = {
  getProfile: () => {
    return axiosInstance.get(`${API_URL}`);
  },

  updateProfile: (data) => {
    return axiosInstance.put(`${API_URL}`, data);
  },

  uploadResume: (formData) => {
    return axiosInstance.post(`${API_URL}/resume`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  deleteResume: () => {
    return axiosInstance.delete(`${API_URL}/resume`);
  },

  getResumeUrl: () => {
    return axiosInstance.get(`${API_URL}/resume`);
  },
};

export default profileAPI;
