import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, createTask, updateTask, deleteTask } from '../store/slices/tasksSlice';
import { fetchSubjects } from '../store/slices/subjectsSlice';
import { Plus, Edit2, Trash2, CheckCircle, Circle, ClipboardList } from 'lucide-react';

const PRIORITIES = ['low', 'medium', 'high'];
const PRIORITY_COLORS = { low: '#059669', medium: '#D97706', high: '#DC2626' };

function TaskModal({ task, subjects, onClose, onSave }) {
  const [form, setForm] = useState(task || { title: '', description: '', priority: 'medium', subject: '', due_date: '' });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>{task ? 'Edit Task' : 'New Task'}</h3>
        <div className="form-group">
          <label>Title</label>
          <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Task title" />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} placeholder="Optional details" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Subject</label>
            <select value={form.subject || ''} onChange={e => setForm({ ...form, subject: e.target.value || null })}>
              <option value="">None</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Priority</label>
            <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
              {PRIORITIES.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Due Date</label>
          <input type="date" value={form.due_date || ''} onChange={e => setForm({ ...form, due_date: e.target.value || null })} />
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSave(form)} disabled={!form.title}>Save</button>
        </div>
      </div>
    </div>
  );
}

export default function Tasks() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(s => s.tasks);
  const { items: subjects } = useSelector(s => s.subjects);
  const [modal, setModal] = useState(null);
  const [filters, setFilters] = useState({ subject: '', priority: '', is_completed: '' });

  useEffect(() => {
    dispatch(fetchSubjects());
    dispatch(fetchTasks());
  }, [dispatch]);

  const applyFilters = () => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
    dispatch(fetchTasks(params));
  };

  const handleSave = async (form) => {
    if (modal.task) {
      await dispatch(updateTask({ id: modal.task.id, ...form }));
    } else {
      await dispatch(createTask(form));
    }
    setModal(null);
  };

  const toggleComplete = (task) => {
    dispatch(updateTask({ id: task.id, is_completed: !task.is_completed }));
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Tasks</h1>
          <p className="text-muted">Manage your study tasks</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ task: null })}>
          <Plus size={16} /> New Task
        </button>
      </div>

      <div className="filter-bar">
        <select value={filters.subject} onChange={e => setFilters({ ...filters, subject: e.target.value })}>
          <option value="">All Subjects</option>
          {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select value={filters.priority} onChange={e => setFilters({ ...filters, priority: e.target.value })}>
          <option value="">All Priorities</option>
          {PRIORITIES.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
        </select>
        <select value={filters.is_completed} onChange={e => setFilters({ ...filters, is_completed: e.target.value })}>
          <option value="">All Status</option>
          <option value="false">Pending</option>
          <option value="true">Completed</option>
        </select>
        <button className="btn btn-secondary" onClick={applyFilters}>Apply</button>
        <button className="btn btn-ghost" onClick={() => { setFilters({ subject: '', priority: '', is_completed: '' }); dispatch(fetchTasks()); }}>Reset</button>
      </div>

      {loading ? <div className="page-loading">Loading...</div> : (
        items.length === 0 ? (
          <div className="empty-state">
            <ClipboardList size={48} />
            <h3>No tasks found</h3>
            <p>Create a task or adjust your filters</p>
          </div>
        ) : (
          <div className="task-list">
            {items.map(task => (
              <div className={`task-card ${task.is_completed ? 'completed' : ''}`} key={task.id}>
                <button className="task-check" onClick={() => toggleComplete(task)}>
                  {task.is_completed ? <CheckCircle size={22} className="text-green" /> : <Circle size={22} />}
                </button>
                <div className="task-body">
                  <div className="task-title">{task.title}</div>
                  {task.description && <div className="task-desc">{task.description}</div>}
                  <div className="task-meta">
                    {task.subject_name && <span className="tag">{task.subject_name}</span>}
                    <span className="priority-badge" style={{ background: PRIORITY_COLORS[task.priority] + '20', color: PRIORITY_COLORS[task.priority] }}>
                      {task.priority}
                    </span>
                    {task.due_date && <span className="tag">Due: {task.due_date}</span>}
                  </div>
                </div>
                <div className="task-actions">
                  <button className="icon-btn" onClick={() => setModal({ task })}><Edit2 size={16} /></button>
                  <button className="icon-btn danger" onClick={() => dispatch(deleteTask(task.id))}><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        )
      )}
      {modal && <TaskModal task={modal.task} subjects={subjects} onClose={() => setModal(null)} onSave={handleSave} />}
    </div>
  );
}
