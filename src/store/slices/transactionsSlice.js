import { createSlice } from '@reduxjs/toolkit';
import { mockTransactions } from '../../data/mockData';

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: {
    items: mockTransactions,
  },
  reducers: {
    addTransaction: (state, action) => {
      state.items.unshift(action.payload);
    },
    updateTransaction: (state, action) => {
      const index = state.items.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteTransaction: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTransaction, updateTransaction, deleteTransaction } =
  transactionsSlice.actions;
export default transactionsSlice.reducer;
