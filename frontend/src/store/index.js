import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import subjectsReducer from './slices/subjectsSlice';
import tasksReducer from './slices/tasksSlice';
import timerReducer from './slices/timerSlice';
import sessionsReducer from './slices/sessionsSlice';
import dashboardReducer from './slices/dashboardSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    subjects: subjectsReducer,
    tasks: tasksReducer,
    timer: timerReducer,
    sessions: sessionsReducer,
    dashboard: dashboardReducer,
  },
});
