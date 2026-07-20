import React from 'react'

// -- Badge --------------------------------------------------------------------
const BADGE_STYLES = {
  default:  'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  success:  'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  warning:  'bg-amber-50  text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
  danger:   'bg-rose-50   text-rose-600 dark:bg-rose-500/10 dark:text-rose-400',
  info:     'bg-blue-50   text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
  neutral:  'bg-slate-50  text-slate-500 dark:bg-slate-800/50 dark:text-slate-400',
}

export function Badge({ variant = 'default', children, className = '' }) {
  return (
    <span className={`inline-flex items-center text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md ${BADGE_STYLES[variant] || BADGE_STYLES.default} ${className}`}>
      {children}
    </span>
  )
}

// -- Button -------------------------------------------------------------------
const BTN_STYLES = {
  primary:   'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20 active:scale-95 dark:shadow-none',
  secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 active:scale-95 dark:bg-[#1A1A1F] dark:border-white/5 dark:text-slate-200 dark:hover:bg-[#26262E]',
  ghost:     'text-slate-600 hover:bg-slate-50 hover:text-slate-900 active:scale-95 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white',
  danger:    'bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-500/20 active:scale-95 dark:shadow-none',
}

export function Button({
  variant = 'primary', size = 'md', children, icon, onClick, disabled, type = 'button', className = ''
}) {
  const sizes = { sm: 'text-xs px-3 py-1.5 gap-1.5', md: 'text-sm px-4 py-2 gap-2', lg: 'text-sm px-5 py-2.5 gap-2' }
  return (
    <button
      type={type} onClick={onClick} disabled={disabled}
      className={`inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 ${sizes[size]} ${BTN_STYLES[variant]} disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  )
}

// -- Card ---------------------------------------------------------------------
export function Card({ children, className = '', padding = true }) {
  return (
    <div className={`bg-white border border-slate-100 shadow-sm rounded-2xl overflow-hidden dark:bg-[#0D0D0F] dark:border-white/5 dark:shadow-none ${padding ? 'p-6' : ''} ${className}`}>
      {children}
    </div>
  )
}

// -- Stat Card -----------------------------------------------------------------
export function StatCard({ label, value, sub, icon, color = 'blue', className = '' }) {
  const colors = {
    blue:    'bg-blue-50   text-blue-600   dark:bg-blue-500/10   dark:text-blue-400',
    azure:   'bg-blue-50   text-blue-600   dark:bg-blue-500/10   dark:text-blue-400',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
    amber:   'bg-amber-50  text-amber-600  dark:bg-amber-500/10  dark:text-amber-400',
    rose:    'bg-rose-50   text-rose-600   dark:bg-rose-500/10   dark:text-rose-400',
  }
  return (
    <Card className={`hover:shadow-md transition-shadow dark:hover:border-white/10 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">{value}</p>
          {sub && <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{sub}</p>}
        </div>
        {icon && (
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color] || colors.blue}`}>
            {React.cloneElement(icon, { size: 24 })}
          </div>
        )}
      </div>
    </Card>
  )
}

// -- Input ---------------------------------------------------------------------
export function Input({ label, id, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={id} className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">{label}</label>}
      <input
        id={id}
        {...props}
        className={`w-full text-sm bg-white dark:bg-[#1A1A1F] border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all ${props.className || ''}`}
      />
    </div>
  )
}

// -- Select --------------------------------------------------------------------
export function Select({ label, id, options, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={id} className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">{label}</label>}
      <select
        id={id} {...props}
        className={`w-full text-sm bg-white dark:bg-[#1A1A1F] border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer ${props.className || ''}`}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

// -- Avatar ---------------------------------------------------------------------
const AVATAR_COLORS = [
  'bg-blue-50   text-blue-600   dark:bg-blue-500/10   dark:text-blue-400',
  'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  'bg-amber-50  text-amber-600  dark:bg-amber-500/10  dark:text-amber-400',
  'bg-rose-50   text-rose-600   dark:bg-rose-500/10   dark:text-rose-400',
  'bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400',
]
export function Avatar({ initials, size = 'md' }) {
  const idx = initials ? initials.charCodeAt(0) % AVATAR_COLORS.length : 0
  const sizes = { sm: 'w-8 h-8 text-[10px]', md: 'w-10 h-10 text-xs', lg: 'w-12 h-12 text-sm', xl: 'w-20 h-20 text-2xl' }
  return (
    <div className={`rounded-xl flex items-center justify-center font-bold border border-slate-100 dark:border-white/5 flex-shrink-0 ${AVATAR_COLORS[idx]} ${sizes[size]}`}>
      {initials}
    </div>
  )
}

// -- Tabs ----------------------------------------------------------------------
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex border-b border-slate-100 dark:border-white/5 px-4">
      {tabs.map(t => (
        <button key={t} onClick={() => onChange(t)}
          className={`px-4 py-3 text-sm font-bold tracking-tight whitespace-nowrap transition-all border-b-2 -mb-px ${
            active === t
              ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
              : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
          }`}>
          {t}
        </button>
      ))}
    </div>
  )
}

// -- Modal ---------------------------------------------------------------------
export function Modal({ open, onClose, title, children, size = 'md' }) {
  if (!open) return null
  const sizes = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className={`bg-white border border-slate-100 dark:bg-[#0D0D0F] dark:border-white/5 rounded-2xl w-full ${sizes[size]} shadow-2xl overflow-hidden`} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-white/5">
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1A1A1F] hover:text-slate-900 dark:hover:text-white transition-all text-2xl leading-none">&times;</button>
        </div>
        <div className="px-6 py-6 max-h-[80vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}

// -- Empty State ---------------------------------------------------------------
export function Empty({ icon, message }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-slate-400">
      {icon && <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">{React.cloneElement(icon, { size: 32 })}</div>}
      <p className="text-sm font-medium italic">{message}</p>
    </div>
  )
}
