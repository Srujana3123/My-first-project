import {createSlice} from "@reduxjs/toolkit"

const initialState = {

    cartItems:[],
    cartCount:0
    
}
 const cartSlice = createSlice({
    name:"myCart",
    initialState,
    reducers:{

        addCart(state,action ){
            state.cartItems.push(action.payload);
            state.cartCount = state.cartItems.length;
        },
        remove(state,action){
            state.cartItems.splice(action.payload,1);
            state.cartCount = state.cartItems.length;

        }
    }
 })
 export const{addCart,remove} = cartSlice.actions;
 export default cartSlice.reducer;


