// ── Mock data shared across all pages ──────────────────────────────────────

export const STUDENTS = [
  { id: '001', name: 'Aria Sharma', grade: 'CSE-A-2024', email: 'aria.sharma@school.edu', phone: '+91 98400 11111', status: 'active', gpa: 3.8, attendance: 94, dob: '2008-03-15', address: '12 MG Road, Hyderabad', guardian: 'Rajesh Sharma', guardianPhone: '+91 98400 22222', photo: 'AS' },
  { id: '002', name: 'Leo Mendes', grade: 'MECH-B-2023', email: 'leo.mendes@school.edu', phone: '+91 98400 33333', status: 'active', gpa: 3.5, attendance: 88, dob: '2007-07-22', address: '45 Jubilee Hills, Hyderabad', guardian: 'Ana Mendes', guardianPhone: '+91 98400 44444', photo: 'LM' },
  { id: '003', name: 'Priya Nair', grade: 'DS-C-2025', email: 'priya.nair@school.edu', phone: '+91 98400 55555', status: 'inactive', gpa: 2.9, attendance: 72, dob: '2009-11-05', address: '78 Banjara Hills, Hyderabad', guardian: 'Suresh Nair', guardianPhone: '+91 98400 66666', photo: 'PN' },
  { id: '004', name: 'Omar Farouk', grade: 'AIML-A-2022', email: 'omar.farouk@school.edu', phone: '+91 98400 77777', status: 'active', gpa: 4.0, attendance: 98, dob: '2006-01-18', address: '33 Madhapur, Hyderabad', guardian: 'Fatima Farouk', guardianPhone: '+91 98400 88888', photo: 'OF' },
  { id: '005', name: 'Sonia Verma', grade: 'CSE-B-2024', email: 'sonia.verma@school.edu', phone: '+91 98400 99999', status: 'active', gpa: 3.2, attendance: 85, dob: '2008-06-30', address: '55 Kondapur, Hyderabad', guardian: 'Vikram Verma', guardianPhone: '+91 98401 00000', photo: 'SV' },
  { id: '006', name: 'Kai Tanaka', grade: 'MECH-A-2023', email: 'kai.tanaka@school.edu', phone: '+91 98401 11111', status: 'active', gpa: 3.7, attendance: 91, dob: '2007-09-12', address: '22 Gachibowli, Hyderabad', guardian: 'Yuki Tanaka', guardianPhone: '+91 98401 22222', photo: 'KT' },
  { id: '007', name: 'Maya Patel', grade: 'DS-A-2025', email: 'maya.patel@school.edu', phone: '+91 98401 33333', status: 'active', gpa: 3.6, attendance: 90, dob: '2009-04-25', address: '67 HITEC City, Hyderabad', guardian: 'Nirav Patel', guardianPhone: '+91 98401 44444', photo: 'MP' },
  { id: '008', name: 'James Okafor', grade: 'CIVIL-B-2022', email: 'james.okafor@school.edu', phone: '+91 98401 55555', status: 'suspended', gpa: 2.1, attendance: 61, dob: '2006-12-03', address: '89 Kukatpally, Hyderabad', guardian: 'Chukwu Okafor', guardianPhone: '+91 98401 66666', photo: 'JO' },
]



export const MESSAGES = [
  { id: 'm1', from: 'Rajesh Sharma', role: 'Parent', subject: 'Aria\'s performance', preview: 'Hello, I wanted to discuss Aria\'s recent test scores...', time: '10:32 AM', unread: true, thread: 3 },
  { id: 'm2', from: 'Ms. Preethi K.', role: 'Teacher', subject: 'Timetable conflict', preview: 'There seems to be a clash in Period 4 on Wednesday...', time: '9:14 AM', unread: true, thread: 1 },
  { id: 'm3', from: 'Omar Farouk', role: 'Student', subject: 'Leave application', preview: 'I request 2 days leave for my sister\'s wedding...', time: 'Yesterday', unread: false, thread: 2 },
  { id: 'm4', from: 'Admin Office', role: 'Admin', subject: 'Board meeting reminder', preview: 'Reminder: Board meeting is scheduled for Friday 3 PM...', time: 'Yesterday', unread: false, thread: 1 },
  { id: 'm5', from: 'Vikram Verma', role: 'Parent', subject: 'Sonia\'s attendance', preview: 'Could you explain the attendance policy for...', time: 'Mon', unread: false, thread: 5 },
]

export const TIMETABLE_EVENTS = [
  { id: 'e1', subject: 'Mathematics', teacher: 'Mr. Arjun', day: 1, period: 0, color: '#DBEAFE', border: '#3B82F6', grade: 'CSE-A-2024' },
  { id: 'e2', subject: 'English', teacher: 'Ms. Preethi', day: 1, period: 2, color: '#D1FAE5', border: '#10B981', grade: 'CSE-A-2024' },
  { id: 'e3', subject: 'Physics', teacher: 'Dr. Rao', day: 2, period: 1, color: '#FEF3C7', border: '#F59E0B', grade: 'CSE-A-2024' },
  { id: 'e4', subject: 'Biology', teacher: 'Ms. Latha', day: 2, period: 3, color: '#FFE4E6', border: '#F43F5E', grade: 'CSE-A-2024' },
  { id: 'e5', subject: 'CS', teacher: 'Mr. Krish', day: 3, period: 0, color: '#F3E8FF', border: '#A855F7', grade: 'CSE-A-2024' },
  { id: 'e6', subject: 'History', teacher: 'Ms. Rekha', day: 3, period: 2, color: '#FFF7ED', border: '#F97316', grade: 'CSE-A-2024' },
  { id: 'e7', subject: 'Mathematics', teacher: 'Mr. Arjun', day: 4, period: 1, color: '#DBEAFE', border: '#3B82F6', grade: 'CSE-A-2024' },
  { id: 'e8', subject: 'English', teacher: 'Ms. Preethi', day: 4, period: 3, color: '#D1FAE5', border: '#10B981', grade: 'CSE-A-2024' },
  { id: 'e9', subject: 'Physics', teacher: 'Dr. Rao', day: 5, period: 0, color: '#FEF3C7', border: '#F59E0B', grade: 'CSE-A-2024' },
  { id: 'e10', subject: 'CS', teacher: 'Mr. Krish', day: 5, period: 2, color: '#F3E8FF', border: '#A855F7', grade: 'CSE-A-2024' },
]

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
export const PERIODS = ['Period 1 (8:00)', 'Period 2 (9:00)', 'Period 3 (10:00)', 'Period 4 (11:00)', 'Period 5 (12:00)']

export const NOTIFICATIONS = [
  { id: 'n1', title: 'New Message', content: 'Rajesh Sharma sent a message regarding Aria\'s test scores.', time: 'Just now', type: 'message', unread: true },

  { id: 'n3', title: 'System Update', content: 'EduCMS v2.4 has been successfully deployed.', time: '5 hours ago', type: 'system', unread: false },
  { id: 'n4', title: 'Holiday Notice', content: 'The school will remain closed this Friday for Public Holiday.', time: 'Yesterday', type: 'announcement', unread: false },
  { id: 'n5', title: 'Attendance Alert', content: 'Overall attendance dropped by 2% this week.', time: '2 days ago', type: 'alert', unread: false },
]
