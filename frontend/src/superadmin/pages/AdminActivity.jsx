import React, { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';
import ActivityLog from '../components/ActivityLog';
import { getAdmins } from '../../services/api';

export default function AdminActivityPage() {
  const [admins, setAdmins] = useState([]);

  useEffect(() => {
    getAdmins().then(res => setAdmins(res.data)).catch(() => {});
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Shield size={14} className="text-red-500" />
          <p className="text-red-500 text-xs font-bold uppercase tracking-widest">Super Admin</p>
        </div>
        <h1 className="text-3xl font-black text-gray-900">Activity Log</h1>
        <p className="text-gray-500 mt-1 text-sm">Track all administrator actions across the CMS portal.</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
        <ActivityLog admins={admins} />
      </div>
    </div>
  );
}
