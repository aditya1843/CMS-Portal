import axios from 'axios';


const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

// Mock Admin Accounts (managed by Super Admin)
let MOCK_ADMINS = [
  { id: 1, name: 'Admin User', email: 'admin@samvidha.edu', role: 'admin', status: 'Active', department: 'Computer Science', lastLogin: '2026-07-20', permissions: ['students', 'timetable', 'notifications'] },
  { id: 2, name: 'Dr. R. Sharma', email: 'rsharma@samvidha.edu', role: 'admin', status: 'Active', department: 'Examinations', lastLogin: '2026-07-19', permissions: ['students', 'exams', 'results'] },
  { id: 3, name: 'Prof. K. Reddy', email: 'kreddy@samvidha.edu', role: 'admin', status: 'Inactive', department: 'Finance', lastLogin: '2026-07-10', permissions: ['fees'] },
  { id: 4, name: 'Ms. P. Nair', email: 'pnair@samvidha.edu', role: 'admin', status: 'Active', department: 'Library', lastLogin: '2026-07-18', permissions: ['students', 'library'] },
];

const MOCK_ACTIVITY_LOG = [
  { id: 1, adminId: 1, action: 'Updated student attendance', timestamp: '2026-07-20 09:15', module: 'Attendance' },
  { id: 2, adminId: 2, action: 'Published exam results for Semester 5', timestamp: '2026-07-19 14:30', module: 'Exams' },
  { id: 3, adminId: 1, action: 'Added 3 new notifications', timestamp: '2026-07-19 11:00', module: 'Notifications' },
  { id: 4, adminId: 4, action: 'Issued 2 library books', timestamp: '2026-07-18 16:45', module: 'Library' },
];

