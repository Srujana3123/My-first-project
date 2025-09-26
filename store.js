import { configureStore } from "@reduxjs/toolkit";

import myCart from "./cartSlice"

const store = configureStore({
    reducer:{
        cartSlice : myCart
    }
})

export default store;