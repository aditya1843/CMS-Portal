import React from 'react';
import { motion } from 'framer-motion';

export default function FeeBreakdownTable({ breakdown }) {
  if (!breakdown || breakdown.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="bg-white dark:bg-white/5 rounded-2xl shadow-sm border border-slate-200 dark:border-white/10 overflow-hidden mb-8"
    >
      <div className="p-6 border-b border-slate-200 dark:border-white/10">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Fee Breakdown</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-black/20 text-slate-500 dark:text-slate-400 text-sm">
              <th className="p-4 font-medium">Fee Type</th>
              <th className="p-4 font-medium">Total Amount</th>
              <th className="p-4 font-medium">Paid</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-white/10">
            {breakdown.map((item, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
                <td className="p-4 font-medium text-slate-900 dark:text-white">{item.type}</td>
                <td className="p-4 text-slate-600 dark:text-slate-300">₹{item.amount.toLocaleString()}</td>
                <td className="p-4 text-slate-600 dark:text-slate-300">₹{item.paid.toLocaleString()}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    item.status === 'Paid' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    item.status === 'Partial' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                  }`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
