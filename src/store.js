
import { configureStore } from '@reduxjs/toolkit';

import cartReducer from './CartSlice';

const store = configureStore({ // configure the store 
    reducer: { //store contains the reducers and the global state 
        cart: cartReducer //cart is a global state
    }
});

export default store;
