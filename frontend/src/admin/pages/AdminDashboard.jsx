import React, { useEffect, useState } from 'react'
import AdminLayout from '../layouts/AdminLayout'
import { StatCard, Card, Badge, Avatar } from '../components/ui'
import { Settings, Users, ClipboardList, TrendingUp, AlertCircle, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getStudents, getMessages, getNotifications } from '../../services/api'
import { NotificationList } from '../../components/Notifications'

export default function AdminDashboard() {
  const [students, setStudents] = useState([])
  const [messages, setMessages] = useState([])
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getStudents(),
      getMessages(),
      getNotifications()
    ]).then(([studentsRes, messagesRes, notificationsRes]) => {
      setStudents(studentsRes.data || [])
      setMessages(messagesRes.data || [])
      setNotifications(notificationsRes.data || [])
      setLoading(false)
    }).catch(err => {
      console.error('Failed to load dashboard data', err)
      setLoading(false)
    })
  }, [])

  const activeStudents = students.filter(s => s.status === 'active').length

  const avgAttendance = students.length > 0
    ? Math.round(students.reduce((s, st) => s + (st.attendance || 0), 0) / students.length)
    : 0
  const unread = messages.filter(m => m.unread).length

  if (loading) {
    return (
      <AdminLayout title="Dashboard">
        <div className="flex items-center justify-center h-[50vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Dashboard">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-6 mb-6 text-white relative overflow-hidden shadow-lg shadow-blue-500/20">
        <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -right-4 -bottom-12 w-56 h-56 rounded-full bg-white/5 blur-xl" />
        <div className="relative">
          <p className="text-sm text-blue-100 mb-1 font-medium">Good morning,</p>
          <h2 className="font-display text-3xl font-bold mb-4 tracking-tight">Admin User 👋</h2>
          <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-widest">
            <span className="bg-white/20 backdrop-blur-md rounded-lg px-3 py-1.5 border border-white/10">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            <span className="bg-white/20 backdrop-blur-md rounded-lg px-3 py-1.5 border border-white/10">{unread} unread messages</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Students" value={students.length} sub={`${activeStudents} active`} icon={<Users size={18} />} color="blue" />
        <StatCard label="Admin Users" value="03" sub="System access" icon={<ClipboardList size={18} />} color="amber" />
        <StatCard label="Avg. Attendance" value={`${avgAttendance}%`} sub="This semester" icon={<TrendingUp size={18} />} color="emerald" />
        <StatCard label="Alerts" value={2} sub="Need attention" icon={<AlertCircle size={18} />} color="rose" />
      </div>

      {/* 2-col layout */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Notifications */}
        <Card padding={false} className="lg:col-span-2">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50 dark:border-white/5">
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm tracking-tight">Recent Notifications</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Stay updated with latest activities</p>
            </div>
          </div>
          <div className="divide-y divide-slate-50 dark:divide-white/5">
            <NotificationList notifications={notifications} onDismiss={() => { }} />
          </div>
        </Card>

        {/* Quick actions & messages */}
        <div className="space-y-4">
          <Card>
            <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm tracking-tight mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { label: 'Add New Student', href: '/admin/students', color: 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400' },

                { label: 'Edit Timetable', href: '/admin/timetable', color: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' },

                { label: 'Add Notification', href: '/admin/notifications/add', color: 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-400' },
              ].map(a => (
                <Link key={a.href} to={a.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all hover:opacity-80 ${a.color}`}>
                  {a.label}
                  <ChevronRight size={14} />
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
