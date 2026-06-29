import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSubjects, createSubject, updateSubject, deleteSubject } from '../store/slices/subjectsSlice';
import { Plus, Edit2, Trash2, BookOpen } from 'lucide-react';

const COLORS = ['#4F46E5', '#0891B2', '#059669', '#D97706', '#DC2626', '#7C3AED', '#DB2777'];

function SubjectModal({ subject, onClose, onSave }) {
  const [form, setForm] = useState(subject || { name: '', color: '#4F46E5', description: '' });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>{subject ? 'Edit Subject' : 'New Subject'}</h3>
        <div className="form-group">
          <label>Name</label>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Mathematics" />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Optional description" rows={3} />
        </div>
        <div className="form-group">
          <label>Color</label>
          <div className="color-picker">
            {COLORS.map(c => (
              <button key={c} className={`color-dot ${form.color === c ? 'selected' : ''}`}
                style={{ background: c }} onClick={() => setForm({ ...form, color: c })} />
            ))}
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSave(form)} disabled={!form.name}>Save</button>
        </div>
      </div>
    </div>
  );
}

export default function Subjects() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(s => s.subjects);
  const [modal, setModal] = useState(null);

  useEffect(() => { dispatch(fetchSubjects()); }, [dispatch]);

  const handleSave = async (form) => {
    if (modal.subject) {
      await dispatch(updateSubject({ id: modal.subject.id, ...form }));
    } else {
      await dispatch(createSubject(form));
    }
    setModal(null);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Subjects</h1>
          <p className="text-muted">Organize your study areas</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ subject: null })}>
          <Plus size={16} /> New Subject
        </button>
      </div>

      {loading ? <div className="page-loading">Loading...</div> : (
        items.length === 0 ? (
          <div className="empty-state">
            <BookOpen size={48} />
            <h3>No subjects yet</h3>
            <p>Create your first subject to get started</p>
            <button className="btn btn-primary" onClick={() => setModal({ subject: null })}>
              <Plus size={16} /> Add Subject
            </button>
          </div>
        ) : (
          <div className="subjects-grid">
            {items.map(sub => (
              <div className="subject-card" key={sub.id} style={{ borderLeftColor: sub.color }}>
                <div className="subject-color" style={{ background: sub.color }} />
                <div className="subject-body">
                  <h3>{sub.name}</h3>
                  {sub.description && <p className="text-muted">{sub.description}</p>}
                  <div className="subject-meta">{sub.task_count} task{sub.task_count !== 1 ? 's' : ''}</div>
                </div>
                <div className="subject-actions">
                  <button className="icon-btn" onClick={() => setModal({ subject: sub })}><Edit2 size={16} /></button>
                  <button className="icon-btn danger" onClick={() => dispatch(deleteSubject(sub.id))}><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        )
      )}
      {modal && <SubjectModal subject={modal.subject} onClose={() => setModal(null)} onSave={handleSave} />}
    </div>
  );
}
