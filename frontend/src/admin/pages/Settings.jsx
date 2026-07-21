import React, { useState } from 'react'
import AdminLayout from '../layouts/AdminLayout'
import { Card, Button, Tabs, Input, Badge } from '../components/ui'
import { Shield, Plus, Trash2, Eye, EyeOff, CheckCircle2, Save } from 'lucide-react'

const SETTING_TABS = ['School Info', 'Notifications', 'Security', 'Admin Users', 'Appearance']

export default function Settings() {
  const [tab, setTab]   = useState('School Info')
  const [saved, setSaved] = useState(false)
  const [showPw, setShowPw] = useState(false)

  const [admins, setAdmins] = useState([
    { id:'1', name:'Admin User',    email:'admin@school.edu',   role:'Super Admin', active:true },
    { id:'2', name:'Ms. Principal', email:'principal@school.edu',role:'Admin',       active:true },
    { id:'3', name:'IT Manager',    email:'it@school.edu',      role:'Viewer',      active:false },
  ])

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }

  return (
    <AdminLayout title="Settings">
      <Card padding={false}>
        <Tabs tabs={SETTING_TABS} active={tab} onChange={setTab}/>
        <div className="p-6 tab-panel">

          {/* -- School Info -- */}
          {tab === 'School Info' && (
            <div className="max-w-lg space-y-5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-azure-500 flex items-center justify-center text-white text-2xl font-display font-bold">
                  E
                </div>
                <div>
                  <Button variant="secondary" size="sm">Upload Logo</Button>
                  <p className="text-xs text-ink-400 mt-1">PNG, JPG up to 2MB</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="School Name" defaultValue="EduCMS Academy"/>
                <Input label="Short Name / Code" defaultValue="ECA"/>
                <Input label="Email" type="email" defaultValue="admin@educms.edu"/>
                <Input label="Phone" defaultValue="+91 40 1234 5678"/>
                <div className="sm:col-span-2">
                  <Input label="Address" defaultValue="123 Knowledge Park, Hyderabad, Telangana 500081"/>
                </div>
                <Input label="Academic Year" defaultValue="2025–2026"/>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-ink-500">Board / Curriculum</label>
                  <select className="w-full text-sm bg-ink-50 border border-ink-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-azure-400">
                    {['CBSE','ICSE','State Board','IB','Cambridge'].map(b=><option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>
              <Button onClick={handleSave} icon={saved ? <CheckCircle2 size={14}/> : <Save size={14}/>}>
                {saved ? 'Saved!' : 'Save Changes'}
              </Button>
            </div>
          )}

          {/* -- Notifications -- */}
          {tab === 'Notifications' && (
            <div className="max-w-lg space-y-4">
              <p className="text-sm text-ink-500 mb-4">Configure which events trigger notifications and how they're delivered.</p>
              {[
                { label:'New student enrollment',      email:true,  sms:false, push:true, id: 'n1'  },
                { label:'Assignment submission',        email:true,  sms:false, push:false, id: 'n2' },
                { label:'Attendance below threshold',   email:true,  sms:true,  push:true, id: 'n3'  },
                { label:'Parent message received',      email:false, sms:false, push:true, id: 'n4'  },
                { label:'Timetable changes',            email:true,  sms:true,  push:false, id: 'n5' },
                { label:'Password reset requests',      email:true,  sms:false, push:false, id: 'n6' },
              ].map(n => (
                <div key={n.id} className="flex items-center justify-between py-3 border-b border-ink-50">
                  <span className="text-sm text-ink-700">{n.label}</span>
                  <div className="flex gap-4">
                    {(['email','sms','push']).map(ch => (
                      <label key={ch} className="flex items-center gap-1.5 cursor-pointer">
                        <input type="checkbox" defaultChecked={n[ch]}
                          className="rounded border-ink-300 text-azure-500 focus:ring-azure-400"/>
                        <span className="text-xs text-ink-400 capitalize">{ch}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              <Button onClick={handleSave} icon={<Save size={14}/>}>Save Preferences</Button>
            </div>
          )}

          {/* -- Security -- */}
          {tab === 'Security' && (
            <div className="max-w-md space-y-6">
              <div>
                <h3 className="font-medium text-ink-800 mb-4">Change Admin Password</h3>
                <div className="space-y-3">
                  <Input label="Current Password" type="password" placeholder="••••••••"/>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-ink-500">New Password</label>
                    <div className="relative">
                      <input type={showPw ? 'text' : 'password'} placeholder="Min. 8 characters"
                        className="w-full text-sm bg-ink-50 border border-ink-200 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-azure-400"/>
                      <button onClick={() => setShowPw(p=>!p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700">
                        {showPw ? <EyeOff size={15}/> : <Eye size={15}/>}
                      </button>
                    </div>
                  </div>
                  <Input label="Confirm New Password" type="password" placeholder="Re-enter password"/>
                  <Button icon={<Shield size={14}/>}>Update Password</Button>
                </div>
              </div>

              <div className="border-t border-ink-100 pt-6">
                <h3 className="font-medium text-ink-800 mb-4">Security Settings</h3>
                <div className="space-y-3">
                  {[
                    { label:'Two-factor authentication', sub:'Require 2FA for all admin logins', on:false },
                    { label:'Session timeout', sub:'Auto-logout after 30 minutes of inactivity', on:true },
                    { label:'Login activity log', sub:'Keep a record of all admin sign-ins', on:true },
                    { label:'Password expiry', sub:'Force password change every 90 days', on:false },
                  ].map(s => (
                    <div key={s.label} className="flex items-center justify-between p-3 bg-ink-50 rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-ink-800">{s.label}</p>
                        <p className="text-xs text-ink-400">{s.sub}</p>
                      </div>
                      <button className={`relative w-10 h-5 rounded-full transition-colors ${s.on ? 'bg-azure-500' : 'bg-ink-200'}`}>
                        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${s.on ? 'left-5' : 'left-0.5'}`}/>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* -- Admin Users -- */}
          {tab === 'Admin Users' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm text-ink-500">{admins.length} admin accounts</p>
                <Button size="sm" icon={<Plus size={13}/>}>Invite Admin</Button>
              </div>
              <div className="space-y-2">
                {admins.map(a => (
                  <div key={a.id} className="flex items-center gap-4 p-4 bg-ink-50 rounded-xl">
                    <div className="w-9 h-9 rounded-full bg-azure-100 flex items-center justify-center text-xs font-bold text-azure-600">
                      {a.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-ink-800">{a.name}</p>
                      <p className="text-xs text-ink-400">{a.email}</p>
                    </div>
                    <Badge variant={a.role==='Super Admin'?'info':a.role==='Admin'?'success':'neutral'}>{a.role}</Badge>
                    <Badge variant={a.active?'success':'neutral'}>{a.active?'Active':'Inactive'}</Badge>
                    <button onClick={() => setAdmins(p=>p.filter(x=>x.id!==a.id))}
                      className="text-ink-300 hover:text-rose-500 transition-colors">
                      <Trash2 size={14}/>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -- Appearance -- */}
          {tab === 'Appearance' && (
            <div className="max-w-md space-y-6">
              <div>
                <h3 className="font-medium text-ink-800 mb-3">Theme</h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { name:'Light', preview:'bg-white border-2 border-azure-500' },
                    { name:'Dark',  preview:'bg-ink-900' },
                    { name:'Auto',  preview:'bg-gradient-to-r from-white to-ink-900' },
                  ].map(t => (
                    <button key={t.name} className={`p-3 rounded-xl border ${t.name==='Light'?'border-azure-500':'border-ink-200'} text-center`}>
                      <div className={`h-12 rounded-lg mb-2 ${t.preview}`}/>
                      <p className="text-xs font-medium text-ink-700">{t.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-ink-800 mb-3">Accent Color</h3>
                <div className="flex gap-3">
                  {['#2563EB','#7C3AED','#059669','#D97706','#E11D48'].map(c => (
                    <button key={c} className={`w-8 h-8 rounded-full border-2 ${c==='#2563EB'?'border-ink-900 scale-110':'border-transparent'} transition-all`}
                      style={{ background:c }}/>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-ink-800 mb-3">Display Density</h3>
                <div className="flex gap-2">
                  {['Compact','Default','Comfortable'].map(d => (
                    <button key={d} className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${d==='Default'?'border-azure-500 bg-azure-50 text-azure-700':'border-ink-200 text-ink-500 hover:border-ink-300'}`}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <Button onClick={handleSave} icon={<Save size={14}/>}>Save Appearance</Button>
            </div>
          )}
        </div>
      </Card>
    </AdminLayout>
  )
}
