import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen, CheckCircle, FileText,
  Bell, ArrowRight, User, Clock,
  Target, GraduationCap, Calendar, TrendingUp
} from 'lucide-react';
import { getProfile, getAttendance, getNotifications } from '../../services/api';
import { Link } from 'react-router-dom';
import { Card, Badge, StatCard } from '../../admin/components/ui';
import { NotificationList } from '../../components/Notifications';

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const [attendance, setAttendance] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, attRes, notifRes] = await Promise.all([
          getProfile(),
          getAttendance(),
          getNotifications()
        ]);
        setProfile(profileRes.data);
        setAttendance(attRes.data);
        setNotifications(notifRes.data || []);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 border-4 border-blue-100 dark:border-white/5 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
      </div>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
         
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-7xl mx-auto space-y-12"
    >
      {/* Dynamic Header Section */}
      <motion.div variants={item} className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
        <div className="space-y-1">
          <p className="text-blue-600 dark:text-blue-400 font-black uppercase tracking-[0.25em] text-[10px]">Student Workspace</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Hello, {profile?.name.split(' ')[0]} <span className="inline-block animate-bounce-slow">👋</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Here's an overview of your academic progress today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end px-4 border-r border-slate-200 dark:border-white/10">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Roll Number</span>
            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{profile?.roll_number}</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/10 shadow-sm border border-slate-200 dark:border-white/10 flex items-center justify-center">
            <GraduationCap className="text-blue-600 dark:text-blue-400" size={24} />
          </div>
        </div>
      </motion.div>

      {/* Main Stats Grid */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 relative group overflow-hidden bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-600/20 dark:to-blue-700/10 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-blue-500/20 dark:shadow-none border border-transparent dark:border-blue-500/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full -mr-20 -mt-20" />
          <div className="relative flex flex-col h-full justify-between gap-12">
            <div className="flex justify-between items-start">
              <div className="space-y-4">
                <Badge className="bg-white/20 text-white border-transparent px-4 py-1.5 rounded-full text-[10px] font-black backdrop-blur-md">
                  Active Semester: {profile?.semester}
                </Badge>
                <div className="space-y-1">
                  <h3 className="text-3xl font-bold tracking-tight">{profile?.branch}</h3>
                  <p className="text-blue-100 dark:text-blue-400/80 font-medium">B.Tech Engineering • Section A</p>
                </div>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                <Target size={32} />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-blue-100 dark:text-blue-400/60 uppercase tracking-widest">Attendance</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{attendance?.overall_percentage}%</span>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-300">
                    <TrendingUp size={12} />
                    +2.4%
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-blue-100 dark:text-blue-400/60 uppercase tracking-widest">Current CGPA</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{profile?.cgpa}</span>
                  <span className="text-xs text-blue-200">/ 10.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-[2.5rem] p-8 border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col justify-between group">
          <div className="flex items-center justify-between mb-8">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 transition-transform group-hover:scale-110">
              <Calendar size={24} />
            </div>
            <Link to="/dashboard/timetable" className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 text-slate-400 transition-colors">
              <ArrowRight size={20} />
            </Link>
          </div>
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Next Class</p>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">Machine Learning</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">10:30 AM • Room 402</p>
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
              <span className="text-slate-400">Status</span>
              <span className="text-blue-600 dark:text-blue-400">On Track</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Feed */}
        <motion.div variants={item} className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-bold tracking-tight dark:text-white flex items-center gap-2">
              <Bell size={20} className="text-blue-600 dark:text-blue-400" />
              Notifications
            </h3>
            <button className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] hover:opacity-70 transition-opacity">
              Mark as read
            </button>
          </div>
          
          <Card padding={false} className="overflow-hidden border-slate-200 dark:border-white/10 shadow-2xl shadow-slate-200/40 dark:shadow-none rounded-[2rem]">
            <div className="divide-y divide-slate-100 dark:divide-white/5">
              <NotificationList notifications={notifications.slice(0, 4)} onDismiss={() => { }} />
            </div>
            <Link to="/dashboard/notifications" className="block p-5 bg-slate-50/50 dark:bg-white/5 text-center border-t border-slate-100 dark:border-white/5 group">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-center gap-2">
                View All Activity <ArrowRight size={14} />
              </span>
            </Link>
          </Card>
        </motion.div>

        {/* Quick Links / Assignments */}
        <motion.div variants={item} className="space-y-6">
          <h3 className="text-xl font-bold tracking-tight dark:text-white px-2">Pending Tasks</h3>
          <div className="space-y-4">
            {[
              { title: 'AI Assignment 3', due: 'Today, 11:59 PM', color: 'blue' },
              { title: 'Project Proposal', due: 'Tomorrow', color: 'indigo' },
              { title: 'Quiz Preparation', due: '18th May', color: 'blue' }
            ].map((task, idx) => (
              <div key={idx} className="group p-5 bg-white dark:bg-white/5 rounded-3xl border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-2xl bg-${task.color}-50 dark:bg-${task.color}-500/10 flex items-center justify-center text-${task.color}-600 dark:text-${task.color}-400`}>
                    <FileText size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white truncate">{task.title}</h5>
                    <p className="text-[10px] font-medium text-slate-400">{task.due}</p>
                  </div>
                  <button className="w-8 h-8 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight size={14} className="text-slate-400" />
                  </button>
                </div>
              </div>
              
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;

