import React, { useState, useEffect } from 'react'
import AdminLayout from '../layouts/AdminLayout'
import { Card, Button, Badge } from '../components/ui'
import {
  Bell, Send, CheckCircle2, Info, AlertTriangle,
  Megaphone, Settings2, Users, Clock, Trash2,
  BellRing, ChevronDown, Eye, EyeOff, Plus
} from 'lucide-react'
import { getNotifications, createNotification, deleteNotification } from '../../services/api'

const NOTIFICATION_TYPES = [
  { value: 'announcement', label: 'Announcement', icon: Megaphone, color: 'blue',   bg: 'bg-blue-50',   border: 'border-blue-400',   text: 'text-blue-700',   dot: 'bg-blue-500'   },
  { value: 'alert',        label: 'Alert',         icon: AlertTriangle, color: 'rose', bg: 'bg-rose-50',   border: 'border-rose-400',   text: 'text-rose-700',   dot: 'bg-rose-500'   },
  { value: 'message',      label: 'Message',       icon: Bell,       color: 'violet', bg: 'bg-violet-50', border: 'border-violet-400', text: 'text-violet-700', dot: 'bg-violet-500' },
]

const AUDIENCES = [
  { value: 'all',      label: 'Everyone',      sub: 'All students, parents & staff' },
  { value: 'students', label: 'All Students',  sub: '234 students' },
  { value: 'staff',    label: 'Staff Only',    sub: '42 staff members' },
]

function typeStyle(typeValue) {
  return NOTIFICATION_TYPES.find(t => t.value === typeValue) || NOTIFICATION_TYPES[0]
}

