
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
        removeFromCart: (state,action) => {
            return state.filter(
                (item) => item.id !== action.payload
            );
        }
    }
});

// Export function
export const { addToCart,removeFromCart} = cartSlice.actions;

// Export slice
export default cartSlice.reducer;
