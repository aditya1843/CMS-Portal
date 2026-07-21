import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, Phone, MapPin, Book, GraduationCap, 
  Calendar, Shield, CreditCard, ChevronRight, Edit2, 
  CheckCircle2, Lock, ShieldCheck, Fingerprint, BellRing
} from 'lucide-react';
import { getProfile } from '../../services/api';
import { Card, Badge, Modal, Input, Button } from '../../admin/components/ui';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editModal, setEditModal] = useState(false);
  const [pwModal, setPwModal] = useState(false);
  const [newPw, setNewPw] = useState('');
  const [pwConfirm, setPwConfirm] = useState('');
  const [pwSuccess, setPwSuccess] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    address: '',
    guardian: '',
    guardianPhone: ''
  });

  useEffect(() => {
    getProfile().then(res => {
      setProfile(res.data);
      setForm({ 
        name: res.data.name,
        email: res.data.email, 
        phone: res.data.phone, 
        address: res.data.address,
        guardian: res.data.guardian || 'Rajesh Sharma',
        guardianPhone: res.data.guardianPhone || '+91 98400 22222'
      });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleUpdate = () => {
    setProfile(prev => ({ ...prev, ...form }));
    setUpdateSuccess(true);
    setEditModal(false);
    setTimeout(() => setUpdateSuccess(false), 3000);
  };

  const handlePasswordChange = () => {
    if (newPw && newPw === pwConfirm) {
      setPwSuccess(true);
      setTimeout(() => {
        setPwSuccess(false);
        setPwModal(false);
        setNewPw('');
        setPwConfirm('');
      }, 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-azure-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-azure-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
      </div>
    );
  }

  const sections = [
    {
      title: "Personal Information",
      icon: User,
      fields: [
        { label: "Full Name", value: profile.name, icon: User },
        { label: "Email Address", value: profile.email, icon: Mail },
        { label: "Phone Number", value: profile.phone, icon: Phone },
        { label: "Current Address", value: profile.address, icon: MapPin },
      ]
    },
    {
      title: "Academic Details",
      icon: GraduationCap,
      fields: [
        { label: "Roll Number", value: profile.roll_number, icon: Shield },
        { label: "Branch", value: profile.branch, icon: Book },
        { label: "Current Semester", value: `Semester ${profile.semester}`, icon: Calendar },
        { label: "Cumulative GPA", value: profile.cgpa, icon: GraduationCap },
      ]
    },
    {
      title: "Guardian Details",
      icon: Shield,
      fields: [
        { label: "Guardian Name", value: profile.guardian || 'Rajesh Sharma', icon: User },
        { label: "Guardian Phone", value: profile.guardianPhone || '+91 98400 22222', icon: Phone },
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      <AnimatePresence>
        {(updateSuccess || pwSuccess) && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -20, x: 20 }}
            className={`fixed top-24 right-8 z-[100] ${pwSuccess ? 'bg-azure-600' : 'bg-emerald-500'} text-white px-6 py-4 rounded-3xl shadow-2xl flex items-center gap-4 font-bold backdrop-blur-md`}
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <CheckCircle2 size={18} />
            </div>
            <div>
               <p className="text-sm">{pwSuccess ? 'Security Credentials Updated' : 'Profile Information Saved'}</p>
               <p className="text-[10px] opacity-80 uppercase tracking-widest font-black">Success Notification</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal Profile Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-slate-100 dark:border-white/5 pb-8 pt-4">
        <div className="relative flex-shrink-0">
          <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-[#1A1A1F] flex items-center justify-center text-slate-400 border border-slate-200 dark:border-white/5">
            <User size={40} />
          </div>
        </div>
        <div className="flex-1 text-center sm:text-left flex flex-col justify-center h-24">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{profile.name}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{profile.roll_number} • {profile.branch}</p>
          <div>
            <Button variant="secondary" onClick={() => setEditModal(true)} className="text-xs px-4 py-2 border-slate-200 dark:border-white/10 shadow-none hover:bg-slate-50 dark:hover:bg-[#26262E]">
              <Edit2 size={14} className="mr-2" /> Edit Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Information Sections */}
      <div className="space-y-6 pt-4">
        {sections.map((section, idx) => (
          <div key={idx} className="border border-slate-100 dark:border-white/5 rounded-2xl p-6 bg-white dark:bg-[#0D0D0F]">
            <div className="flex items-center gap-3 mb-6">
              <section.icon size={18} className="text-slate-400" />
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">{section.title}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
              {section.fields.map((field, fIdx) => (
                <div key={fIdx} className="flex flex-col">
                  <span className="text-xs text-slate-400 dark:text-slate-500 mb-1">{field.label}</span>
                  <span className="text-sm text-slate-900 dark:text-white font-medium">{field.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Edit Profile Modal */}
      <Modal open={editModal} onClose={() => setEditModal(false)} title="Modify Profile" size="lg">
        <div className="space-y-8 py-2">
          <div className="p-6 bg-azure-50 dark:bg-azure-500/10 rounded-[2rem] border border-azure-100/50 dark:border-azure-500/20 flex gap-4">
             <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#1A1A1F] flex items-center justify-center text-azure-600 shadow-sm">
               <Edit2 size={20} />
             </div>
             <div>
               <p className="text-sm font-bold text-ink-900 dark:text-white">Information Editor</p>
               <p className="text-xs text-ink-500 dark:text-ink-400">Update your contact and personal information. Some fields are locked by administration.</p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
               <Input 
                label="Full Name" 
                value={form.name} 
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                className="rounded-2xl"
              />
              <Input 
                label="Email Address" 
                value={form.email} 
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                className="rounded-2xl"
              />
              <Input 
                label="Phone Number" 
                value={form.phone} 
                onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                className="rounded-2xl"
              />
            </div>
            <div className="space-y-6">
              <Input 
                label="Current Address" 
                value={form.address} 
                onChange={e => setForm(p => ({ ...p, address: e.target.value }))}
                className="rounded-2xl"
              />
              <Input 
                label="Guardian Name" 
                value={form.guardian} 
                onChange={e => setForm(p => ({ ...p, guardian: e.target.value }))}
                className="rounded-2xl"
              />
              <Input 
                label="Guardian Phone" 
                value={form.guardianPhone} 
                onChange={e => setForm(p => ({ ...p, guardianPhone: e.target.value }))}
                className="rounded-2xl"
              />
            </div>
          </div>
          
          <div className="flex justify-end gap-4 pt-6 border-t border-ink-100 dark:border-white/5">
            <Button variant="secondary" onClick={() => setEditModal(false)} className="rounded-2xl px-8">Discard</Button>
            <Button onClick={handleUpdate} className="rounded-2xl px-8 shadow-xl shadow-azure-500/20">Apply Changes</Button>
          </div>
        </div>
      </Modal>

      {/* Password Change Modal */}
      <Modal open={pwModal} onClose={() => setPwModal(false)} title="Security Update" size="sm">
        <div className="space-y-6 py-2">
          <div className="p-5 bg-ink-50 dark:bg-[#1A1A1F] text-ink-600 dark:text-ink-300 rounded-3xl text-xs font-bold leading-relaxed border border-ink-100 dark:border-white/5">
            Your new password must be at least 8 characters long and include a mix of uppercase, lowercase, and numeric characters.
          </div>
          <div className="space-y-4">
            <Input 
              label="New Security Key" 
              type="password"
              value={newPw} 
              onChange={e => setNewPw(e.target.value)}
              placeholder="••••••••"
              className="rounded-2xl"
            />
            <Input 
              label="Verify Security Key" 
              type="password"
              value={pwConfirm} 
              onChange={e => setPwConfirm(e.target.value)}
              placeholder="••••••••"
              className="rounded-2xl"
            />
          </div>
          
          <div className="flex flex-col gap-3 pt-4 border-t border-ink-100 dark:border-white/5">
            <Button 
              onClick={handlePasswordChange} 
              disabled={!newPw || newPw !== pwConfirm}
              className="w-full py-4 rounded-2xl shadow-xl shadow-azure-500/20"
            >
              Update Password
            </Button>
            <Button variant="ghost" onClick={() => setPwModal(false)} className="w-full text-ink-400">Cancel</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Profile;
