import { createSlice } from "@reduxjs/toolkit";

const bagSlice = createSlice({
  name: 'bag',
  initialState: [],
  reducers: {
    addToBag: (state, action) => {
      state.push(action.payload);
    },
    removeFromBag: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    },
    increaseQuantity: (state, action) => {
      // This is handled by adding a new item
      const item = state.find(item => item.id === action.payload);
      if (item) {
        state.push(item);
      }
    },
    decreaseQuantity: (state, action) => {
      const index = state.findIndex(item => item.id === action.payload);
      if (index !== -1) {
        state.splice(index, 1);
      }
    },
    clearBag: (state) => {
      return [];
    }
  }
});

export const bagActions = bagSlice.actions;
export default bagSlice;