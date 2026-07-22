import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = (username, password) => api.post('/auth/login', { username, password });
export const getProfile = () => api.get('/student/profile');
export const getAttendance = () => api.get('/attendance/');
export const getExams = () => api.get('/exams/');
export const getFees = () => api.get('/fees/');
export const payFees = (data) => api.post('/fees/pay', data);
export const getTimetable = () => api.get('/timetable/');

// Admin & Student Data APIs
export const getStudents = () => api.get('/students');
export const createStudent = (data) => api.post('/students', data);
export const getStudent = (id) => api.get(`/students/${id}`);
export const updateStudent = (id, data) => api.put(`/students/${id}`, data);
export const deleteStudent = (id) => api.delete(`/students/${id}`);
export const getMessages = () => api.get('/messages');
export const getNotifications = () => api.get('/notifications');
export const createNotification = (data) => api.post('/notifications', data);
export const deleteNotification = (id) => api.delete(`/notifications/${id}`);
export const getBroadcasts = () => api.get('/broadcasts');
export const sendBroadcast = (data) => api.post('/broadcasts', data);
export const getTimetableEvents = () => api.get('/timetable/events');
export const saveTimetableEvents = (events) => api.post('/timetable/events', { events });

// Super Admin API
export const getAdmins = () => api.get('/superadmin/admins');
export const createAdmin = (data) => api.post('/superadmin/admins', data);
export const updateAdmin = (id, data) => api.put(`/superadmin/admins/${id}`, data);
export const deleteAdmin = (id) => api.delete(`/superadmin/admins/${id}`);
export const getActivityLog = () => api.get('/superadmin/activity');

export default api;
