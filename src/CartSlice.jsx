import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',

  initialState: {
    items: [],
  },

  reducers: {

    // Add a plant to the cart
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

    // Increase quantity
    incrementQuantity: (state, action) => {
      const item = state.items.find(
        item => item.name === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    // Decrease quantity
    decrementQuantity: (state, action) => {
      const item = state.items.find(
        item => item.name === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    // Remove a plant completely
    removeItem: (state, action) => {
      state.items = state.items.filter(
        item => item.name !== action.payload
      );
    },

    // Update plant quantity
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;

      const itemToUpdate = state.items.find(
        item => item.name === name
      );

      if (itemToUpdate && Number.isInteger(quantity) && quantity >= 1) {
        itemToUpdate.quantity = quantity;
      }
    }

  }
});

// Export Redux actions
export const {
  addItem,
  incrementQuantity,
  decrementQuantity,
  removeItem,
  updateQuantity
} = CartSlice.actions;

// Export reducer
export default CartSlice.reducer;
