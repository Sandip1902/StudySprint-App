import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchDashboard = createAsyncThunk('dashboard/fetch', async () => {
  const { data } = await api.get('/dashboard/');
  return data;
});

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: { stats: null, loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboard.pending, (s) => { s.loading = true; })
      .addCase(fetchDashboard.fulfilled, (s, a) => { s.loading = false; s.stats = a.payload; })
      .addCase(fetchDashboard.rejected, (s) => { s.loading = false; });
  },
});

export default dashboardSlice.reducer;
