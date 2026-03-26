import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth services
export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

// Product services
export const productService = {
  createProduct: (data) => api.post('/products', data),
  getNearbyProducts: (latitude, longitude, radius = 10, category) =>
    api.get('/products/nearby', { params: { latitude, longitude, radius, category } }),
  searchProducts: (query, category, minPrice, maxPrice) =>
    api.get('/products/search', { params: { query, category, minPrice, maxPrice } }),
  getProductById: (id) => api.get(`/products/${id}`),
  getSellerProducts: () => api.get('/products/seller/my-products'),
  updateProduct: (id, data) => api.put(`/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/products/${id}`),
  addReview: (id, data) => api.post(`/products/${id}/review`, data),
};

// Equipment services
export const equipmentService = {
  createEquipment: (data) => api.post('/equipment', data),
  getNearbyEquipment: (latitude, longitude, radius = 15, type) =>
    api.get('/equipment/nearby', { params: { latitude, longitude, radius, type } }),
  getEquipmentById: (id) => api.get(`/equipment/${id}`),
  getOwnerEquipment: () => api.get('/equipment/owner/my-equipment'),
  updateEquipment: (id, data) => api.put(`/equipment/${id}`, data),
  deleteEquipment: (id) => api.delete(`/equipment/${id}`),
  bookEquipment: (id, data) => api.post(`/equipment/${id}/book`, data),
};

// Job services
export const jobService = {
  createJob: (data) => api.post('/jobs', data),
  getNearbyJobs: (latitude, longitude, radius = 20, jobType) =>
    api.get('/jobs/nearby', { params: { latitude, longitude, radius, jobType } }),
  getJobById: (id) => api.get(`/jobs/${id}`),
  getFarmerJobs: () => api.get('/jobs/farmer/my-jobs'),
  getMyApplications: () => api.get('/jobs/my-applications'),
  updateJob: (id, data) => api.put(`/jobs/${id}`, data),
  applyForJob: (id) => api.post(`/jobs/${id}/apply`),
  updateApplicationStatus: (jobId, applicantId, data) =>
    api.put(`/jobs/${jobId}/applicant/${applicantId}`, data),
};

// Monitoring services
export const monitoringService = {
  createMonitoring: (data) => api.post('/monitor', data),
  getMonitoringByFarmer: () => api.get('/monitor/farmer'),
  getMonitoringById: (id) => api.get(`/monitor/${id}`),
  updateMonitoring: (id, data) => api.put(`/monitor/${id}`, data),
  resolveAlert: (id, alertId) => api.put(`/monitor/${id}/alert/${alertId}`),
  getHealthReport: () => api.get('/monitor/report/health'),
};

// Admin services
export const adminService = {
  getDashboard: () => api.get('/admin/dashboard'),
  getRecentActivity: () => api.get('/admin/activity'),
  getAllUsers: (role, page, limit) =>
    api.get('/admin/users', { params: { role, page, limit } }),
  getAllProducts: (status, category, page, limit) =>
    api.get('/admin/products', { params: { status, category, page, limit } }),
  removeProduct: (id, data) => api.delete(`/admin/products/${id}`, { data }),
  removeUser: (id, data) => api.delete(`/admin/users/${id}`, { data }),
  getSystemStats: () => api.get('/admin/stats'),
};

export default api;
