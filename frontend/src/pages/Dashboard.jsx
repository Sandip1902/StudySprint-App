import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboard } from '../store/slices/dashboardSlice';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Clock, CheckCircle, Zap, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { stats, loading } = useSelector((s) => s.dashboard);
  const { user } = useSelector((s) => s.auth);

  useEffect(() => { dispatch(fetchDashboard()); }, [dispatch]);

  if (loading || !stats) return <div className="page-loading">Loading dashboard...</div>;

  const hours = Math.floor(stats.total_focus_minutes / 60);
  const mins = stats.total_focus_minutes % 60;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Welcome back, {user?.username}! 👋</h1>
        <p className="text-muted">Here's your study overview</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue"><Clock size={24} /></div>
          <div>
            <div className="stat-value">{hours}h {mins}m</div>
            <div className="stat-label">Total Focus Time</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><CheckCircle size={24} /></div>
          <div>
            <div className="stat-value">{stats.completed_tasks}</div>
            <div className="stat-label">Tasks Completed</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><Zap size={24} /></div>
          <div>
            <div className="stat-value">{stats.daily_progress_minutes}m</div>
            <div className="stat-label">Today's Focus</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange"><TrendingUp size={24} /></div>
          <div>
            <div className="stat-value">{stats.recent_sessions.length}</div>
            <div className="stat-label">Recent Sessions</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Weekly Study Chart</h3>
          {stats.weekly_chart.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stats.weekly_chart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => [`${v} min`, 'Focus Time']} />
                <Bar dataKey="minutes" fill="#4F46E5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-chart">No data yet. Start a focus session!</div>
          )}
        </div>

        <div className="card">
          <h3>Recent Sessions</h3>
          {stats.recent_sessions.length > 0 ? (
            <div className="session-list">
              {stats.recent_sessions.map((s) => (
                <div className="session-item" key={s.id}>
                  <div>
                    <div className="session-task">{s.task_title || 'General Study'}</div>
                    <div className="session-date">{new Date(s.completed_at).toLocaleDateString()}</div>
                  </div>
                  <div className="session-duration">{s.duration_minutes}m</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">No sessions yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
