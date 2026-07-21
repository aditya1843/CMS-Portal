import React, { useState, useEffect } from 'react'
import AdminLayout from '../layouts/AdminLayout'
import { Card, Avatar, Badge, Button } from '../components/ui'
import { Send, Search, Paperclip, MoreVertical, Reply, Trash2 } from 'lucide-react'
import { getMessages } from '../../services/api'

const THREAD = [
  { from: 'Rajesh Sharma', me: false, time: '10:14 AM', text: "Hello, I wanted to discuss Aria's recent test scores in Mathematics. She seems to be struggling with algebra." },
  { from: 'Admin',         me: true,  time: '10:20 AM', text: "Thank you for reaching out. Aria's scores have dipped slightly this term. We've scheduled extra support sessions for her." },
  { from: 'Rajesh Sharma', me: false, time: '10:32 AM', text: "That's reassuring. Could we set up a parent-teacher meeting this week? I'm free Thursday afternoon." },
]

export default function Messaging() {
  const [messages, setMessages] = useState([])
  const [selected, setSelected] = useState(null)
  const [reply, setReply] = useState('')
  const [thread, setThread] = useState(THREAD)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMessages()
      .then(res => {
        const msgs = res.data || []
        setMessages(msgs)
        if (msgs.length > 0) {
          setSelected(msgs[0])
        }
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch messages', err)
        setLoading(false)
      })
  }, [])

  const filtered = messages.filter(m => {
    const q = search.toLowerCase()
    return !q || m.from.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q)
  })

  const markRead = (id) => setMessages(p => p.map(m => m.id===id ? {...m,unread:false} : m))
  const del = (id) => { 
    setMessages(p => p.filter(m => m.id!==id)); 
    if(selected && selected.id===id && messages.length>1) {
      const next = messages.find(m=>m.id!==id)
      if (next) setSelected(next)
    }
  }

  const handleSelect = (m) => {
    setSelected(m)
    markRead(m.id)
  }

  const sendReply = () => {
    if (!reply.trim()) return
    setThread(p => [...p, { from:'Admin', me:true, time: new Date().toLocaleTimeString('en',{hour:'2-digit',minute:'2-digit'}), text:reply.trim() }])
    setReply('')
  }

  if (loading) {
    return (
      <AdminLayout title="Messaging">
        <div className="flex items-center justify-center h-[50vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Messaging">
      <div className="flex gap-0 h-[calc(100vh-180px)] min-h-[500px]">
        {/* Inbox */}
        <div className="w-full sm:w-72 lg:w-80 flex-shrink-0 flex flex-col bg-white rounded-l-2xl border border-slate-100 overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-50">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search messages…"
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 rounded-xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-300"/>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
            {filtered.map(m => (
              <button key={m.id} onClick={() => handleSelect(m)}
                className={`w-full text-left px-4 py-4 transition-colors ${selected.id===m.id ? 'bg-blue-50/50' : 'hover:bg-slate-50'}`}>
                <div className="flex items-start gap-3">
                  <Avatar initials={m.from.slice(0,2).toUpperCase()} size="sm"/>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center gap-1">
                      <p className={`text-xs truncate font-bold ${m.unread ? 'text-slate-900' : 'text-slate-500'}`}>{m.from}</p>
                      <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest flex-shrink-0">{m.time}</span>
                    </div>
                    <p className={`text-[11px] truncate mt-0.5 font-bold uppercase tracking-wider ${m.unread ? 'text-blue-600' : 'text-slate-400'}`}>{m.subject}</p>
                    <p className="text-[11px] text-slate-400 truncate mt-1">{m.preview}</p>
                  </div>
                  {m.unread && <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-1"/>}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Thread */}
        {selected ? (
          <div className="hidden sm:flex flex-1 flex-col bg-white rounded-r-2xl border border-l-0 border-slate-100 overflow-hidden shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-50">
              <div className="flex items-center gap-3">
                <Avatar initials={selected.from.slice(0,2).toUpperCase()} size="md"/>
                <div>
                  <p className="font-bold text-slate-900 text-sm tracking-tight">{selected.from}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Badge variant="neutral">{selected.role}</Badge>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{selected.subject}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => del(selected.id)} className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all">
                  <Trash2 size={16}/>
                </button>
                <button className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition-all">
                  <MoreVertical size={16}/>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-slate-50/30">
              {thread.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.me ? 'flex-row-reverse' : ''}`}>
                  {!msg.me && <Avatar initials={msg.from.slice(0,2).toUpperCase()} size="sm"/>}
                  <div className={`max-w-[70%] ${msg.me ? 'items-end' : 'items-start'} flex flex-col gap-1.5`}>
                    <div className={`px-5 py-3 rounded-2xl text-sm shadow-sm ${
                      msg.me
                        ? 'bg-blue-600 text-white rounded-tr-sm'
                        : 'bg-white text-slate-700 border border-slate-100 rounded-tl-sm'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply box */}
            <div className="p-5 border-t border-slate-100 bg-white">
              <div className="flex items-end gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <button className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0 pb-1">
                  <Paperclip size={18}/>
                </button>
                <textarea
                  value={reply}
                  onChange={e => setReply(e.target.value)}
                  onKeyDown={e => { if(e.key==='Enter' && !e.shiftKey) { e.preventDefault(); sendReply() }}}
                  placeholder="Type a reply… (Enter to send)"
                  rows={2}
                  className="flex-1 bg-transparent text-sm text-slate-900 font-medium placeholder:text-slate-300 resize-none focus:outline-none"
                />
                <button onClick={sendReply}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0 shadow-lg ${reply.trim() ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/20 active:scale-95' : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'}`}>
                  <Send size={16}/>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="hidden sm:flex flex-1 flex-col bg-white rounded-r-2xl border border-l-0 border-slate-100 items-center justify-center p-6 text-slate-400">
            No conversation selected
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
