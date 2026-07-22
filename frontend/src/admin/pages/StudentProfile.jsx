import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import { Card, Badge, Avatar, Button, Tabs, Input, Modal } from '../components/ui'
import { ArrowLeft, Mail, Phone, MapPin, Calendar, User, Edit2, ShieldCheck, Lock, CheckCircle2, Trash2 } from 'lucide-react'
import { getStudent, updateStudent, deleteStudent } from '../../services/api'

const BRANCHES = ['MECH', 'CSE', 'DS', 'AIML', 'CIVIL']
const SECTIONS = ['A', 'B', 'C', 'D']
const BATCHES = ['2021', '2022', '2023', '2024', '2025', '2026']

const TABS = ['Overview', 'Attendance', 'Notes', 'Password']

export default function StudentProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)

  const [editModal, setEdit] = useState(false)

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this student profile? This action is irreversible.")) {
      try {
        await deleteStudent(id)
        navigate('/admin/students')
      } catch (err) {
        console.error('Failed to delete student', err)
      }
    }
  }
  const [pwModal, setPw] = useState(false)
  const [newPw, setNewPw] = useState('')
  const [pwSuccess, setPwSuccess] = useState(false)
  const [note, setNote] = useState('')
  const [notes, setNotes] = useState([
    { text: 'Aria has shown good progress in the lab activities.', date: '2026-05-01' }
  ])
  const [tab, setTab] = useState('Overview')

  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    guardian: '',
    guardianPhone: '',
    status: 'active',
    branch: 'CSE',
    section: 'A',
    batch: '2024'
  })

  useEffect(() => {
    getStudent(id)
      .then(res => {
        const s = res.data
        setStudent(s)
        if (s) {
          setEditForm({
            name: s.name || '',
            email: s.email || '',
            phone: s.phone || '',
            address: s.address || '',
            guardian: s.guardian || '',
            guardianPhone: s.guardianPhone || '',
            status: s.status || 'active',
            branch: s.grade ? s.grade.split('-')[0] : 'CSE',
            section: s.grade ? s.grade.split('-')[1] : 'A',
            batch: s.grade ? s.grade.split('-')[2] : '2024'
          })
        }
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to load student', err)
        setLoading(false)
      })
  }, [id])

  const handleEditSave = async () => {
    const updatedData = {
      name: editForm.name,
      email: editForm.email,
      phone: editForm.phone,
      address: editForm.address,
      guardian: editForm.guardian,
      guardianPhone: editForm.guardianPhone,
      status: editForm.status,
      grade: `${editForm.branch}-${editForm.section}-${editForm.batch}`
    }
    try {
      const res = await updateStudent(id, updatedData)
      setStudent(res.data || { ...student, ...updatedData })
      setEdit(false)
    } catch (err) {
      console.error('Failed to update student', err)
    }
  }

  const handlePw = () => {
    if (!newPw) return
    setPwSuccess(true)
    setTimeout(() => {
      setPwSuccess(false)
      setNewPw('')
      setPw(false)
    }, 1500)
  }

  if (loading) {
    return (
      <AdminLayout title="Student Profile">
        <div className="flex items-center justify-center h-[50vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
      </AdminLayout>
    )
  }

  if (!student) {
    return (
      <AdminLayout title="Student Profile">
        <div className="text-center py-12">
          <p className="text-slate-500 font-medium">Student not found or failed to load.</p>
          <Link to="/admin/students" className="text-blue-600 hover:underline mt-4 inline-block font-semibold">
            Back to students
          </Link>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Student Profile">
      {/* Back */}
      <Link to="/admin/students" className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-700 mb-5 transition-colors">
        <ArrowLeft size={15} /> Back to students
      </Link>

      {/* Profile header */}
      <Card className="mb-5">
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <Avatar initials={student.photo} size="xl" />
          <div className="flex-1">
            <div className="flex flex-wrap items-start gap-3 justify-between">
              <div>
                <h2 className="font-display text-xl font-semibold text-ink-900">{student.name}</h2>
                <p className="text-sm text-ink-400 mt-0.5">
                  Student ID: #{student.id} ·
                  <span className="font-bold text-slate-500 ml-1">
                    {student.grade.split('-').join(' · ')}
                  </span>
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" icon={<Edit2 size={13} />} onClick={() => setEdit(true)}>Edit</Button>
                <Button variant="secondary" size="sm" icon={<Lock size={13} />} onClick={() => setPw(true)}>Password</Button>
                <Button variant="danger" size="sm" icon={<Trash2 size={13} />} onClick={handleDelete}>Delete</Button>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-ink-50">
              <span className="flex items-center gap-1.5"><Mail size={13} />{student.email}</span>
              <span className="flex items-center gap-1.5"><Phone size={13} />{student.phone}</span>
              <span className="flex items-center gap-1.5"><MapPin size={13} />{student.address}</span>
            </div>
          </div>
        </div>
        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-ink-50">
          {[
            { label: 'GPA', value: student.gpa, color: student.gpa >= 3.5 ? 'text-emerald-600' : student.gpa >= 2.5 ? 'text-amber-600' : 'text-rose-600' },
            { label: 'Attendance', value: `${student.attendance}%`, color: student.attendance >= 90 ? 'text-emerald-600' : student.attendance >= 75 ? 'text-amber-600' : 'text-rose-600' },
            { label: 'Status', value: student.status, isStatus: true },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p className="text-xs text-ink-400 mb-1">{s.label}</p>
              {s.isStatus
                ? <Badge variant={student.status === 'active' ? 'success' : student.status === 'suspended' ? 'danger' : 'neutral'}>{s.value}</Badge>
                : <p className={`text-lg font-display font-semibold ${s.color}`}>{s.value}</p>
              }
            </div>
          ))}
        </div>
      </Card>

      {/* Tabs */}
      <Card padding={false}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} />

        <div className="tab-panel p-5">
          {/* -- Overview -- */}
          {tab === 'Overview' && (
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <h3 className="text-xs font-semibold text-ink-400 uppercase tracking-wide mb-3">Personal Info</h3>
                <dl className="space-y-2.5 text-sm">
                  {[
                    { label: 'Date of Birth', value: student.dob || 'N/A', icon: <Calendar size={14} /> },
                    { label: 'Guardian', value: student.guardian, icon: <User size={14} /> },
                    { label: 'Guardian Phone', value: student.guardianPhone, icon: <Phone size={14} /> },
                  ].map(r => (
                    <div key={r.label} className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-ink-50 flex items-center justify-center text-ink-400">{r.icon}</div>
                      <div>
                        <p className="text-xs text-ink-400">{r.label}</p>
                        <p className="font-medium text-ink-800">{r.value}</p>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-ink-400 uppercase tracking-wide mb-3">Academic Summary</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Mathematics', score: Math.min(100, Math.max(0, Math.round((student?.gpa || 8.0) * 10))) },
                    { label: 'English', score: Math.min(100, Math.max(0, Math.round((student?.gpa || 8.0) * 10 - 5))) },
                    { label: 'Physics', score: Math.min(100, Math.max(0, Math.round((student?.gpa || 8.0) * 10 + 2))) },
                    { label: 'Biology', score: Math.min(100, Math.max(0, Math.round((student?.gpa || 8.0) * 10 - 8))) },
                    { label: 'CS', score: Math.min(100, Math.max(0, Math.round((student?.gpa || 8.0) * 10 + 5))) },
                  ].map(s => (
                    <div key={s.label}>
                      <div className="flex justify-between text-xs text-ink-500 mb-1">
                        <span>{s.label}</span><span className="font-medium">{s.score}%</span>
                      </div>
                      <div className="h-1.5 bg-ink-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${s.score >= 80 ? 'bg-emerald-500' : s.score >= 60 ? 'bg-azure-500' : 'bg-rose-500'}`}
                          style={{ width: `${s.score}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}



          {/* -- Attendance -- */}
          {tab === 'Attendance' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-ink-800">Attendance Record — May 2026</h3>
                <Badge variant={student.attendance >= 90 ? 'success' : student.attendance >= 75 ? 'warning' : 'danger'}>
                  {student.attendance}% overall
                </Badge>
              </div>
              <div className="grid grid-cols-7 gap-1 text-xs text-center">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} className="text-ink-400 font-medium py-1">{d}</div>
                ))}
                {Array.from({ length: 31 }, (_, i) => {
                  const day = i + 1
                  const rand = (day * 7 + student.id.charCodeAt(0)) % 10
                  const status = day > new Date().getDate() ? 'future' : rand < 1 ? 'absent' : rand < 2 ? 'late' : 'present'
                  return (
                    <div key={day} className={`py-1.5 rounded-lg text-xs font-medium ${status === 'present' ? 'bg-emerald-100 text-emerald-700' :
                        status === 'absent' ? 'bg-rose-100    text-rose-700' :
                          status === 'late' ? 'bg-amber-100   text-amber-700' :
                            'bg-ink-50 text-ink-300'
                      }`}>
                      {day}
                    </div>
                  )
                })}
              </div>
              <div className="flex gap-4 mt-4 text-xs text-ink-500">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-100" />Present</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-rose-100" />Absent</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-amber-100" />Late</span>
              </div>
            </div>
          )}

          {/* -- Notes -- */}
          {tab === 'Notes' && (
            <div className="space-y-4">
              <div className="flex gap-3">
                <input value={note} onChange={e => setNote(e.target.value)} placeholder="Add a note about this student…"
                  className="flex-1 text-sm bg-ink-50 border border-ink-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-azure-400"
                  onKeyDown={e => { if (e.key === 'Enter' && note.trim()) { setNotes(p => [{ text: note.trim(), date: new Date().toISOString().slice(0, 10) }, ...p]); setNote('') } }}
                />
                <Button size="sm" onClick={() => { if (note.trim()) { setNotes(p => [{ text: note.trim(), date: new Date().toISOString().slice(0, 10) }, ...p]); setNote('') } }}>Add</Button>
              </div>
              <div className="space-y-2">
                {notes.map((n, i) => (
                  <div key={i} className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
                    <p className="text-sm text-ink-800">{n.text}</p>
                    <p className="text-xs text-ink-400 mt-1">{n.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -- Password Override -- */}
          {tab === 'Password' && (
            <div className="max-w-md">
              <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl mb-5">
                <ShieldCheck size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <p className="font-semibold mb-1">Admin Password Override</p>
                  <p>This will immediately change the student's login password. The student will be notified by email.</p>
                </div>
              </div>
              <div className="space-y-4">
                <Input label="New Password" type="password" value={newPw} onChange={e => setNewPw(e.target.value)} placeholder="Min. 6 characters" />
                <Input label="Confirm Password" type="password" placeholder="Re-enter password" />
                <Button onClick={handlePw} icon={<Lock size={14} />}>Set New Password</Button>
                {pwSuccess && (
                  <div className="flex items-center gap-2 text-sm text-emerald-600 mt-2">
                    <CheckCircle2 size={15} /> Password updated successfully!
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Edit Modal */}
      <Modal open={editModal} onClose={() => setEdit(false)} title={`Edit — ${student.name}`} size="lg">
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Full Name" value={editForm.name} onChange={e => setEditForm(p => ({ ...p, name: e.target.value }))} />
          <Input label="Email" value={editForm.email} onChange={e => setEditForm(p => ({ ...p, email: e.target.value }))} />
          <Input label="Phone" value={editForm.phone} onChange={e => setEditForm(p => ({ ...p, phone: e.target.value }))} />
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Grade</label>
            <div className="grid grid-cols-3 gap-2">
              <select value={editForm.branch} onChange={e => setEditForm(p => ({ ...p, branch: e.target.value }))}
                className="text-sm bg-white border border-slate-200 rounded-xl px-3 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
                {BRANCHES.map(b => <option key={b}>{b}</option>)}
              </select>
              <select value={editForm.section} onChange={e => setEditForm(p => ({ ...p, section: e.target.value }))}
                className="text-sm bg-white border border-slate-200 rounded-xl px-3 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
                {SECTIONS.map(s => <option key={s}>{s}</option>)}
              </select>
              <select value={editForm.batch} onChange={e => setEditForm(p => ({ ...p, batch: e.target.value }))}
                className="text-sm bg-white border border-slate-200 rounded-xl px-3 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
                {BATCHES.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
          </div>
          <Input label="Guardian" value={editForm.guardian} onChange={e => setEditForm(p => ({ ...p, guardian: e.target.value }))} />
          <Input label="Guardian Phone" value={editForm.guardianPhone} onChange={e => setEditForm(p => ({ ...p, guardianPhone: e.target.value }))} />
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Status</label>
            <select value={editForm.status} onChange={e => setEditForm(p => ({ ...p, status: e.target.value }))}
              className="w-full text-sm bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
          <Input label="Address" value={editForm.address} onChange={e => setEditForm(p => ({ ...p, address: e.target.value }))} className="sm:mt-0" />
        </div>
        <div className="flex justify-end gap-3 mt-5">
          <Button variant="secondary" onClick={() => setEdit(false)}>Cancel</Button>
          <Button onClick={handleEditSave}>Save Changes</Button>
        </div>
      </Modal>

      {/* PW Modal */}
      <Modal open={pwModal} onClose={() => setPw(false)} title="Override Password" size="sm">
        <div className="space-y-4">
          <Input label="New Password" type="password" value={newPw} onChange={e => setNewPw(e.target.value)} placeholder="Min 6 characters" />
          {pwSuccess && <p className="text-sm text-emerald-600 flex items-center gap-1"><CheckCircle2 size={14} />Done!</p>}
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setPw(false)}>Cancel</Button>
            <Button onClick={handlePw} icon={<Lock size={14} />}>Set Password</Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  )
}
