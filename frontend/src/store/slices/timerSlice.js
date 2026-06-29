import { createSlice } from '@reduxjs/toolkit';

const DEFAULT_DURATION = 25 * 60; // 25 minutes in seconds

const timerSlice = createSlice({
  name: 'timer',
  initialState: {
    isRunning: false,
    timeLeft: DEFAULT_DURATION,
    duration: DEFAULT_DURATION,
    selectedTaskId: null,
    completedSessions: 0,
  },
  reducers: {
    start(state) { state.isRunning = true; },
    pause(state) { state.isRunning = false; },
    reset(state) {
      state.isRunning = false;
      state.timeLeft = state.duration;
    },
    tick(state) {
      if (state.isRunning && state.timeLeft > 0) state.timeLeft -= 1;
    },
    setDuration(state, action) {
      state.duration = action.payload * 60;
      state.timeLeft = action.payload * 60;
      state.isRunning = false;
    },
    setSelectedTask(state, action) { state.selectedTaskId = action.payload; },
    completeSession(state) {
      state.isRunning = false;
      state.completedSessions += 1;
      state.timeLeft = state.duration;
    },
  },
});

export const { start, pause, reset, tick, setDuration, setSelectedTask, completeSession } = timerSlice.actions;
export default timerSlice.reducer;
