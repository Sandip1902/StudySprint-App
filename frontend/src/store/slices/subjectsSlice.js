import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchSubjects = createAsyncThunk('subjects/fetch', async () => {
  const { data } = await api.get('/subjects/');
  return data;
});

export const createSubject = createAsyncThunk('subjects/create', async (payload) => {
  const { data } = await api.post('/subjects/', payload);
  return data;
});

export const updateSubject = createAsyncThunk('subjects/update', async ({ id, ...payload }) => {
  const { data } = await api.patch(`/subjects/${id}/`, payload);
  return data;
});

export const deleteSubject = createAsyncThunk('subjects/delete', async (id) => {
  await api.delete(`/subjects/${id}/`);
  return id;
});

const subjectsSlice = createSlice({
  name: 'subjects',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubjects.pending, (s) => { s.loading = true; })
      .addCase(fetchSubjects.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
      .addCase(fetchSubjects.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })
      .addCase(createSubject.fulfilled, (s, a) => { s.items.unshift(a.payload); })
      .addCase(updateSubject.fulfilled, (s, a) => {
        const idx = s.items.findIndex(x => x.id === a.payload.id);
        if (idx !== -1) s.items[idx] = a.payload;
      })
      .addCase(deleteSubject.fulfilled, (s, a) => {
        s.items = s.items.filter(x => x.id !== a.payload);
      });
  },
});

export default subjectsSlice.reducer;
