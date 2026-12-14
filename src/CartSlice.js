
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
    name: 'cartSlice',
    initialState: [],

    reducers: {
        addToCart: (state, action) => {

            let item = state.find(
                (item) => item.id === action.payload.id
            );

            if (item) {
                item.quantity += 1;
            }
            else {
                state.push({
                    ...action.payload,
                    quantity: 1
                });
            }
        },
        removeFromCart: (state, action) => {
      let itemindex = state.findIndex(
        (item) => item.name === action.payload.name
      );
      if (itemindex != -1) {
        state.splice(itemindex, 1);
      }
    }
    }
});

// Export function
export const { addToCart,removeFromCart} = cartSlice.actions;

// Export slice
export default cartSlice.reducer;
