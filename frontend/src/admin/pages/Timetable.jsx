import React, { useState, useEffect, useRef } from 'react'
import AdminLayout from '../layouts/AdminLayout'
import { Card, Button, Badge } from '../components/ui'
import { Plus, Trash2, Save, RefreshCw, GripVertical } from 'lucide-react'
import { getTimetableEvents, saveTimetableEvents } from '../../services/api'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const PERIODS = ['Period 1 (8:00)', 'Period 2 (9:00)', 'Period 3 (10:00)', 'Period 4 (11:00)', 'Period 5 (12:00)']

const SUBJECT_COLORS = {
  Mathematics: { bg: '#DBEAFE', border: '#3B82F6' },
  English: { bg: '#D1FAE5', border: '#10B981' },
  Physics: { bg: '#FEF3C7', border: '#F59E0B' },
  Biology: { bg: '#FFE4E6', border: '#F43F5E' },
  CS: { bg: '#F3E8FF', border: '#A855F7' },
  History: { bg: '#FFF7ED', border: '#F97316' },
  Chemistry: { bg: '#F0FDF4', border: '#22C55E' },
  Geography: { bg: '#FFF1F2', border: '#FB7185' },
}

const BRANCHES = ['MECH', 'CSE', 'DS', 'AIML', 'CIVIL']
const SECTIONS = ['A', 'B', 'C', 'D']
const BATCHES  = ['2021', '2022', '2023', '2024', '2025', '2026']

