import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, User, ArrowRight, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { login } from '../../services/api';
import useStore from '../../store/useStore';

const Login = () => {
  const [username, setUsername] = useState('123456');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { setUser } = useStore();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      const response = await login(username, password);
      localStorage.setItem('token', response.data.access_token);
      const userRole = response.data.user?.role || 'student';
      setUser(response.data.user, userRole);
      if (userRole === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError('ACCESS DENIED: INVALID CREDENTIALS');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 selection:bg-purple-500/30 relative overflow-hidden bg-slate-950">
      {/* High-Resolution Campus Background */}
      <motion.div 
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: "url('/studentlogin-bg.png')" }}
      />
      
      {/* Professional Overlays for Depth */}
      <div className="absolute inset-0 bg-slate-950/40 backdrop-brightness-75 z-1" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 z-1" />
      
      {/* Main Login Container */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-[380px] w-full bg-transparent backdrop-blur-[2px] rounded-[36px] border border-white/30 shadow-xl overflow-hidden relative z-10"
      >
        {/* Fully Transparent Content (No Overlays) */}
        <div className="relative pt-8 pb-6 px-8 text-center">
          <div className="absolute inset-0 bg-transparent" />
          
          <div className="relative">
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center mx-auto mb-4 shadow-2xl"
            >
              <GraduationCap size={32} className="text-white" />
            </motion.div>
            <h1 className="text-2xl font-display font-black text-white tracking-tight uppercase mb-1">
              Samvidha <span className="text-white">Portal</span>
            </h1>
            <div className="flex items-center justify-center gap-2 text-white text-[9px] font-black tracking-[0.4em] uppercase">
              <ShieldCheck size={12} className="text-white" />
              University Core Access
            </div>
          </div>
        </div>
        
        {/* Form Section */}
        <div className="p-6 space-y-4">
          <form onSubmit={handleLogin} className="space-y-4">
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-rose-500/20 border border-rose-500/40 text-rose-200 p-4 rounded-2xl text-[10px] font-black text-center uppercase tracking-widest"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-white uppercase tracking-[0.2em] ml-2">Student Roll Number</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <User size={16} className="text-white group-focus-within:text-white transition-colors" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-transparent border border-white/20 group-focus-within:border-white/50 rounded-xl py-4 pl-12 pr-6 text-white text-sm outline-none transition-all placeholder:text-white/50 shadow-sm"
                  placeholder="Enter Username"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-white uppercase tracking-[0.2em] ml-2">Access Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Lock size={16} className="text-white group-focus-within:text-white transition-colors" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent border border-white/20 group-focus-within:border-white/50 rounded-xl py-4 pl-12 pr-12 text-white text-sm outline-none transition-all placeholder:text-white/50 shadow-sm"
                  placeholder="Enter Password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded accent-purple-600 bg-white/10 border-white/20" id="remember" />
                <label htmlFor="remember" className="text-[10px] font-bold text-white/40 uppercase cursor-pointer hover:text-white/60 transition-colors">Keep Logged In</label>
              </div>
              <a href="#" className="text-[10px] font-black text-purple-400 hover:text-purple-300 uppercase tracking-widest transition-colors">Forgot Access?</a>
            </div>

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(139, 92, 246, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 py-4 rounded-xl font-black text-sm uppercase tracking-[0.25em] text-white flex items-center justify-center gap-3 shadow-lg shadow-purple-900/20 disabled:opacity-50 transition-all"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign Into Portal</span>
                  <ArrowRight size={20} />
                </>
              )}
            </motion.button>
          </form>
          
          <div className="text-center pt-6">
            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">
              Samvidha Educational Systems © 2026
            </p>
          </div>
        </div>
      </motion.div>
      
      {/* Background Elements */}
      <div className="fixed bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </div>
  );
};

export default Login;
