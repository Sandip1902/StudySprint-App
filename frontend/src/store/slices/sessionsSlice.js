import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchSessions = createAsyncThunk('sessions/fetch', async () => {
  const { data } = await api.get('/sessions/');
  return data;
});

export const createSession = createAsyncThunk('sessions/create', async (payload) => {
  const { data } = await api.post('/sessions/', payload);
  return data;
});

const sessionsSlice = createSlice({
  name: 'sessions',
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSessions.fulfilled, (s, a) => { s.items = a.payload; })
      .addCase(createSession.fulfilled, (s, a) => { s.items.unshift(a.payload); });
  },
});

export default sessionsSlice.reducer;
