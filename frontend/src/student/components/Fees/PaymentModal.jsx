import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Download, CreditCard, Smartphone } from 'lucide-react';
import toast from 'react-hot-toast';
import { payFees } from '../../../services/api';

export default function PaymentModal({ isOpen, onClose, pendingAmount, onSuccess }) {
  const [method, setMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [txnId, setTxnId] = useState('');

  if (!isOpen) return null;

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const response = await payFees({ amount: pendingAmount, method });
      setTxnId(response.data.transaction_id);
      setIsSuccess(true);
      toast.success(response.data.message);
      onSuccess(response.data);
    } catch (error) {
      toast.error('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    toast.success('Receipt downloaded successfully!');
    onClose();
    setTimeout(() => {
      setIsSuccess(false);
      setTxnId('');
    }, 500);
  };

  const methods = [
    { id: 'UPI', label: 'UPI', icon: Smartphone },
    { id: 'Credit Card', label: 'Credit Card', icon: CreditCard },
    { id: 'Debit Card', label: 'Debit Card', icon: CreditCard },
    { id: 'Net Banking', label: 'Net Banking', icon: Smartphone },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-white/10 overflow-hidden z-10"
        >
          {isSuccess ? (
            <div className="p-8 text-center">
              <motion.div 
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}
                className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle size={40} className="text-green-600 dark:text-green-400" />
              </motion.div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Payment Successful</h2>
              <p className="text-slate-500 dark:text-slate-400 mb-6">Your payment has been processed successfully.</p>
              
              <div className="bg-slate-50 dark:bg-black/20 rounded-xl p-4 mb-8 text-left space-y-2 border border-slate-100 dark:border-white/5">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Transaction ID</span>
                  <span className="font-bold text-slate-900 dark:text-white">{txnId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Amount Paid</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹{pendingAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Date</span>
                  <span className="font-bold text-slate-900 dark:text-white">{new Date().toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={handleDownload}
                  className="flex-1 inline-flex justify-center items-center gap-2 py-3 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white font-bold hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                >
                  <Download size={18} />
                  Receipt
                </button>
                <button 
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-white/10">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Complete Payment</h2>
                <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <p className="text-sm text-slate-500">Total Pending</p>
                    <h3 className="text-3xl font-black text-slate-900 dark:text-white">₹{pendingAmount.toLocaleString()}</h3>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Select Payment Method</p>
                  <div className="grid grid-cols-1 gap-3">
                    {methods.map((m) => {
                      const Icon = m.icon;
                      return (
                        <label 
                          key={m.id} 
                          className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            method === m.id 
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' 
                              : 'border-slate-100 dark:border-white/10 hover:border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon size={20} className={method === m.id ? 'text-blue-500' : 'text-slate-400'} />
                            <span className={`font-medium ${method === m.id ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300'}`}>
                              {m.label}
                            </span>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            method === m.id ? 'border-blue-500' : 'border-slate-300'
                          }`}>
                            {method === m.id && <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />}
                          </div>
                          <input 
                            type="radio" 
                            name="payment_method" 
                            value={m.id} 
                            checked={method === m.id} 
                            onChange={(e) => setMethod(e.target.value)} 
                            className="hidden" 
                          />
                        </label>
                      )
                    })}
                  </div>
                </div>

                <button 
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full py-4 rounded-xl bg-blue-600 text-white font-bold text-lg shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-all disabled:opacity-70 flex justify-center"
                >
                  {isProcessing ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full" />
                  ) : (
                    `Pay ₹${pendingAmount.toLocaleString()}`
                  )}
                </button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
