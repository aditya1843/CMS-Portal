import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, Calendar, BellPlus,
  Settings, LogOut, Menu, X, Bell, Search, Sun, Moon, BookOpen
} from 'lucide-react'
import useStore from '../../store/useStore'
import { NotificationModal } from '../../components/Notifications'

const NAV = [
  { href: '/admin/dashboard',           icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/students',             icon: Users,           label: 'Students' },
  { href: '/admin/timetable',            icon: Calendar,        label: 'Timetable' },
  { href: '/admin/notifications/add',    icon: BellPlus,        label: 'Add Notification' },
  { href: '/admin/settings',             icon: Settings,        label: 'Settings' },
]

export default function AdminLayout({ children, title = 'Dashboard' }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const { logout, user } = useStore()
  
  const [theme, setTheme] = useState(localStorage.getItem('adminTheme') || 'morning')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (theme === 'night') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = (newTheme) => {
    setTheme(newTheme)
    localStorage.setItem('adminTheme', newTheme)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#FBFBFD] dark:bg-[#000000] transition-colors duration-500 font-sans text-slate-900 dark:text-white">
      {/* Premium Background Gradient */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px] dark:bg-blue-600/10" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/5 blur-[120px] dark:bg-indigo-600/10" />
      </div>

      {/* Full-width Sticky Glass Navbar */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled 
            ? 'py-3 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-slate-200/50 dark:border-white/10 shadow-sm' 
            : 'py-5 bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link to="/admin/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/25 transition-transform group-hover:scale-105 active:scale-95">
              <BookOpen size={20} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-white/70">
                Samvidha
              </h1>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 opacity-80">
                Admin Portal
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/50 dark:bg-white/5 p-1 rounded-2xl border border-slate-200/50 dark:border-white/5 backdrop-blur-md">
            {NAV.map(({ href, icon: Icon, label }) => {
              const active = location.pathname === href || (href !== '/admin/dashboard' && location.pathname.startsWith(href))
              return (
                <Link 
                  key={href} 
                  to={href}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                    active 
                      ? 'bg-white dark:bg-white/10 text-blue-600 dark:text-white shadow-sm ring-1 ring-slate-200/50 dark:ring-white/10' 
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <Icon size={14} className={active ? 'text-blue-500 dark:text-blue-400' : ''} />
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search Toggle (Desktop) */}
            <button className="p-2.5 rounded-2xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 dark:text-slate-400 transition-colors">
              <Search size={20} />
            </button>

            {/* Notifications */}
            <button 
              onClick={() => setNotifOpen(true)}
              className="relative p-2.5 rounded-2xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 dark:text-slate-400 transition-colors"
            >
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-500 ring-2 ring-[#FBFBFD] dark:ring-black" />
            </button>

            {/* Theme Toggle */}
            <button 
              onClick={() => toggleTheme(theme === 'morning' ? 'night' : 'morning')}
              className="p-2.5 rounded-2xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 dark:text-slate-400 transition-colors"
            >
              {theme === 'morning' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <div className="w-px h-6 bg-slate-200 dark:bg-white/10 mx-1 hidden sm:block" />

            {/* Logout */}
            <button 
              onClick={handleLogout}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-black text-xs font-bold transition-all hover:opacity-90 active:scale-95"
            >
              <LogOut size={14} />
              Logout
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2.5 rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-white dark:bg-black p-6 lg:hidden animate-in fade-in zoom-in duration-300">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center">
                <BookOpen size={20} className="text-white" />
              </div>
              <h1 className="text-xl font-bold dark:text-white">Samvidha</h1>
            </div>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white"
            >
              <X size={20} />
            </button>
          </div>
          
          <nav className="space-y-2">
            {NAV.map(({ href, icon: Icon, label }) => {
              const active = location.pathname === href || (href !== '/admin/dashboard' && location.pathname.startsWith(href))
              return (
                <Link 
                  key={href} 
                  to={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-4 px-6 py-4 rounded-3xl text-lg font-bold transition-all ${
                    active 
                      ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/25' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon size={24} />
                  {label}
                </Link>
              )
            })}
          </nav>

          <div className="absolute bottom-10 left-6 right-6">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 py-5 rounded-3xl bg-slate-900 dark:bg-white text-white dark:text-black text-lg font-bold shadow-2xl"
            >
              <LogOut size={20} />
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Admin layout typically shows a title if provided */}
          {title && title !== 'Dashboard' && (
             <div className="mb-6">
               <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
             </div>
          )}
          {children}
        </div>
      </main>

      <NotificationModal isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  )
}

