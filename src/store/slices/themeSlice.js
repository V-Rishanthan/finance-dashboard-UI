import { createSlice } from '@reduxjs/toolkit';

const saved = typeof window !== 'undefined' ? localStorage.getItem('theme') : null;

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: saved || 'dark',
  },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', state.mode);
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
