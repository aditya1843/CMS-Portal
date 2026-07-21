import React, { useState } from 'react';
import { Edit2, Trash2, ToggleLeft, ToggleRight, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminTable({ admins, onEdit, onDelete, onToggleStatus, onViewDetail }) {
  const [confirmDelete, setConfirmDelete] = useState(null);

  const handleDelete = (admin) => {
    if (confirmDelete === admin.id) {
      onDelete(admin.id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(admin.id);
    }
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
            <th className="px-6 py-4 font-semibold">Administrator</th>
            <th className="px-6 py-4 font-semibold">Department</th>
            <th className="px-6 py-4 font-semibold">Permissions</th>
            <th className="px-6 py-4 font-semibold">Last Login</th>
            <th className="px-6 py-4 font-semibold">Status</th>
            <th className="px-6 py-4 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {admins.map((admin, idx) => (
            <motion.tr
              key={admin.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.04 }}
              className="hover:bg-gray-50 transition-colors group"
            >
              {/* Name & Email */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-sm">
                    {admin.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-gray-900 font-semibold text-sm">{admin.name}</p>
                    <p className="text-gray-400 text-xs">{admin.email}</p>
                  </div>
                </div>
              </td>
              {/* Department */}
              <td className="px-6 py-4 text-gray-600 text-sm">{admin.department}</td>
              {/* Permissions */}
              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-1">
                  {admin.permissions?.slice(0, 3).map(p => (
                    <span key={p} className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-500 text-[10px] font-medium capitalize border border-gray-200">{p}</span>
                  ))}
                  {admin.permissions?.length > 3 && (
                    <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-400 text-[10px] border border-gray-200">+{admin.permissions.length - 3}</span>
                  )}
                </div>
              </td>
              {/* Last Login */}
              <td className="px-6 py-4 text-gray-500 text-sm">{admin.lastLogin}</td>
              {/* Status */}
              <td className="px-6 py-4">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                  admin.status === 'Active'
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-gray-100 text-gray-400 border border-gray-200'
                }`}>
                  {admin.status}
                </span>
              </td>
              {/* Actions */}
              <td className="px-6 py-4">
                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onViewDetail(admin)}
                    title="View Detail"
                    className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all"
                  >
                    <ChevronRight size={15} />
                  </button>
                  <button
                    onClick={() => onEdit(admin)}
                    title="Edit"
                    className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                  >
                    <Edit2 size={15} />
                  </button>
                  <button
                    onClick={() => onToggleStatus(admin)}
                    title={admin.status === 'Active' ? 'Deactivate' : 'Activate'}
                    className="p-2 rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-all"
                  >
                    {admin.status === 'Active' ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
                  </button>
                  <button
                    onClick={() => handleDelete(admin)}
                    title={confirmDelete === admin.id ? 'Click again to confirm' : 'Delete'}
                    className={`p-2 rounded-lg transition-all ${
                      confirmDelete === admin.id
                        ? 'bg-red-600 text-white'
                        : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                    }`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>

      {admins.length === 0 && (
        <div className="py-16 text-center text-gray-400 text-sm">No admin accounts found.</div>
      )}
    </div>
  );
}
