import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchTasks = createAsyncThunk('tasks/fetch', async (filters = {}) => {
  const { data } = await api.get('/tasks/', { params: filters });
  return data;
});

export const createTask = createAsyncThunk('tasks/create', async (payload) => {
  const { data } = await api.post('/tasks/', payload);
  return data;
});

export const updateTask = createAsyncThunk('tasks/update', async ({ id, ...payload }) => {
  const { data } = await api.patch(`/tasks/${id}/`, payload);
  return data;
});

export const deleteTask = createAsyncThunk('tasks/delete', async (id) => {
  await api.delete(`/tasks/${id}/`);
  return id;
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: { items: [], loading: false, error: null, filters: {} },
  reducers: {
    setFilters(state, action) { state.filters = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (s) => { s.loading = true; })
      .addCase(fetchTasks.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
      .addCase(fetchTasks.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })
      .addCase(createTask.fulfilled, (s, a) => { s.items.unshift(a.payload); })
      .addCase(updateTask.fulfilled, (s, a) => {
        const idx = s.items.findIndex(x => x.id === a.payload.id);
        if (idx !== -1) s.items[idx] = a.payload;
      })
      .addCase(deleteTask.fulfilled, (s, a) => {
        s.items = s.items.filter(x => x.id !== a.payload);
      });
  },
});

export const { setFilters } = tasksSlice.actions;
export default tasksSlice.reducer;
