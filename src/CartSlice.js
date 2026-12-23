
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({ 
    name: 'cartSlice',
    initialState: [], //intial state is empty

    reducers: {
        addToCart: (state, action) => { // here state mens exsisting state and action menas user actions

            let item = state.find( // checking exsisting element with user element if match increase the count else push the item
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
        removeFromCart: (state, action) => { // remove cart logic 
      let itemindex = state.findIndex(
        (item) => item.name === action.payload.name
      );
      if (itemindex != -1) {
        state.splice(itemindex, 1);
      }
    },
       incrementCart: (state, action) => { //increment logic
      let itemindex = state.findIndex(
        (item) => item.name === action.payload.name
      );

     if (itemindex !== -1) {
       state[itemindex].quantity += 1;
      }
    },
       decrementCart: (state, action) => { // decrement logic
        let itemindex = state.findIndex(
            (item) => item.name === action.payload.name
        );
        if (itemindex !== -1) {
            if (state[itemindex].quantity > 1) {
                state[itemindex].quantity -= 1;
            } 
        }
    },
    clearCart: (state) => (
        state = []
    )
}
});

// Export function
export const { addToCart,removeFromCart,incrementCart,decrementCart,clearCart} = cartSlice.actions; //here export the cart actions

// Export slice
export default cartSlice.reducer;