export default function Timetable() {
  const [events,   setEvents]   = useState([])
  const [loading,  setLoading]  = useState(true)
  const [dragging, setDragging] = useState(null)
  const [saved,    setSaved]    = useState(false)
  const [addModal, setAddModal] = useState(null)

  // Header filter state
  const [branch,  setBranch]  = useState('CSE')
  const [section, setSection] = useState('A')
  const [batch,   setBatch]   = useState('2024')

  // Modal form state
  const [form, setForm] = useState({ subject: 'Mathematics', teacher: '', branch: 'CSE', section: 'A', batch: '2024' })

  const dragOver = useRef(null)

  useEffect(() => {
    getTimetableEvents()
      .then(res => {
        setEvents(res.data || [])
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to load timetable events', err)
        setLoading(false)
      })
  }, [])

  const getEvent = (day, period) =>
    events.find(e => e.day === day && e.period === period)

  const handleDragStart = (e, id) => {
    setDragging(id)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDrop = (e, day, period) => {
    e.preventDefault()
    if (!dragging) return
    const conflict = events.find(ev => ev.day === day && ev.period === period && ev.id !== dragging)
    if (conflict) return
    setEvents(prev => prev.map(ev => ev.id === dragging ? { ...ev, day, period } : ev))
    setDragging(null)
    dragOver.current = null
  }

  const handleDragOver = (e, day, period) => {
    e.preventDefault()
    dragOver.current = { day, period }
  }

  const removeEvent = (id) => setEvents(p => p.filter(e => e.id !== id))

  const addEvent = () => {
    if (!addModal || !form.teacher) return
    const colors = SUBJECT_COLORS[form.subject] || { bg: '#F5F5F8', border: '#8A8A9A' }
    const grade = `${form.branch}-${form.section}-${form.batch}`
    setEvents(p => [...p, {
      id: 'e' + Date.now(), subject: form.subject, teacher: form.teacher,
      day: addModal.day, period: addModal.period, ...colors, grade
    }])
    setAddModal(null)
    setForm({ subject: 'Mathematics', teacher: '', branch: 'CSE', section: 'A', batch: '2024' })
  }

  const handleSave = async () => {
    try {
      await saveTimetableEvents(events)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (err) {
      console.error('Failed to save timetable events', err)
    }
  }

  if (loading) {
    return (
      <AdminLayout title="Timetable Builder">
        <div className="flex items-center justify-center h-[50vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Timetable Builder">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        {/* Branch · Section · Batch selectors */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Branch */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Branch</span>
            <select
              value={branch} onChange={e => setBranch(e.target.value)}
              className="text-sm bg-white border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700"
            >
              {BRANCHES.map(b => <option key={b}>{b}</option>)}
            </select>
          </div>

          <span className="text-slate-200 font-black">·</span>

          {/* Section */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Section</span>
            <select
              value={section} onChange={e => setSection(e.target.value)}
              className="text-sm bg-white border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700"
            >
              {SECTIONS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <span className="text-slate-200 font-black">·</span>

          {/* Batch */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Batch</span>
            <select
              value={batch} onChange={e => setBatch(e.target.value)}
              className="text-sm bg-white border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700"
            >
              {BATCHES.map(b => <option key={b}>{b}</option>)}
            </select>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" icon={<RefreshCw size={13} />} onClick={() => setEvents(TIMETABLE_EVENTS)}>Reset</Button>
          <Button size="sm" icon={<Save size={13} />} onClick={handleSave}>{saved ? '✓ Saved!' : 'Save'}</Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.entries(SUBJECT_COLORS).map(([subj, c]) => (
          <span key={subj} className="flex items-center gap-1.5 text-[10px] px-3 py-1 rounded-full border font-bold uppercase tracking-wider shadow-sm"
            style={{ background: c.bg, borderColor: c.border, color: c.border }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.border }} />
            {subj}
          </span>
        ))}
      </div>

      {/* Grid */}
      <Card padding={false} className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[700px]">
          <thead>
            <tr>
              <th className="w-28 px-4 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-r border-slate-100 bg-slate-50">
                Period / Day
              </th>
              {DAYS.map(d => (
                <th key={d} className="px-3 py-4 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] border-b border-r border-slate-100 bg-slate-50 text-center">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERIODS.map((period, pIdx) => (
              <tr key={period}>
                <td className="px-4 py-4 text-[10px] font-black text-slate-400 uppercase tracking-wider border-b border-r border-slate-100 bg-slate-50/50 whitespace-nowrap">
                  {period}
                </td>
                {DAYS.map((_, dIdx) => {
                  const ev = getEvent(dIdx + 1, pIdx)
                  const isDragOver = dragOver.current?.day === dIdx + 1 && dragOver.current?.period === pIdx
                  return (
                    <td key={dIdx}
                      className={`border-b border-r border-slate-100 p-2 align-top timetable-cell transition-all ${isDragOver ? 'bg-blue-50/50 ring-2 ring-inset ring-blue-500' : ''}`}
                      onDragOver={e => handleDragOver(e, dIdx + 1, pIdx)}
                      onDrop={e => handleDrop(e, dIdx + 1, pIdx)}
                      onDragLeave={() => { dragOver.current = null }}>
                      {ev ? (
                        <div
                          draggable
                          onDragStart={e => handleDragStart(e, ev.id)}
                          onDragEnd={() => setDragging(null)}
                          className={`timetable-event rounded-xl px-3 py-2.5 border-l-4 relative group shadow-sm transition-all hover:shadow-md cursor-grab active:cursor-grabbing ${dragging === ev.id ? 'opacity-50 scale-95' : ''}`}
                          style={{ background: ev.color, borderLeftColor: ev.border }}>
                          <div className="flex items-start justify-between gap-1">
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 truncate">{ev.subject}</p>
                              <p className="text-[10px] font-bold text-slate-500 truncate mt-0.5">{ev.teacher}</p>
                            </div>
                            <button onClick={() => removeEvent(ev.id)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 text-slate-400 hover:text-rose-500">
                              <Trash2 size={12} />
                            </button>
                          </div>
                          <div className="absolute top-1 right-6 opacity-0 group-hover:opacity-30">
                            <GripVertical size={14} className="text-slate-900" />
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setAddModal({ day: dIdx + 1, period: pIdx })}
                          className="w-full h-full min-h-[60px] rounded-xl flex items-center justify-center text-slate-200 hover:text-blue-600 hover:bg-blue-50/50 transition-all group border-2 border-dashed border-transparent hover:border-blue-200">
                          <Plus size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-6 text-center">
        Drag and drop events to reschedule · Click empty cell to add · Hover event to remove
      </p>

      {/* Add event modal */}
      {addModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl p-8 animate-in zoom-in-95 duration-200">
            <h3 className="font-display font-bold text-slate-900 text-xl tracking-tight mb-6">
              Add — {DAYS[addModal.day - 1]}, {PERIODS[addModal.period]}
            </h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Subject</label>
                <select value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                  className="w-full text-sm bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
                  {Object.keys(SUBJECT_COLORS).map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Teacher *</label>
                <input value={form.teacher} onChange={e => setForm(p => ({ ...p, teacher: e.target.value }))} placeholder="e.g. Mr. Arjun"
                  className="w-full text-sm bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-300" />
              </div>
              {/* Branch / Section / Batch — horizontal row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Branch</label>
                  <select value={form.branch} onChange={e => setForm(p => ({ ...p, branch: e.target.value }))}
                    className="w-full text-sm bg-white border border-slate-200 rounded-xl px-3 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
                    {BRANCHES.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Section</label>
                  <select value={form.section} onChange={e => setForm(p => ({ ...p, section: e.target.value }))}
                    className="w-full text-sm bg-white border border-slate-200 rounded-xl px-3 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
                    {SECTIONS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Batch</label>
                  <select value={form.batch} onChange={e => setForm(p => ({ ...p, batch: e.target.value }))}
                    className="w-full text-sm bg-white border border-slate-200 rounded-xl px-3 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
                    {BATCHES.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-8">
              <button onClick={() => setAddModal(null)} className="text-xs font-bold text-slate-500 hover:text-slate-900 uppercase tracking-widest px-4 py-2 transition-colors">Cancel</button>
              <Button onClick={addEvent} icon={<Plus size={14} />}>Add Class</Button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
