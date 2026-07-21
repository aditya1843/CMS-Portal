import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getExams } from '../../services/api';
import { 
  FileText, Calendar, Trophy, ChevronRight, 
  Download, Clock, MapPin, AlertCircle, TrendingUp,
  CheckCircle2
} from 'lucide-react';
import { Card, Badge, Button } from '../../admin/components/ui';

const Exams = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExams().then(res => {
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

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
        <div className="space-y-2">
          <Badge variant="warning" className="bg-amber-50 text-amber-600 border-amber-100 px-3 uppercase tracking-widest font-black">Examination Portal</Badge>
          <h1 className="text-4xl font-display font-bold text-ink-900 dark:text-white tracking-tight">Academic Performance</h1>
          <p className="text-ink-500 dark:text-ink-400 font-medium">Track upcoming assessments and historical results</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Upcoming Exams */}
        <div className="space-y-8">
          <div className="flex items-center gap-4 ml-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-sm">
              <Calendar size={22} />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold text-ink-900 dark:text-white">Upcoming Exams</h3>
              <p className="text-[10px] font-black text-ink-400 uppercase tracking-[0.2em]">Semester 6 - Mid Terms</p>
            </div>
          </div>

          <div className="space-y-6 relative ml-8 border-l-2 border-ink-100 pl-8 pb-4">
            {data?.upcoming.map((exam, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] top-6 w-5 h-5 rounded-full bg-white border-4 border-azure-500 shadow-[0_0_0_4px_rgba(37,99,235,0.1)]" />
                
                <Card className="group hover:border-azure-500/30 hover:shadow-xl hover:shadow-azure-900/5 dark:hover:shadow-none transition-all duration-300 p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                         <h4 className="text-lg font-bold text-ink-900 dark:text-white group-hover:text-azure-700 dark:group-hover:text-azure-400 transition-colors">{exam.name}</h4>
                         <Badge variant="info" className="bg-azure-50 text-azure-600 border-transparent text-[9px] uppercase font-black px-2">{exam.type}</Badge>
                      </div>
                      <p className="text-xs text-ink-400 font-medium italic">Course Code: CS{301 + i}</p>
                    </div>
                    <Badge variant="success" className="rounded-full px-4 py-1.5 border-emerald-100 bg-emerald-50 text-emerald-600">
                      {exam.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-ink-50 dark:border-white/5">
                    <div className="flex items-center gap-3">
                       <div className="w-9 h-9 rounded-xl bg-ink-50 dark:bg-[#1A1A1F] text-ink-400 flex items-center justify-center">
                         <Calendar size={16} />
                       </div>
                       <div>
                         <p className="text-[9px] font-black text-ink-400 uppercase tracking-widest">Date</p>
                         <p className="text-xs font-bold text-ink-700 dark:text-white">{exam.date}</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-9 h-9 rounded-xl bg-ink-50 dark:bg-[#1A1A1F] text-ink-400 flex items-center justify-center">
                         <Clock size={16} />
                       </div>
                       <div>
                         <p className="text-[9px] font-black text-ink-400 uppercase tracking-widest">Time Slot</p>
                         <p className="text-xs font-bold text-ink-700 dark:text-white">09:00 AM - 12:00 PM</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-9 h-9 rounded-xl bg-ink-50 dark:bg-[#1A1A1F] text-ink-400 flex items-center justify-center">
                         <MapPin size={16} />
                       </div>
                       <div>
                         <p className="text-[9px] font-black text-ink-400 uppercase tracking-widest">Venue</p>
                         <p className="text-xs font-bold text-ink-700 dark:text-white">Exam Hall A-20{i + 1}</p>
                       </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exams;
