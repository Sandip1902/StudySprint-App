import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSessions } from '../store/slices/sessionsSlice';
import { Clock, Zap } from 'lucide-react';

export default function Sessions() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(s => s.sessions);

  useEffect(() => { dispatch(fetchSessions()); }, [dispatch]);

  const total = items.reduce((sum, s) => sum + s.duration_minutes, 0);
  const hours = Math.floor(total / 60);
  const mins = total % 60;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Focus History</h1>
          <p className="text-muted">Your completed focus sessions</p>
        </div>
        <div className="stat-badge">
          <Clock size={18} />
          <span>Total: {hours}h {mins}m</span>
        </div>
      </div>

      {loading ? <div className="page-loading">Loading...</div> : (
        items.length === 0 ? (
          <div className="empty-state">
            <Zap size={48} />
            <h3>No sessions yet</h3>
            <p>Complete a Pomodoro session to see your history</p>
          </div>
        ) : (
          <div className="sessions-table-wrapper">
            <table className="sessions-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Duration</th>
                  <th>Date</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {items.map(s => (
                  <tr key={s.id}>
                    <td>{s.task_title || <span className="text-muted">General Study</span>}</td>
                    <td><span className="duration-chip">{s.duration_minutes} min</span></td>
                    <td>{new Date(s.completed_at).toLocaleDateString()}</td>
                    <td>{new Date(s.completed_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}
