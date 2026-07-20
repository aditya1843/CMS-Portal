import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, User, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { getTimetable } from '../../services/api';
import { Card, Badge } from '../../admin/components/ui';

const Timetable = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeDay, setActiveDay] = useState(0);

  useEffect(() => {
    getTimetable().then(res => {
      setSchedule(res.data.schedule);
      setLoading(false);
      
      // Set active day to current day if possible
      const today = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
      const dayIdx = res.data.schedule.findIndex(s => s.day === today);
      if (dayIdx !== -1) setActiveDay(dayIdx);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!schedule || schedule.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
        <Calendar size={64} className="mb-4 opacity-20" />
        <p className="text-xl font-display font-bold">No schedule found</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white tracking-tight">Academic Timetable</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">View your weekly class schedule and locations</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm">
          {schedule.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setActiveDay(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeDay === idx 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              {s.day.substring(0, 3)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Day Summary */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-slate-900 text-white border-none shadow-2xl relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="relative space-y-4">
              <div className="flex items-center gap-3 text-blue-400">
                <Calendar size={20} />
                <h3 className="text-lg font-display font-bold">{schedule[activeDay].day}</h3>
              </div>
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40 uppercase font-bold tracking-widest">Total Classes</span>
                  <span className="text-xl font-black">{schedule[activeDay].slots.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40 uppercase font-bold tracking-widest">First Class</span>
                  <span className="text-sm font-bold">{schedule[activeDay].slots[0]?.time.split(' - ')[0]}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40 uppercase font-bold tracking-widest">Last Class</span>
                  <span className="text-sm font-bold">{schedule[activeDay].slots[schedule[activeDay].slots.length - 1]?.time.split(' - ')[1]}</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50">
             <div className="flex items-start gap-4">
               <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
                 <BookOpen size={20} />
               </div>
               <div>
                 <p className="text-sm font-bold text-slate-900 dark:text-white">Attendance Note</p>
                 <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed mt-1">
                   Ensure you are present 5 minutes before the class starts to avoid attendance issues.
                 </p>
               </div>
             </div>
          </Card>
        </div>

        {/* Schedule Slots */}
        <div className="lg:col-span-3 space-y-4">
          {schedule[activeDay].slots.map((slot, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow group border-l-4 border-l-blue-500">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex flex-col items-center md:items-start min-w-[120px]">
                    <div className="flex items-center gap-2 text-slate-400 group-hover:text-blue-600 transition-colors">
                      <Clock size={14} />
                      <span className="text-xs font-black uppercase tracking-widest">{slot.time}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-1">
                    <h4 className="text-lg font-display font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {slot.subject}
                    </h4>
                    <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <User size={14} className="text-slate-300" />
                        {slot.faculty}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-slate-300" />
                        Room {slot.room}
                      </div>
                    </div>
                  </div>

                  <div>
                    <Badge variant={slot.subject.includes('Lab') ? 'warning' : 'info'} className="px-4 py-1">
                      {slot.subject.includes('Lab') ? 'Practical' : 'Theory'}
                    </Badge>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timetable;
