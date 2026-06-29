import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { start, pause, reset, tick, setDuration, setSelectedTask, completeSession } from '../store/slices/timerSlice';
import { createSession } from '../store/slices/sessionsSlice';
import { fetchTasks } from '../store/slices/tasksSlice';
import { Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';

const DURATIONS = [15, 25, 30, 45, 50, 60];

export default function Timer() {
  const dispatch = useDispatch();
  const { isRunning, timeLeft, duration, selectedTaskId, completedSessions } = useSelector(s => s.timer);
  const { items: tasks } = useSelector(s => s.tasks);
  const intervalRef = useRef(null);

  useEffect(() => {
    dispatch(fetchTasks({ is_completed: false }));
  }, [dispatch]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => dispatch(tick()), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, dispatch]);

  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      dispatch(completeSession());
      dispatch(createSession({ task: selectedTaskId || null, duration_minutes: Math.round(duration / 60) }));
    }
  }, [timeLeft, isRunning]);

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');
  const progress = ((duration - timeLeft) / duration) * 100;

  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Pomodoro Timer</h1>
          <p className="text-muted">Stay focused, take breaks</p>
        </div>
      </div>

      <div className="timer-container">
        <div className="timer-circle-wrapper">
          <svg width="280" height="280" className="timer-svg">
            <circle cx="140" cy="140" r="120" fill="none" stroke="#E5E7EB" strokeWidth="8" />
            <circle cx="140" cy="140" r="120" fill="none" stroke="#4F46E5" strokeWidth="8"
              strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
              strokeLinecap="round" transform="rotate(-90 140 140)"
              style={{ transition: 'stroke-dashoffset 1s linear' }} />
          </svg>
          <div className="timer-display">
            <div className="timer-time">{minutes}:{seconds}</div>
            <div className="timer-status">{isRunning ? 'Focusing...' : timeLeft === duration ? 'Ready' : 'Paused'}</div>
          </div>
        </div>

        <div className="timer-controls">
          <button className="icon-btn lg" onClick={() => dispatch(reset())}><RotateCcw size={24} /></button>
          <button className="btn btn-primary btn-lg" onClick={() => dispatch(isRunning ? pause() : start())}>
            {isRunning ? <><Pause size={20} /> Pause</> : <><Play size={20} /> Start</>}
          </button>
          <button className="icon-btn lg" onClick={() => {
            dispatch(completeSession());
            dispatch(createSession({ task: selectedTaskId || null, duration_minutes: Math.round((duration - timeLeft) / 60) || 1 }));
          }}><CheckCircle size={24} /></button>
        </div>

        <div className="timer-config">
          <div className="form-group">
            <label>Duration (minutes)</label>
            <div className="duration-pills">
              {DURATIONS.map(d => (
                <button key={d} className={`pill ${duration / 60 === d ? 'active' : ''}`}
                  onClick={() => dispatch(setDuration(d))} disabled={isRunning}>{d}m</button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Focus on task (optional)</label>
            <select value={selectedTaskId || ''} onChange={e => dispatch(setSelectedTask(e.target.value || null))} disabled={isRunning}>
              <option value="">No specific task</option>
              {tasks.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
            </select>
          </div>
        </div>

        <div className="sessions-badge">
          <CheckCircle size={18} />
          <span>{completedSessions} session{completedSessions !== 1 ? 's' : ''} completed today</span>
        </div>
      </div>
    </div>
  );
}
