import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',

  initialState: {
    items: [],
  },

  reducers: {
    // Add item to cart
    addItem: (state, action) => {
      const { name, image, cost } = action.payload;

      const existingItem = state.items.find(
        item => item.name === name
      );

      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.items.push({
          name,
          image,
          cost,
          quantity: 1
        });
      }
    },

    // Remove item from cart
    removeItem: (state, action) => {
      state.items = state.items.filter(
        item => item.name !== action.payload
      );
    },

    // Increase quantity
    incrementQuantity: (state, action) => {
      const item = state.items.find(
        item => item.name === action.payload
      );

      if (item) {
        item.quantity++;
      }
    },

    // Decrease quantity
    decrementQuantity: (state, action) => {
      const item = state.items.find(
        item => item.name === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity--;
      }
    }
  }
});

// Export Redux actions
export const {
  addItem,
  removeItem,
  incrementQuantity,
  decrementQuantity
} = CartSlice.actions;

// Export reducer
export default CartSlice.reducer;
