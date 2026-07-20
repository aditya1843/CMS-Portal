import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, UserX, Plus, Search, RefreshCcw, AlertCircle, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { getAdmins, createAdmin, updateAdmin, deleteAdmin } from '../../services/api';
import AdminTable from '../components/AdminTable';
import AdminFormModal from '../components/AdminFormModal';

export default function AdminManagement() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [detailAdmin, setDetailAdmin] = useState(null);

  const fetchAdmins = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAdmins();
      setAdmins(res.data);
    } catch {
      setError('Unable to load admin accounts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAdmins(); }, []);

  const handleCreate = async (form) => {
    try {
      const res = await createAdmin(form);
      setAdmins(prev => [...prev, res.data]);
      setModalOpen(false);
      toast.success('Admin account created successfully!');
    } catch {
      toast.error('Failed to create admin account.');
    }
  };

  const handleEdit = async (form) => {
    try {
      const res = await updateAdmin(editData.id, form);
      setAdmins(prev => prev.map(a => a.id === editData.id ? res.data : a));
      setEditData(null);
      setModalOpen(false);
      toast.success('Admin account updated.');
    } catch {
      toast.error('Failed to update admin.');
    }
  };

  const handleToggleStatus = async (admin) => {
    const newStatus = admin.status === 'Active' ? 'Inactive' : 'Active';
    try {
      await updateAdmin(admin.id, { ...admin, status: newStatus });
      setAdmins(prev => prev.map(a => a.id === admin.id ? { ...a, status: newStatus } : a));
      toast.success(`Admin ${newStatus === 'Active' ? 'activated' : 'deactivated'}.`);
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteAdmin(id);
      setAdmins(prev => prev.filter(a => a.id !== id));
      if (detailAdmin?.id === id) setDetailAdmin(null);
      toast.success('Admin account deleted.');
    } catch {
      toast.error('Failed to delete admin.');
    }
  };

  const openEdit = (admin) => {
    setEditData(admin);
    setModalOpen(true);
  };

  const openCreate = () => {
    setEditData(null);
    setModalOpen(true);
  };

  const filtered = admins.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = [
    { label: 'Total Admins', value: admins.length, icon: Users, color: 'text-gray-600', bg: 'bg-gray-100' },
    { label: 'Active', value: admins.filter(a => a.status === 'Active').length, icon: UserCheck, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Inactive', value: admins.filter(a => a.status === 'Inactive').length, icon: UserX, color: 'text-gray-400', bg: 'bg-gray-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield size={14} className="text-red-500" />
            <p className="text-red-500 text-xs font-bold uppercase tracking-widest">Super Admin</p>
          </div>
          <h1 className="text-3xl font-black text-gray-900">Admin Management</h1>
          <p className="text-gray-500 mt-1 text-sm">Manage all administrator accounts, roles, and permissions.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md shadow-red-500/20 transition-all active:scale-95"
        >
          <Plus size={18} />
          Add New Admin
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${s.bg}`}>
                <Icon size={22} className={s.color} />
              </div>
              <div>
                <p className="text-gray-500 text-xs font-medium">{s.label}</p>
                <h3 className="text-3xl font-black text-gray-900">{loading ? '–' : s.value}</h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-300 transition-all shadow-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-300 transition-all shadow-sm"
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <button onClick={fetchAdmins} className="p-2.5 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-gray-700 hover:border-gray-300 transition-all shadow-sm" title="Refresh">
          <RefreshCcw size={16} />
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-16 bg-gray-100 rounded-2xl animate-pulse" />)}
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-3xl border border-gray-200 shadow-sm">
          <AlertCircle size={40} className="text-red-500 mb-4" />
          <p className="text-gray-700 font-medium mb-4">{error}</p>
          <button onClick={fetchAdmins} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 text-sm font-medium transition-all">
            <RefreshCcw size={14} /> Retry
          </button>
        </div>
      ) : (
        <AdminTable
          admins={filtered}
          onEdit={openEdit}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
          onViewDetail={setDetailAdmin}
        />
      )}

      {/* Detail side panel */}
      {detailAdmin && (
        <div className="fixed inset-y-0 right-0 z-40 w-80 bg-white border-l border-gray-200 shadow-2xl p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Admin Details</h2>
            <button onClick={() => setDetailAdmin(null)} className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all">✕</button>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center text-white text-2xl font-black mb-4 shadow-md">
            {detailAdmin.name.charAt(0)}
          </div>
          <h3 className="text-gray-900 font-bold text-lg">{detailAdmin.name}</h3>
          <p className="text-gray-400 text-sm mb-6">{detailAdmin.email}</p>
          <div className="space-y-4 text-sm border-t border-gray-100 pt-4">
            <div className="flex justify-between"><span className="text-gray-400">Department</span><span className="text-gray-700 font-medium">{detailAdmin.department}</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Status</span>
              <span className={`font-bold ${detailAdmin.status === 'Active' ? 'text-green-600' : 'text-gray-400'}`}>{detailAdmin.status}</span>
            </div>
            <div className="flex justify-between"><span className="text-gray-400">Last Login</span><span className="text-gray-700">{detailAdmin.lastLogin}</span></div>
          </div>
          <div className="mt-6">
            <p className="text-gray-400 text-xs uppercase tracking-wider mb-3">Permissions</p>
            <div className="flex flex-wrap gap-2">
              {detailAdmin.permissions?.map(p => (
                <span key={p} className="px-3 py-1 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-medium capitalize">{p}</span>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <button onClick={() => { openEdit(detailAdmin); setDetailAdmin(null); }}
              className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md shadow-red-500/20 transition-all">
              Edit Account
            </button>
          </div>
        </div>
      )}

      <AdminFormModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditData(null); }}
        onSubmit={editData ? handleEdit : handleCreate}
        editData={editData}
      />
    </div>
  );
}