export default function AddNotification() {
  const [title,    setTitle]    = useState('')
  const [body,     setBody]     = useState('')
  const [type,     setType]     = useState('announcement')
  const [audience, setAudience] = useState('all')
  const [preview,  setPreview]  = useState(false)
  const [sending,  setSending]  = useState(false)
  const [sent,     setSent]     = useState(false)
  const [history,  setHistory]  = useState([])
  const [loading,  setLoading]  = useState(true)

  const selected = typeStyle(type)
  const TypeIcon = selected.icon

  useEffect(() => {
    getNotifications()
      .then(res => {
        setHistory(res.data || [])
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch notifications', err)
        setLoading(false)
      })
  }, [])

  const reset = () => {
    setTitle(''); setBody(''); setType('announcement')
    setAudience('all')
    setPreview(false); setSent(false)
  }

  const handleSend = async () => {
    if (!title.trim() || !body.trim()) return
    setSending(true)
    const newNotification = {
      title: title.trim(),
      content: body.trim(),
      type,
      audience: AUDIENCES.find(a => a.value === audience)?.label || audience,
      time: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      unread: true
    }
    try {
      const res = await createNotification(newNotification)
      setSent(true)
      setHistory(prev => [res.data || newNotification, ...prev])
    } catch (err) {
      console.error('Failed to create notification', err)
    } finally {
      setSending(false)
    }
  }

  const deleteHistory = async (id) => {
    try {
      await deleteNotification(id)
      setHistory(prev => prev.filter(h => h.id !== id))
    } catch (err) {
      console.error('Failed to delete notification', err)
    }
  }

  if (loading) {
    return (
      <AdminLayout title="Add Notification">
        <div className="flex items-center justify-center h-[50vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Add Notification">
      {sent ? (
        /* ── Success state ── */
        <div className="flex flex-col items-center justify-center py-28 gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center animate-[pulse_0.6s_ease-out]">
              <CheckCircle2 size={40} className="text-emerald-500" />
            </div>
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 opacity-60 animate-ping" />
          </div>
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-1">Notification Sent!</h2>
            <p className="text-sm text-slate-500">
              Your notification has been delivered to&nbsp;
              <span className="font-semibold text-slate-700">
                {AUDIENCES.find(a => a.value === audience)?.label}
              </span>.
            </p>
          </div>
          <Button onClick={reset} icon={<Plus size={14}/>}>Add Another</Button>
        </div>
      ) : (
        <div className="grid xl:grid-cols-3 gap-6">

          {/* ── Left: Composer ── */}
          <div className="xl:col-span-2 space-y-5">

            {/* Type */}
            <Card>
              <h3 className="font-display font-bold text-slate-900 text-sm mb-4 flex items-center gap-2">
                <BellRing size={15} className="text-blue-500" /> Notification Type
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {NOTIFICATION_TYPES.map(t => {
                  const Ic = t.icon
                  const active = type === t.value
                  return (
                    <button key={t.value} onClick={() => setType(t.value)}
                      className={`flex flex-col items-center gap-2 py-4 px-3 rounded-2xl border-2 transition-all duration-200 ${
                        active ? `${t.bg} ${t.border} shadow-sm` : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <Ic size={20} className={active ? t.text : 'text-slate-400'} />
                      <span className={`text-xs font-bold ${active ? t.text : 'text-slate-500'}`}>{t.label}</span>
                      {active && <span className={`w-1.5 h-1.5 rounded-full ${t.dot}`} />}
                    </button>
                  )
                })}
              </div>
            </Card>

            {/* Audience + Priority */}
            <Card>
              <h3 className="font-display font-bold text-slate-900 text-sm mb-3 flex items-center gap-2">
                <Users size={14} className="text-blue-500" /> Audience
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {AUDIENCES.map(a => (
                  <button key={a.value} onClick={() => setAudience(a.value)}
                    className={`text-left p-3 rounded-xl border transition-all ${
                      audience === a.value ? 'border-blue-400 bg-blue-50' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className={`text-xs font-bold ${audience === a.value ? 'text-blue-700' : 'text-slate-700'}`}>
                      {a.label}
                    </p>
                    <p className="text-[10px] text-slate-400">{a.sub}</p>
                  </button>
                ))}
              </div>
            </Card>

            {/* Content */}
            <Card>
              <h3 className="font-display font-bold text-slate-900 text-sm mb-4 flex items-center gap-2">
                <Info size={14} className="text-blue-500" /> Notification Content
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Title *</label>
                  <input
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="e.g. School Closed – National Holiday"
                    className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Message *</label>
                  <textarea
                    value={body}
                    onChange={e => setBody(e.target.value)}
                    rows={5}
                    placeholder="Write your notification message here…"
                    className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-y transition"
                  />
                  <p className="text-xs text-slate-300 text-right mt-1">{body.length} chars</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between mt-5 pt-5 border-t border-slate-100">
                <button
                  onClick={() => setPreview(p => !p)}
                  className="text-sm text-blue-500 hover:text-blue-700 flex items-center gap-1.5 font-medium transition"
                >
                  {preview ? <EyeOff size={14}/> : <Eye size={14}/>}
                  {preview ? 'Hide' : 'Show'} Preview
                  <ChevronDown size={13} className={`transition-transform ${preview ? 'rotate-180' : ''}`}/>
                </button>
                <Button
                  onClick={handleSend}
                  disabled={!title.trim() || !body.trim() || sending}
                  icon={<Send size={13}/>}
                >
                  {sending ? 'Sending…' : 'Send Notification'}
                </Button>
              </div>

              {/* Preview card */}
              {preview && title && (
                <div className={`mt-5 p-4 rounded-2xl border-l-4 ${selected.border} ${selected.bg} transition-all`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-xl ${selected.bg} border ${selected.border} flex items-center justify-center flex-shrink-0`}>
                      <TypeIcon size={15} className={selected.text} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className={`text-xs font-bold ${selected.text}`}>{selected.label}</p>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">{title}</p>
                      {body && <p className="text-xs text-slate-600 mt-1 whitespace-pre-wrap">{body}</p>}
                      <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1">
                        <Clock size={10}/> Just now · {AUDIENCES.find(a => a.value === audience)?.label}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* ── Right: Sidebar ── */}
          <div className="space-y-5">

            {/* Summary card */}
            <Card>
              <h3 className="font-display font-bold text-slate-900 text-sm mb-4 flex items-center gap-2">
                <Bell size={14} className="text-blue-500"/> Summary
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Type',      value: selected.label },
                  { label: 'Audience',  value: AUDIENCES.find(a => a.value === audience)?.label },
                  { label: 'Est. Recipients', value: (
                    audience === 'all' ? 500 : audience === 'students' ? 234 : 42
                  ).toString() },
                ].map(row => (
                  <div key={row.label} className="flex justify-between items-center text-sm border-b border-slate-50 pb-2 last:border-0 last:pb-0">
                    <span className="text-slate-500 text-xs">{row.label}</span>
                    <span className="font-semibold text-slate-800 text-xs">{row.value}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* History */}
            <Card padding={false}>
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-display font-bold text-slate-900 text-sm">Recent Notifications</h3>
                <Badge variant="default">{history.length}</Badge>
              </div>
              <div className="divide-y divide-slate-50">
                {history.length === 0 && (
                  <p className="text-xs text-slate-400 text-center py-6">No notifications yet.</p>
                )}
                {history.map(h => {
                  const ts = typeStyle(h.type)
                  const HIcon = ts.icon
                  return (
                    <div key={h.id} className="flex items-start gap-3 px-4 py-3 group hover:bg-slate-50 transition-colors">
                      <div className={`w-7 h-7 rounded-lg ${ts.bg} flex items-center justify-center flex-shrink-0`}>
                        <HIcon size={13} className={ts.text} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-800 truncate">{h.title}</p>
                        <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-slate-400">
                          <span>{h.audience}</span>
                          <span>·</span>
                          <span>{h.reach} reached</span>
                        </div>
                        <p className="text-[10px] text-slate-300 mt-0.5 flex items-center gap-1">
                          <Clock size={9}/>{h.sentAt}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteHistory(h.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-300 hover:text-rose-400 ml-1 flex-shrink-0"
                      >
                        <Trash2 size={13}/>
                      </button>
                    </div>
                  )
                })}
              </div>
            </Card>

            {/* Tips */}
            <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4">
              <p className="text-xs font-bold text-blue-700 mb-2 flex items-center gap-1.5">
                <Info size={12}/> Tips
              </p>
              <ul className="text-[11px] text-blue-600 space-y-1.5 list-disc list-inside">
                <li>Notifications are sent instantly to selected devices.</li>
                <li>Keep the title short and descriptive.</li>
                <li>Select the smallest audience that needs the info.</li>
                <li>Preview before sending to catch errors.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
