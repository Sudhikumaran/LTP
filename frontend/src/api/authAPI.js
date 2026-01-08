import axiosInstance from '../config/axios';

const API_URL = '/auth';

export const authAPI = {
  login: (email, password) => {
    return axiosInstance.post(`${API_URL}/login`, { email, password });
  },

  register: (userData) => {
    return axiosInstance.post(`${API_URL}/register`, userData);
  },

  logout: () => {
    return axiosInstance.post(`${API_URL}/logout`);
  },

  refreshToken: () => {
    return axiosInstance.post(`${API_URL}/refresh-token`);
  },

  verifyToken: () => {
    return axiosInstance.get(`${API_URL}/verify`);
  },

  forgotPassword: (email) => {
    return axiosInstance.post(`${API_URL}/forgot-password`, { email });
  },

  resetPassword: (token, password) => {
    return axiosInstance.post(`${API_URL}/reset-password`, { token, password });
  },
};

export default authAPI;
