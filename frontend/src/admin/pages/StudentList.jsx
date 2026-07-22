import React, { useState, useEffect } from 'react'
import AdminLayout from '../layouts/AdminLayout'
import { Card, Badge, Avatar, Button, Input, Modal } from '../components/ui'
import { Search, Plus, Download, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getStudents, createStudent } from '../../services/api'

const BRANCHES = ['MECH', 'CSE', 'DS', 'AIML', 'CIVIL']
const SECTIONS = ['A', 'B', 'C', 'D']
const BATCHES  = ['2021', '2022', '2023', '2024', '2025', '2026']

export default function StudentList() {
  const [search, setSearch] = useState('')
  const [fBranch, setFBranch] = useState('')
  const [fSection, setFSection] = useState('')
  const [fBatch, setFBatch] = useState('')
  const [status, setStatus] = useState('')
  const [addModal, setAddModal] = useState(false)
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ name:'', branch:'CSE', section:'A', batch:'2024', email:'', phone:'', guardian:'' })

  useEffect(() => {
    getStudents()
      .then(res => {
        setStudents(res.data || [])
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch students', err)
        setLoading(false)
      })
  }, [])

  const filtered = students.filter(s => {
    const q = search.toLowerCase()
    const matchQ = !q || s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || String(s.id).includes(q)
    
    // Parse student's grade string (format: BRANCH-SECTION-BATCH or just OLD_GRADE)
    const [sBranch, sSection, sBatch] = s.grade.split('-')
    
    const matchB = !fBranch  || sBranch === fBranch
    const matchSec = !fSection || sSection === fSection
    const matchBat = !fBatch   || sBatch === fBatch
    const matchS = !status || s.status === status
    
    return matchQ && matchB && matchSec && matchBat && matchS
  })

  const grades = [...new Set(students.map(s => s.grade))].sort()

  const handleAdd = async () => {
    if (!form.name || !form.email) return
    const gradeString = `${form.branch}-${form.section}-${form.batch}`
    const newStudent = {
      ...form, 
      id: String(Date.now()).slice(-4),
      grade: gradeString,
      status: 'active', gpa: 0, attendance: 100,
      dob: '', address: '', guardianPhone: '', photo: form.name.split(' ').map(n=>n[0]).join('').toUpperCase()
    }
    try {
      const res = await createStudent(newStudent)
      setStudents(prev => [res.data || newStudent, ...prev])
      setForm({ name:'', branch:'CSE', section:'A', batch:'2024', email:'', phone:'', guardian:'' })
      setAddModal(false)
    } catch (err) {
      console.error('Failed to create student', err)
    }
  }

  if (loading) {
    return (
      <AdminLayout title="Students">
        <div className="flex items-center justify-center h-[50vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
      </AdminLayout>
    )
  }

  const statusBadge = (s) =>
    s === 'active' ? 'success' : s === 'suspended' ? 'danger' : 'neutral'

  return (
    <AdminLayout title="Students">
      {/* Header actions */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="flex-1 relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email, ID…"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        </div>
        <select value={fBranch} onChange={e => setFBranch(e.target.value)}
          className="text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">All Branches</option>
          {BRANCHES.map(b => <option key={b}>{b}</option>)}
        </select>
        <select value={fSection} onChange={e => setFSection(e.target.value)}
          className="text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">All Sections</option>
          {SECTIONS.map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={fBatch} onChange={e => setFBatch(e.target.value)}
          className="text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">All Batches</option>
          {BATCHES.map(b => <option key={b}>{b}</option>)}
        </select>
        <select value={status} onChange={e => setStatus(e.target.value)}
          className="text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="suspended">Suspended</option>
        </select>
        <Button onClick={() => setAddModal(true)} icon={<Plus size={15}/>}>Add Student</Button>
      </div>

      {/* Table */}
      <Card padding={false}>
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
          <span className="text-sm text-slate-500">{filtered.length} students</span>
          <button className="text-xs text-slate-400 hover:text-slate-700 flex items-center gap-1 font-bold uppercase tracking-widest transition-colors">
            <Download size={13}/> Export
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wide">Student</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wide hidden md:table-cell">Grade</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wide hidden lg:table-cell">Email</th>
                <th className="text-center px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wide hidden sm:table-cell">GPA</th>
                <th className="text-center px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wide hidden sm:table-cell">Att.</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wide">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(s => (
                <tr key={s.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar initials={s.photo} size="sm" />
                      <div>
                        <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{s.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">#{s.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 font-medium hidden md:table-cell">{s.grade}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs hidden lg:table-cell">{s.email}</td>
                  <td className="px-4 py-3 text-center hidden sm:table-cell">
                    <span className={`font-bold ${s.gpa >= 3.5 ? 'text-emerald-600' : s.gpa >= 2.5 ? 'text-amber-600' : 'text-rose-600'}`}>
                      {s.gpa}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center hidden sm:table-cell">
                    <span className={`font-bold ${s.attendance >= 90 ? 'text-emerald-600' : s.attendance >= 75 ? 'text-amber-600' : 'text-rose-600'}`}>
                      {s.attendance}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusBadge(s.status)}>{s.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link to={`/admin/students/${s.id}`}
                      className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-bold uppercase tracking-wider">
                      View <ChevronRight size={12}/>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-300 text-sm italic font-medium">No students match your filters.</div>
          )}
        </div>
      </Card>

      {/* Add Student Modal */}
      <Modal open={addModal} onClose={() => setAddModal(false)} title="Add New Student">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Full Name *" value={form.name} onChange={e => setForm(p=>({...p, name:e.target.value}))} placeholder="e.g. Aria Sharma" />
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Branch *</label>
              <select value={form.branch} onChange={e => setForm(p=>({...p, branch:e.target.value}))}
                className="w-full text-sm bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
                {BRANCHES.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Section *</label>
              <select value={form.section} onChange={e => setForm(p=>({...p, section:e.target.value}))}
                className="w-full text-sm bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
                {SECTIONS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Batch *</label>
              <select value={form.batch} onChange={e => setForm(p=>({...p, batch:e.target.value}))}
                className="w-full text-sm bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10">
                {BATCHES.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
          </div>
          </div>
          <Input label="Email *" type="email" value={form.email} onChange={e => setForm(p=>({...p, email:e.target.value}))} placeholder="student@school.edu"/>
          <Input label="Phone" type="tel" value={form.phone} onChange={e => setForm(p=>({...p, phone:e.target.value}))} placeholder="+91 98400 00000"/>
          <Input label="Guardian Name" value={form.guardian} onChange={e => setForm(p=>({...p, guardian:e.target.value}))} placeholder="Parent / Guardian"/>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setAddModal(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Add Student</Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  )
}
