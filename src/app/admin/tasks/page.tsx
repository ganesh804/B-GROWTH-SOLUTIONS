'use client';

import React, { useState, useEffect } from 'react';
import { CheckSquare, Plus, Trash2, X, Calendar, User } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description?: string;
  projectName?: string;
  assigneeName: string;
  priority: string;
  status: string;
  dueDate?: string;
}

const STATUSES = ['Todo', 'In Progress', 'Review', 'Done'];

export default function AdminTasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [projectName, setProjectName] = useState('');
  const [assigneeName, setAssigneeName] = useState('Adharsh Katari');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('Todo');
  const [dueDate, setDueDate] = useState('');

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/tasks');
      if (res.ok) setTasks(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, projectName, assigneeName, priority, status, dueDate }),
    });
    if (res.ok) {
      setModalOpen(false);
      setTitle('');
      setProjectName('');
      setDueDate('');
      fetchTasks();
    }
  };

  const handleStatusChange = async (id: string, nextStatus: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: nextStatus } : t)));
    await fetch('/api/admin/tasks', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: nextStatus }),
    });
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/tasks?id=${id}`, { method: 'DELETE' });
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const priorityBadge = (p: string) => {
    if (p === 'Urgent') return 'bg-rose-50 text-rose-600';
    if (p === 'High') return 'bg-amber-50 text-amber-600';
    if (p === 'Low') return 'bg-slate-100 text-slate-600';
    return 'bg-[#EEF4FF] text-[#1853CF]';
  };

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">Operations Task Board</h1>
          <p className="text-xs text-slate-500 mt-0.5">Assign sprint deliverables and track studio execution</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-semibold shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Create Task</span>
        </button>
      </div>

      {/* 4-Column Kanban */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {STATUSES.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col);
          return (
            <div key={col} className="bg-white rounded-3xl border border-slate-200/80 p-4 space-y-3 shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B1420] flex items-center gap-2">
                  <CheckSquare className="w-3.5 h-3.5 text-[#1853CF]" />
                  {col}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#EEF4FF] text-[#1853CF] text-[10px] font-bold">
                  {colTasks.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {loading ? (
                  <div className="text-xs text-slate-400 text-center py-6">Loading...</div>
                ) : colTasks.length === 0 ? (
                  <div className="text-xs text-slate-400 text-center py-6 bg-[#F8FAFF] rounded-2xl">
                    No tasks
                  </div>
                ) : (
                  colTasks.map((task) => (
                    <div key={task.id} className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100/80 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${priorityBadge(task.priority)}`}>
                          {task.priority}
                        </span>
                        <button onClick={() => handleDelete(task.id)} className="text-slate-400 hover:text-rose-500">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-[#0B1420]">{task.title}</div>
                        {task.projectName && <div className="text-[11px] text-[#1853CF] font-medium mt-0.5">{task.projectName}</div>}
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {task.assigneeName}</span>
                        {task.dueDate && <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {task.dueDate}</span>}
                      </div>

                      <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(task.id, e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-[11px] font-medium text-[#0B1420]"
                      >
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#0B1420]">Create Operations Task</h3>
              <button onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Task title (e.g. Deploy hero animations)"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
              />
              <input
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Project name (optional)"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  value={assigneeName}
                  onChange={(e) => setAssigneeName(e.target.value)}
                  placeholder="Assignee"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                />
                <input
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  placeholder="Due date (e.g. Dec 20)"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-bold uppercase tracking-wider"
              >
                Add Task
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
