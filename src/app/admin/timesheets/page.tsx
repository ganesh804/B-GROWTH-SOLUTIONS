'use client';

import React, { useState, useEffect } from 'react';
import { Clock, Plus, Trash2, X } from 'lucide-react';

interface TimesheetEntry {
  id: string;
  memberName: string;
  projectName: string;
  taskTitle: string;
  hours: number;
  date: string;
  billable: boolean;
}

export default function AdminTimesheetsPage() {
  const [entries, setEntries] = useState<TimesheetEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [memberName, setMemberName] = useState('Adharsh Katari');
  const [projectName, setProjectName] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [hours, setHours] = useState('2.5');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [billable, setBillable] = useState(true);

  const fetchEntries = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/timesheets');
      if (res.ok) setEntries(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/timesheets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ memberName, projectName, taskTitle, hours, date, billable }),
    });
    if (res.ok) {
      setModalOpen(false);
      setProjectName('');
      setTaskTitle('');
      fetchEntries();
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/timesheets?id=${id}`, { method: 'DELETE' });
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const totalHours = entries.reduce((acc, e) => acc + e.hours, 0);
  const billableHours = entries.filter((e) => e.billable).reduce((acc, e) => acc + e.hours, 0);

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">Operations Timesheets</h1>
          <p className="text-xs text-slate-500 mt-0.5">Track studio sprint hours and billable utilization</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-semibold shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Log Hours</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-[#EEF4FF] text-[#1853CF] flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Total Logged Hours</div>
            <div className="text-xl font-bold text-[#0B1420]">{totalHours.toFixed(1)} hrs</div>
          </div>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Billable Hours</div>
            <div className="text-xl font-bold text-[#0B1420]">{billableHours.toFixed(1)} hrs</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-[#F8FAFF] text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-6">Team Member</th>
                <th className="py-3.5 px-6">Project</th>
                <th className="py-3.5 px-6">Task</th>
                <th className="py-3.5 px-6">Date</th>
                <th className="py-3.5 px-6">Hours</th>
                <th className="py-3.5 px-6">Type</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {loading ? (
                <tr><td colSpan={7} className="py-10 text-center text-slate-400">Loading timesheets...</td></tr>
              ) : entries.length === 0 ? (
                <tr><td colSpan={7} className="py-10 text-center text-slate-400">No hours logged yet.</td></tr>
              ) : (
                entries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-[#F8FAFF] transition-colors">
                    <td className="py-3.5 px-6 font-semibold text-[#0B1420]">{entry.memberName}</td>
                    <td className="py-3.5 px-6 text-[#1853CF] font-medium">{entry.projectName}</td>
                    <td className="py-3.5 px-6 text-slate-600">{entry.taskTitle}</td>
                    <td className="py-3.5 px-6 text-slate-400">{entry.date}</td>
                    <td className="py-3.5 px-6 font-bold text-[#0B1420]">{entry.hours}h</td>
                    <td className="py-3.5 px-6">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${entry.billable ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                        {entry.billable ? 'Billable' : 'Internal'}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <button onClick={() => handleDelete(entry.id)} className="p-2 rounded-xl text-slate-400 hover:text-rose-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#0B1420]">Log Studio Hours</h3>
              <button onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                required
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="Team member"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
              />
              <input
                required
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Project name"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
              />
              <input
                required
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Work completed"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  step="0.5"
                  required
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  placeholder="Hours"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                />
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <input type="checkbox" checked={billable} onChange={(e) => setBillable(e.target.checked)} />
                <span>Billable client hours</span>
              </label>
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-bold uppercase tracking-wider"
              >
                Save Time Entry
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
