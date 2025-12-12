 import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    item: [],
  },

  reducers: {
    additem: (state, action) => {
      state.item.push(action.payload);
    },

    removeitem: (state) => {
      state.item.pop();
    },

    clearCart: (state) => {
      state.item = []; // ✔️ This is the correct way
    },
  },
});

export const { additem, removeitem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
