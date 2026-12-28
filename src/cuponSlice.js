
import { createSlice } from "@reduxjs/toolkit";
import { coupons } from "./Cupon";

const cuponSlice = createSlice({

    name: "cupon",

    initialState: {
        code: "",
        discount: 0,
        applied: false,
        message: "",
    },

    reducers: {

        applyCupon: (state, action) => {

            const finalCuponCode = action.payload.trim().toUpperCase();

            if (finalCuponCode in coupons) {

                state.code = finalCuponCode;
                state.discount = coupons[finalCuponCode];
                state.applied = true;

                state.message = `Coupon "${finalCuponCode}" applied! You got ${coupons[finalCuponCode]}% off.`;

            } else {

                state.code = "";
                state.discount = 0;
                state.applied = false;
                state.message = "Invalid coupon code.";

            }

        }

    }

});

export const { applyCupon } = cuponSlice.actions;

export default cuponSlice.reducer;
