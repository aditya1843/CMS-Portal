import React from 'react';
import { motion } from 'framer-motion';
import { IndianRupee, TrendingUp, AlertCircle, Calendar } from 'lucide-react';

export default function FeeSummaryCards({ summary }) {
  if (!summary) return null;

  const pendingAmount = summary.total_due - summary.total_paid;

  const cards = [
    {
      title: 'Total Fees',
      value: `₹${summary.total_due.toLocaleString()}`,
      icon: IndianRupee,
      color: 'text-blue-600',
      bg: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
      title: 'Paid Amount',
      value: `₹${summary.total_paid.toLocaleString()}`,
      icon: TrendingUp,
      color: 'text-green-600',
      bg: 'bg-green-100 dark:bg-green-900/30'
    },
    {
      title: 'Pending Amount',
      value: `₹${pendingAmount.toLocaleString()}`,
      icon: AlertCircle,
      color: 'text-orange-600',
      bg: 'bg-orange-100 dark:bg-orange-900/30'
    },
    {
      title: 'Next Due Date',
      value: summary.due_date,
      icon: Calendar,
      color: 'text-red-600',
      bg: 'bg-red-100 dark:bg-red-900/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-white/10 flex items-center gap-4 transition-all"
          >
            <div className={`p-4 rounded-xl ${card.bg}`}>
              <Icon size={24} className={card.color} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{card.title}</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{card.value}</h3>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
