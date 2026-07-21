import React, { useState, useEffect } from 'react'
import AdminLayout from '../layouts/AdminLayout'
import { Card, Button, Badge } from '../components/ui'
import { Radio, Send, Users, Mail, Phone, CheckCircle2, ChevronDown } from 'lucide-react'
import { getBroadcasts, sendBroadcast } from '../../services/api'

const BRANCHES = ['MECH', 'CSE', 'DS', 'AIML', 'CIVIL']
const SECTIONS = ['A', 'B', 'C', 'D']
const BATCHES  = ['2021', '2022', '2023', '2024', '2025', '2026']

export default function Broadcast() {
  const [title, setTitle]     = useState('')
  const [body, setBody]       = useState('')
  const [to, setTo]           = useState('all')
  const [channel, setChannel] = useState(['email'])
  const [sent, setSent]       = useState(false)
  const [sending, setSending] = useState(false)
  const [preview, setPreview] = useState(false)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getBroadcasts()
      .then(res => {
        setHistory(res.data || [])
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to load broadcasts', err)
        setLoading(false)
      })
  }, [])

  const toggleChannel = (c) =>
    setChannel(p => p.includes(c) ? p.filter(x=>x!==c) : [...p,c])

  const handleSend = async () => {
    if (!title.trim() || !body.trim()) return
    setSending(true)
    const newBroadcast = {
      title: title.trim(),
      body: body.trim(),
      to,
      channel: channel.map(c => c.toUpperCase()).join('+'),
      sent: new Date().toISOString().split('T')[0],
      reach: to === 'all' ? 412 : 234
    }
    try {
      const res = await sendBroadcast(newBroadcast)
      setSent(true)
      setHistory(prev => [res.data || newBroadcast, ...prev])
    } catch (err) {
      console.error('Failed to send broadcast', err)
    } finally {
      setSending(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout title="Broadcast Composer">
        <div className="flex items-center justify-center h-[50vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Broadcast Composer">
      {sent ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
            <CheckCircle2 size={32} className="text-emerald-500"/>
          </div>
          <h2 className="font-display text-xl font-semibold text-ink-900">Broadcast Sent!</h2>
          <p className="text-sm text-ink-400">Your message has been delivered to the selected audience.</p>
          <Button onClick={() => { setSent(false); setTitle(''); setBody(''); setTo('all'); setChannel(['email']); setPreview(false) }}>
            Compose Another
          </Button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Composer */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <h3 className="font-display font-semibold text-ink-900 mb-4 flex items-center gap-2">
                <Radio size={16} className="text-azure-500"/> Compose Broadcast
              </h3>

              {/* Audience */}
              <div className="space-y-1 mb-4">
                <label className="block text-xs font-medium text-ink-500">Audience</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { value:'all',       label:'Everyone',       sub:'Students + Parents + Staff' },
                    { value:'students',  label:'All Students',   sub:'234 students' },
                  ].map(a => (
                    <button key={a.value} onClick={() => setTo(a.value)}
                      className={`text-left p-3 rounded-xl border transition-all ${to===a.value ? 'border-azure-500 bg-azure-50' : 'border-ink-200 hover:border-ink-300'}`}>
                      <p className={`text-xs font-semibold ${to===a.value ? 'text-azure-700' : 'text-ink-700'}`}>{a.label}</p>
                      <p className="text-[10px] text-ink-400">{a.sub}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Channel */}
              <div className="space-y-1 mb-4">
                <label className="block text-xs font-medium text-ink-500">Delivery Channel</label>
                <div className="flex gap-2">
                  {[
                    { value:'email', label:'Email', icon:<Mail size={13}/> },
                    { value:'sms',   label:'SMS',   icon:<Phone size={13}/> },
                    { value:'push',  label:'Push',  icon:<Radio size={13}/> },
                  ].map(c => (
                    <button key={c.value} onClick={() => toggleChannel(c.value)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-all ${
                        channel.includes(c.value) ? 'border-azure-500 bg-azure-50 text-azure-700' : 'border-ink-200 text-ink-500 hover:border-ink-300'
                      }`}>
                      {c.icon}{c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div className="space-y-1 mb-4">
                <label className="block text-xs font-medium text-ink-500">Subject / Title *</label>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Important: Exam Schedule Update"
                  className="w-full text-sm bg-ink-50 border border-ink-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-azure-400"/>
              </div>

              {/* Body */}
              <div className="space-y-1 mb-5">
                <label className="block text-xs font-medium text-ink-500">Message *</label>
                <textarea value={body} onChange={e => setBody(e.target.value)} rows={8}
                  placeholder="Write your message here…&#10;&#10;You can use:&#10;{student_name} — recipient's name&#10;{date} — current date&#10;{school_name} — school name"
                  className="w-full text-sm bg-ink-50 border border-ink-200 rounded-lg px-3 py-3 focus:outline-none focus:ring-2 focus:ring-azure-400 resize-y"/>
                <p className="text-xs text-ink-300 text-right">{body.length} characters</p>
              </div>

              <div className="flex items-center justify-between">
                <button onClick={() => setPreview(p=>!p)} className="text-sm text-azure-500 hover:text-azure-700 flex items-center gap-1">
                  {preview ? 'Hide' : 'Show'} Preview <ChevronDown size={13} className={`transition-transform ${preview ? 'rotate-180' : ''}`}/>
                </button>
                <div className="flex gap-3">
                  <Button variant="secondary" size="sm">Save Draft</Button>
                  <Button onClick={handleSend} disabled={!title.trim()||!body.trim()||sending} icon={<Send size={13}/>}>
                    {sending ? 'Sending…' : 'Send Broadcast'}
                  </Button>
                </div>
              </div>

              {/* Preview */}
              {preview && title && (
                <div className="mt-5 p-4 bg-ink-50 rounded-xl border border-ink-200">
                  <p className="text-xs text-ink-400 mb-2">Preview:</p>
                  <p className="font-semibold text-ink-800 text-sm">{title}</p>
                  <p className="text-sm text-ink-600 mt-2 whitespace-pre-wrap">{body}</p>
                </div>
              )}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Audience summary */}
            <Card>
              <h3 className="font-display font-semibold text-ink-800 text-sm mb-3 flex items-center gap-2">
                <Users size={14} className="text-ink-400"/> Audience Preview
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-ink-600">
                  <span>Target group</span>
                  <span className="font-medium">{to==='all'?'Everyone':to}</span>
                </div>
                <div className="flex justify-between text-ink-600">
                  <span>Est. recipients</span>
                  <span className="font-medium text-ink-800">
                    {to==='all'?412:234}
                  </span>
                </div>
                <div className="flex justify-between text-ink-600">
                  <span>Channels</span>
                  <span className="font-medium">{channel.map(c=>c.toUpperCase()).join(' + ')}</span>
                </div>
              </div>
            </Card>

            {/* Broadcast history */}
            <Card padding={false}>
              <div className="px-4 py-3 border-b border-ink-50">
                <h3 className="font-display font-semibold text-ink-800 text-sm">Recent Broadcasts</h3>
              </div>
              <div className="divide-y divide-ink-50">
                {history.map(h => (
                  <div key={h.id} className="px-4 py-3">
                    <p className="text-xs font-medium text-ink-800">{h.title}</p>
                    <div className="flex items-center gap-2 mt-1 text-[10px] text-ink-400">
                      <span>{h.sent}</span>
                      <span>·</span>
                      <span>{h.to}</span>
                      <span>·</span>
                      <span>{h.reach} reached</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
