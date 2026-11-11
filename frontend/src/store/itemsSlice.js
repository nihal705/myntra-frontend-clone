import { createSlice } from "@reduxjs/toolkit";

const itemsSlice = createSlice({
  name: 'items',
  initialState: [], // Start with empty array
  reducers: {
    addInitialItems: (state, action) => {
      // Ensure we always return an array
      const items = Array.isArray(action.payload) ? action.payload : [];
      return items.filter(item => item !== null && item !== undefined);
    }
  }
});

export const itemsActions = itemsSlice.actions;
export default itemsSlice;