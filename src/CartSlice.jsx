import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',

  initialState: {
    items: []
  },

  reducers: {
    addItem: (state, action) => {
      const { name, image, cost } = action.payload;

      const existingItem = state.items.find(
        item => item.name === name
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          name,
          image,
          cost,
          quantity: 1
        });
      }
    },

    incrementQuantity: (state, action) => {
      const item = state.items.find(
        item => item.name === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decrementQuantity: (state, action) => {
      const item = state.items.find(
        item => item.name === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    removeItem: (state, action) => {
      state.items = state.items.filter(
        item => item.name !== action.payload
      );
    }
  }
});

export const {
  addItem,
  incrementQuantity,
  decrementQuantity,
  removeItem
} = CartSlice.actions;

export default CartSlice.reducer;
