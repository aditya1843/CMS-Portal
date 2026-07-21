import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, RefreshCcw, AlertCircle } from 'lucide-react';
import { getActivityLog } from '../../services/api';

const MODULE_COLORS = {
  Attendance: 'bg-blue-50 text-blue-600 border-blue-200',
  Exams:      'bg-purple-50 text-purple-600 border-purple-200',
  Notifications: 'bg-amber-50 text-amber-600 border-amber-200',
  Library:    'bg-green-50 text-green-600 border-green-200',
};

export default function ActivityLog({ admins }) {
  const [log, setLog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLog = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getActivityLog();
      setLog(res.data);
    } catch {
      setError('Unable to load activity log.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLog(); }, []);

  const getAdminName = (adminId) => {
    const admin = admins?.find(a => a.id === adminId);
    return admin?.name || 'Unknown Admin';
  };

  if (loading) return (
    <div className="space-y-3">
      {[1, 2, 3, 4].map(i => <div key={i} className="h-16 bg-gray-100 rounded-2xl animate-pulse" />)}
    </div>
  );

  if (error) return (
    <div className="flex flex-col items-center justify-center py-12">
      <AlertCircle size={32} className="text-red-500 mb-3" />
      <p className="text-gray-500 mb-4">{error}</p>
      <button onClick={fetchLog} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 text-sm font-medium transition-all">
        <RefreshCcw size={14} /> Retry
      </button>
    </div>
  );

  return (
    <div className="space-y-3">
      {log.map((entry, idx) => {
        const colorClass = MODULE_COLORS[entry.module] || 'bg-gray-100 text-gray-500 border-gray-200';
        return (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.06 }}
            className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all"
          >
            <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Activity size={16} className="text-gray-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-900 text-sm font-medium">{entry.action}</p>
              <p className="text-gray-400 text-xs mt-0.5">by <span className="text-gray-600 font-medium">{getAdminName(entry.adminId)}</span></p>
            </div>
            <div className="text-right flex-shrink-0 flex flex-col items-end gap-1.5">
              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${colorClass}`}>{entry.module}</span>
              <span className="text-gray-400 text-xs">{entry.timestamp}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
