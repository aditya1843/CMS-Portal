import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getAttendance } from '../../services/api';
import { CheckCircle, Info, Calendar, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import { Card, Badge } from '../../admin/components/ui';

const Attendance = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAttendance().then((res) => {
      setData(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-4 border-azure-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-azure-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
    </div>
  );

  const totalClasses = data?.subjects?.reduce((acc, sub) => acc + sub.total, 0) || 0;

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
        <div className="space-y-2">
          <Badge variant="info" className="bg-azure-50 text-azure-600 border-azure-100 px-3">Academic Session 2025-26</Badge>
          <h1 className="text-4xl font-display font-bold text-ink-900 dark:text-white tracking-tight">Attendance Analytics</h1>
          <p className="text-ink-500 dark:text-ink-400 font-medium">Real-time tracking and performance metrics per subject</p>
        </div>
        <div className="bg-ink-900 text-white p-6 rounded-[2rem] shadow-2xl flex items-center gap-6 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-azure-500/20 blur-2xl rounded-full" />
          <div className="relative">
            <p className="text-[10px] font-black text-ink-400 uppercase tracking-[0.2em] mb-1">Overall Presence</p>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-display font-black text-white leading-none">{data?.overall_percentage}%</span>
              <TrendingUp size={20} className="text-emerald-400 mb-1" />
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
            <CheckCircle size={24} className="text-azure-400" />
          </div>
        </div>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-emerald-50/50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-500/20 p-6 flex items-center gap-5">
           <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#1A1A1F] shadow-sm flex items-center justify-center text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20">
             <Calendar size={24} />
           </div>
           <div>
             <p className="text-sm font-bold text-ink-900 dark:text-white">{totalClasses} Classes</p>
             <p className="text-[10px] font-black text-ink-500 dark:text-ink-400 uppercase tracking-widest mt-0.5">Total Sessions Conducted</p>
           </div>
        </Card>
        <Card className="bg-azure-50/50 dark:bg-azure-500/10 border-azure-100 dark:border-azure-500/20 p-6 flex items-center gap-5">
           <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#1A1A1F] shadow-sm flex items-center justify-center text-azure-600 dark:text-azure-400 border border-azure-100 dark:border-azure-500/20">
             <TrendingUp size={24} />
           </div>
           <div>
             <p className="text-sm font-bold text-ink-900 dark:text-white">{data?.overall_percentage}% Average</p>
             <p className="text-[10px] font-black text-ink-500 dark:text-ink-400 uppercase tracking-widest mt-0.5">Consistent Performance</p>
           </div>
        </Card>
        <Card className={`${data?.overall_percentage >= 75 ? 'bg-emerald-50/50 border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20' : 'bg-rose-50/50 border-rose-100 dark:bg-rose-500/10 dark:border-rose-500/20'} p-6 flex items-center gap-5`}>
           <div className={`w-14 h-14 rounded-2xl bg-white dark:bg-[#1A1A1F] shadow-sm flex items-center justify-center ${data?.overall_percentage >= 75 ? 'text-emerald-600 border-emerald-100 dark:text-emerald-400 dark:border-emerald-500/20' : 'text-rose-600 border-rose-100 dark:text-rose-400 dark:border-rose-500/20'} border`}>
             {data?.overall_percentage >= 75 ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
           </div>
           <div>
             <p className="text-sm font-bold text-ink-900 dark:text-white">{data?.overall_percentage >= 75 ? 'Exam Eligible' : 'Shortage Risk'}</p>
             <p className="text-[10px] font-black text-ink-500 dark:text-ink-400 uppercase tracking-widest mt-0.5">{data?.overall_percentage >= 75 ? 'Criteria Fulfilled' : 'Action Required'}</p>
           </div>
        </Card>
      </div>

      {/* Subject Table */}
      <Card padding={false} className="overflow-hidden border-ink-100 dark:border-white/5 shadow-xl shadow-ink-900/5 dark:shadow-none rounded-[2.5rem]">
        <div className="p-8 border-b border-ink-50 dark:border-white/5 flex items-center justify-between bg-ink-50/30 dark:bg-[#1A1A1F]">
           <div>
             <h3 className="text-xl font-display font-bold text-ink-900 dark:text-white">Subject-wise Breakdown</h3>
             <p className="text-[10px] font-black text-ink-400 uppercase tracking-widest mt-1">Detailed logs for semester 6</p>
           </div>
           <button className="flex items-center gap-2 text-xs font-black text-azure-600 uppercase tracking-widest hover:text-azure-700 transition-colors">
             Export Report <ArrowRight size={14} />
           </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white dark:bg-[#0D0D0F]">
                <th className="px-8 py-5 text-[10px] font-black text-ink-400 uppercase tracking-[0.25em]">Course Description</th>
                <th className="px-8 py-5 text-[10px] font-black text-ink-400 uppercase tracking-[0.25em] text-center">Sessions Log</th>
                <th className="px-8 py-5 text-[10px] font-black text-ink-400 uppercase tracking-[0.25em]">Progression</th>
                <th className="px-8 py-5 text-[10px] font-black text-ink-400 uppercase tracking-[0.25em] text-right">Academic Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-50 dark:divide-white/5 bg-white dark:bg-[#0D0D0F]">
              {data?.subjects.map((sub, i) => (
                  <tr 
                    key={i}
                    className="group hover:bg-azure-50/30 dark:hover:bg-azure-500/5 transition-colors"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-xl bg-ink-50 dark:bg-[#1A1A1F] text-ink-400 flex items-center justify-center group-hover:bg-white dark:group-hover:bg-[#26262E] group-hover:text-azure-600 dark:group-hover:text-azure-400 transition-all font-bold text-xs">
                           {sub.code.substring(0, 2)}  
                         </div>
                         <div>
                           <p className="text-sm font-bold text-ink-900 dark:text-white group-hover:text-azure-700 dark:group-hover:text-azure-400 transition-colors">{sub.name}</p>
                           <p className="text-[10px] text-ink-400 font-black uppercase tracking-widest">{sub.code}</p>
                         </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <p className="text-sm font-bold text-ink-700 dark:text-white">{sub.attended} <span className="text-ink-300 dark:text-ink-500 font-medium mx-1">/</span> {sub.total}</p>
                    <p className="text-[10px] text-ink-400 font-black uppercase tracking-widest mt-0.5">Classes</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="max-w-[160px]">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-black tracking-tighter ${sub.percentage >= 75 ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {sub.percentage}%
                        </span>
                        <span className="text-[9px] font-bold text-ink-400 uppercase">Weightage</span>
                      </div>
                      <div className="h-2 w-full bg-ink-100 dark:bg-white/5 rounded-full overflow-hidden p-0.5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${sub.percentage}%` }}
                          transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                          className={`h-full rounded-full ${sub.percentage >= 75 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]'}`}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <Badge className={`px-4 py-1.5 rounded-full text-[10px] font-black border-transparent
                      ${sub.percentage >= 75 ? 'bg-emerald-50 text-emerald-600' : sub.percentage >= 60 ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'}`}>
                      {sub.percentage >= 75 ? 'ON TRACK' : sub.percentage >= 60 ? 'CAUTION' : 'SHORTAGE'}
                    </Badge>
                  </td>
                  </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-8 bg-ink-50/20 dark:bg-[#1A1A1F] border-t border-ink-50 dark:border-white/5">
           <div className="flex items-start gap-4 text-ink-400 dark:text-ink-500">
             <Info size={16} className="mt-0.5 flex-shrink-0" />
             <p className="text-[10px] font-medium leading-relaxed uppercase tracking-wider">
               Attendance is updated every 24 hours. If you notice any discrepancy, please contact your respective faculty coordinator or the academic department within 48 hours of the class.
             </p>
           </div>
        </div>
      </Card>
    </div>
  );
};

export default Attendance;
