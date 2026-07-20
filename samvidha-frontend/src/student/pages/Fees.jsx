import React, { useEffect, useState } from 'react';
import { getFees } from '../../services/api';
import FeeSummaryCards from '../components/Fees/FeeSummaryCards';
import FeeBreakdownTable from '../components/Fees/FeeBreakdownTable';
import TransactionHistory from '../components/Fees/TransactionHistory';
import PaymentModal from '../components/Fees/PaymentModal';
import { AlertCircle, CheckCircle, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Fees() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchFees = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getFees();
      setData(response.data);
    } catch (err) {
      setError('Unable to load fee details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  const handlePaymentSuccess = (paymentData) => {
    // Update local state to reflect payment
    setData(prev => {
      const pending = prev.summary.total_due - prev.summary.total_paid;
      return {
        ...prev,
        summary: {
          ...prev.summary,
          total_paid: prev.summary.total_paid + pending,
        },
        breakdown: prev.breakdown.map(b => ({
          ...b,
          paid: b.amount,
          status: 'Paid'
        })),
        history: [
          {
            date: new Date().toISOString().split('T')[0],
            amount: pending,
            receipt_no: paymentData.transaction_id,
            method: 'Online'
          },
          ...prev.history
        ]
      };
    });
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-lg w-64 animate-pulse mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse" />)}
        </div>
        <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <AlertCircle size={32} className="text-red-600" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{error}</h2>
        <button 
          onClick={fetchFees}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors"
        >
          <RefreshCcw size={18} />
          Retry
        </button>
      </div>
    );
  }

  const pendingAmount = data?.summary ? data.summary.total_due - data.summary.total_paid : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto pb-12"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Student Fee Payment</h1>
        <p className="text-slate-500 dark:text-slate-400">View your fee details, payment history, and make secure online payments.</p>
      </div>

      <FeeSummaryCards summary={data?.summary} />

      {pendingAmount > 0 ? (
        <div className="flex flex-col lg:flex-row gap-8 mb-8 items-start">
          <div className="w-full lg:w-2/3">
            <FeeBreakdownTable breakdown={data?.breakdown} />
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-1/3 bg-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-500/25 relative overflow-hidden sticky top-32"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-blue-100 font-medium mb-2 relative z-10">Total Pending Amount</h3>
            <div className="text-5xl font-black mb-8 relative z-10">₹{pendingAmount.toLocaleString()}</div>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full py-4 rounded-xl bg-white text-blue-600 font-bold text-lg hover:bg-slate-50 active:scale-95 transition-all shadow-lg relative z-10"
            >
              Pay Now
            </button>
            <p className="text-center text-blue-200 text-xs mt-4 relative z-10">
              Secure payment processed via University Gateway
            </p>
          </motion.div>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 rounded-3xl p-10 flex flex-col items-center justify-center mb-8 text-center"
        >
          <div className="w-24 h-24 bg-green-100 dark:bg-green-800/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-6">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No Pending Fees</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-md">
            All your fees have been successfully paid for the current academic session. Thank you!
          </p>
        </motion.div>
      )}

      <TransactionHistory history={data?.history} />

      <PaymentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        pendingAmount={pendingAmount} 
        onSuccess={handlePaymentSuccess}
      />
    </motion.div>
  );
}