// Mock Data
const MOCK_DATA = {
  '/auth/login': {
    access_token: 'mock_jwt_token_' + Date.now(),
    token_type: 'bearer',
    user: {
      name: 'Student User',
      roll_number: '123456',
      branch: 'Computer Science and Engineering',
      role: 'student'
    }
  },
  '/student/profile': {
    name: "Student User",
    roll_number: "123456",
    branch: "Computer Science and Engineering",
    semester: "6",
    email: "student@example.com",
    phone: "+91 9876543210",
    address: "Hyderabad, Telangana",
    cgpa: 8.75,
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  '/attendance/': {
    overall_percentage: 82.5,
    subjects: [
      { name: "Compiler Design", code: "CS301", attended: 35, total: 40, percentage: 87.5 },
      { name: "Web Technologies", code: "CS302", attended: 30, total: 40, percentage: 75.0 },
      { name: "Machine Learning", code: "CS303", attended: 38, total: 45, percentage: 84.4 },
      { name: "Computer Networks", code: "CS304", attended: 20, total: 35, percentage: 57.1 },
      { name: "Software Engineering", code: "CS305", attended: 40, total: 42, percentage: 95.2 }
    ]
  },
  '/exams/': {
    upcoming: [
      { name: "Mid Term 2 - Compiler Design", date: "2026-05-10", status: "Registered", type: "Theory" },
      { name: "Mid Term 2 - Web Technologies", date: "2026-05-12", status: "Registered", type: "Theory" }
    ],
    results: [
      { semester: "5", gpa: 8.5, status: "Pass" },
      { semester: "4", gpa: 8.8, status: "Pass" },
      { semester: "3", gpa: 8.2, status: "Pass" }
    ]
  },
  '/fees/': {
    summary: { total_due: 25000, total_paid: 75000, due_date: "2026-06-01" },
    breakdown: [
      { type: "Tuition Fee", amount: 80000, status: "Partial", paid: 60000 },
      { type: "Bus Fee", amount: 15000, status: "Paid", paid: 15000 },
      { type: "Library Fee", amount: 5000, status: "Pending", paid: 0 }
    ],
    history: [
      { date: "2025-08-15", amount: 50000, receipt_no: "REC12345", method: "Online" },
      { date: "2025-09-10", amount: 25000, receipt_no: "REC12346", method: "Online" }
    ]
  },
  '/timetable/': {
    schedule: [
      {
        day: "Monday",
        slots: [
          { time: "09:00 - 10:00", subject: "Compiler Design", faculty: "Dr. A. Sharma", room: "A-201" },
          { time: "10:00 - 11:00", subject: "Web Technologies", faculty: "Prof. B. Kumar", room: "A-202" },
          { time: "11:15 - 12:15", subject: "Machine Learning", faculty: "Dr. C. Rao", room: "A-203" },
          { time: "13:00 - 15:00", subject: "WT Lab", faculty: "Prof. B. Kumar", room: "Lab-1" }
        ]
      },
      {
        day: "Tuesday",
        slots: [
          { time: "09:00 - 10:00", subject: "Computer Networks", faculty: "Dr. D. Singh", room: "A-204" },
          { time: "10:00 - 11:00", subject: "Software Engineering", faculty: "Prof. E. Reddy", room: "A-205" },
          { time: "11:15 - 12:15", subject: "Compiler Design", faculty: "Dr. A. Sharma", room: "A-201" },
          { time: "13:00 - 15:00", subject: "CN Lab", faculty: "Dr. D. Singh", room: "Lab-2" }
        ]
      },
      {
        day: "Wednesday",
        slots: [
          { time: "09:00 - 10:00", subject: "Machine Learning", faculty: "Dr. C. Rao", room: "A-203" },
          { time: "10:00 - 11:00", subject: "Compiler Design", faculty: "Dr. A. Sharma", room: "A-201" },
          { time: "11:15 - 12:15", subject: "Computer Networks", faculty: "Dr. D. Singh", room: "A-204" },
          { time: "13:00 - 15:00", subject: "ML Lab", faculty: "Dr. C. Rao", room: "Lab-3" }
        ]
      },
      {
        day: "Thursday",
        slots: [
          { time: "09:00 - 10:00", subject: "Web Technologies", faculty: "Prof. B. Kumar", room: "A-202" },
          { time: "10:00 - 11:00", subject: "Software Engineering", faculty: "Prof. E. Reddy", room: "A-205" },
          { time: "11:15 - 12:15", subject: "Compiler Design", faculty: "Dr. A. Sharma", room: "A-201" },
          { time: "13:00 - 15:00", subject: "SE Lab", faculty: "Prof. E. Reddy", room: "Lab-4" }
        ]
      },
      {
        day: "Friday",
        slots: [
          { time: "09:00 - 10:00", subject: "Computer Networks", faculty: "Dr. D. Singh", room: "A-204" },
          { time: "10:00 - 11:00", subject: "Machine Learning", faculty: "Dr. C. Rao", room: "A-203" },
          { time: "11:15 - 12:15", subject: "Web Technologies", faculty: "Prof. B. Kumar", room: "A-202" },
          { time: "13:00 - 15:00", subject: "Mini Project", faculty: "Dr. A. Sharma", room: "Lab-1" }
        ]
      },
      {
        day: "Saturday",
        slots: [
          { time: "09:00 - 10:00", subject: "Software Engineering", faculty: "Prof. E. Reddy", room: "A-205" },
          { time: "10:00 - 12:00", subject: "Aptitude Training", faculty: "Mr. T. Verma", room: "Seminar Hall" },
          { time: "13:00 - 15:00", subject: "Sports / Library", faculty: "Staff", room: "Ground" }
        ]
      }
    ]
  }
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Mock Response Interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // If backend is down or not found, try to return mock data
    const { config } = error;
    
    // Ensure config exists and handle potential relative URLs
    if (!config || !config.url) return Promise.reject(error);
    
    const url = config.url.replace(config.baseURL, '').split('?')[0];
    
    // Specific logic for login mock
    if (url === '/auth/login') {
      const { username, password } = JSON.parse(config.data);

      // Super Admin login
      const isSuperAdmin = (username === 'superadmin' && password === 'super@123');
      if (isSuperAdmin) {
        const token = 'superadmin_mock_token_' + Date.now();
        localStorage.setItem('token', token);
        return {
          data: {
            access_token: token,
            token_type: 'bearer',
            user: { name: 'Super Administrator', username: 'superadmin', role: 'superadmin' }
          },
          status: 200, statusText: 'OK', headers: {}, config,
        };
      }
      
      // Simplified login: allow specific mock credentials
      const isStudent = (username === '123456' && (password === '123456' || password === 'passkey' || password === 'admin123'));
      const isAdmin = (username === '12345' && password === '12345');

      if (isStudent || isAdmin) {
        console.warn(`[MOCK MODE] Successful mock login for: ${username}`);
        const token = (isAdmin ? 'admin_mock_token_' : 'mock_jwt_token_') + Date.now();
        const data = isStudent ? MOCK_DATA[url] : {
          access_token: token,
          token_type: 'bearer',
          user: {
            name: 'Admin User',
            roll_number: '12345',
            role: 'admin'
          }
        };
        return {
          data: data,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: config,
        };
      } else {
        return Promise.reject({
          response: {
            status: 401,
            data: { detail: 'Invalid credentials (Mock Mode)' }
          }
        });
      }
    }

    // Super Admin - Get all admins
    if (url === '/superadmin/admins' && config.method === 'get') {
      return { data: MOCK_ADMINS, status: 200, statusText: 'OK', headers: {}, config };
    }

    // Super Admin - Create admin
    if (url === '/superadmin/admins' && config.method === 'post') {
      const newAdmin = { id: Date.now(), ...JSON.parse(config.data), status: 'Active', lastLogin: '—' };
      MOCK_ADMINS = [...MOCK_ADMINS, newAdmin];
      return { data: newAdmin, status: 201, statusText: 'Created', headers: {}, config };
    }

    // Super Admin - Update admin (PUT /superadmin/admins/:id)
    const updateMatch = url.match(/^\/superadmin\/admins\/(\d+)$/);
    if (updateMatch && config.method === 'put') {
      const id = parseInt(updateMatch[1]);
      MOCK_ADMINS = MOCK_ADMINS.map(a => a.id === id ? { ...a, ...JSON.parse(config.data) } : a);
      return { data: MOCK_ADMINS.find(a => a.id === id), status: 200, statusText: 'OK', headers: {}, config };
    }

    // Super Admin - Delete admin
    if (updateMatch && config.method === 'delete') {
      const id = parseInt(updateMatch[1]);
      MOCK_ADMINS = MOCK_ADMINS.filter(a => a.id !== id);
      return { data: { success: true }, status: 200, statusText: 'OK', headers: {}, config };
    }

    // Super Admin - Activity log
    if (url === '/superadmin/activity') {
      return { data: MOCK_ACTIVITY_LOG, status: 200, statusText: 'OK', headers: {}, config };
    }

    if (url === '/fees/pay') {
      return {
        data: { success: true, transaction_id: 'TXN' + Date.now(), message: 'Payment Successful' },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: config
      };
    }
    
    const token = localStorage.getItem('token');
    const isAdmin = token && token.startsWith('admin_mock_token');

    if (MOCK_DATA[url]) {
      console.warn(`[MOCK MODE] Returning mock data for: ${url}`);
      let data = MOCK_DATA[url];
      
      if (isAdmin) {
        // Return empty data for Admin
        if (url === '/student/profile') {
          data = { name: 'Admin User', roll_number: '12345', role: 'admin', branch: 'Administration', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin' };
        } else if (url === '/attendance/') {
          data = { overall_percentage: 0, subjects: [] };
        } else if (url === '/exams/') {
          data = { upcoming: [], results: [] };
        } else if (url === '/fees/') {
          data = { summary: { total_due: 0, total_paid: 0 }, breakdown: [], history: [] };
        } else if (url === '/timetable/') {
          data = { schedule: [] };
        }
      }

      return {
        data: data,
        status: 200,
        statusText: 'OK',
        headers: {},
        config: config,
      };
    }
    
    return Promise.reject(error);
  }
);

export const login = (username, password) => api.post('/auth/login', { username, password });
export const getProfile = () => api.get('/student/profile');
export const getAttendance = () => api.get('/attendance/');
export const getExams = () => api.get('/exams/');
export const getFees = () => api.get('/fees/');
export const payFees = (data) => api.post('/fees/pay', data);
export const getTimetable = () => api.get('/timetable/');

// Super Admin API
export const getAdmins = () => api.get('/superadmin/admins');
export const createAdmin = (data) => api.post('/superadmin/admins', data);
export const updateAdmin = (id, data) => api.put(`/superadmin/admins/${id}`, data);
export const deleteAdmin = (id) => api.delete(`/superadmin/admins/${id}`);
export const getActivityLog = () => api.get('/superadmin/activity');

export default api;

