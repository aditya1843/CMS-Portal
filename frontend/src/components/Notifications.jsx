import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, MessageSquare, AlertCircle, Info, Megaphone, Trash2, CheckCircle, X } from 'lucide-react';
import { getNotifications } from '../services/api';
import { Badge } from '../admin/components/ui';

// -- Notification Card (Modern Light Theme) --------------------------------------
export function NotificationCard({ notification, onDismiss }) {
  const icons = {
    message: <MessageSquare size={16} className="text-blue-600" />,
    alert: <AlertCircle size={16} className="text-rose-600" />,
    system: <Info size={16} className="text-amber-600" />,
    announcement: <Megaphone size={16} className="text-emerald-600" />,
  };

  return (
    <div className={`relative group px-5 py-4 hover:bg-slate-50 dark:hover:bg-[#1A1A1F] transition-colors border-b last:border-0 border-slate-100 dark:border-white/5`}>
      <div className="flex gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-slate-50 dark:bg-[#1A1A1F] border border-slate-100 dark:border-white/5`}>
          {icons[notification.type] || <Bell size={16} className="text-slate-400" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-0.5">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight truncate pr-4">{notification.title}</h4>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex-shrink-0 mt-0.5">{notification.time}</span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed truncate">{notification.content}</p>
          <div className="flex items-center mt-2">
            {notification.unread && (
              <span className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] flex items-center gap-1.5 bg-blue-50 px-2 py-0.5 rounded-md">
                <span className="w-1 h-1 rounded-full bg-blue-600" />
                New Alert
              </span>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

// -- Notification List (Scrollable) ---------------------------------------------
export function NotificationList({ notifications, onDismiss, className = "" }) {
  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 px-6 text-center">
        <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-[#1A1A1F] flex items-center justify-center text-slate-300 dark:text-slate-500 mb-3 border border-slate-100 dark:border-white/5">
          <Bell size={20} />
        </div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No new notifications</p>
      </div>
    );
  }

  return (
    <div className={`overflow-y-auto max-h-[400px] scrollbar-hide ${className}`}>
      {notifications.map((n) => (
        <NotificationCard key={n.id} notification={n} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

// -- Notification Modal (Centered) ---------------------------------------------
export function NotificationModal({ isOpen, onClose }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const modalRef = useRef(null);

  const unreadCount = items.filter(n => n.unread).length;

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      getNotifications()
        .then(res => {
          setItems(res.data || []);
          setLoading(false);
        })
        .catch(err => {
          console.error("Failed to load notifications", err);
          setLoading(false);
        });
    }
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleDismiss = (id) => {
    setItems(prev => prev.filter(n => n.id !== id));
  };

  const markAllRead = () => {
    setItems(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const clearAll = () => setItems([]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-xl bg-white dark:bg-[#0D0D0F] border border-slate-100 dark:border-white/5 rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="px-8 py-6 border-b border-slate-50 dark:border-white/5 flex items-center justify-between bg-slate-50/50 dark:bg-[#1A1A1F]">
          <div>
            <h3 className="font-display font-bold text-slate-900 dark:text-white text-2xl tracking-tight">Notifications</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">
              {unreadCount > 0 ? `${unreadCount} unread alert${unreadCount > 1 ? 's' : ''}` : 'All caught up'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-[10px] font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest transition-colors flex items-center gap-1.5"
              >
                <CheckCircle size={14} />
                Mark all read
              </button>
            )}
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-[#26262E] hover:text-slate-900 dark:hover:text-white transition-all border border-slate-100 dark:border-white/5 shadow-sm"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        
        <div className="bg-white dark:bg-[#0D0D0F] max-h-[60vh] overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <NotificationList notifications={items} onDismiss={handleDismiss} className="px-3" />
          )}
        </div>

        <div className="px-8 py-4 bg-slate-50/50 dark:bg-[#1A1A1F] border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {items.length} notification{items.length !== 1 ? 's' : ''}
          </p>
          {items.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1.5 text-[10px] font-black text-rose-500 hover:text-rose-700 uppercase tracking-widest transition-colors"
            >
              <Trash2 size={12} />
              Clear All
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
