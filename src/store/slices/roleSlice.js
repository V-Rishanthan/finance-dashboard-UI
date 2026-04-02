import { createSlice } from '@reduxjs/toolkit';

const saved = typeof window !== 'undefined' ? localStorage.getItem('role') : null;

const roleSlice = createSlice({
  name: 'role',
  initialState: {
    role: saved || 'viewer',
  },
  reducers: {
    setRole: (state, action) => {
      state.role = action.payload;
      localStorage.setItem('role', action.payload);
    },
  },
});

export const { setRole } = roleSlice.actions;
export default roleSlice.reducer;
