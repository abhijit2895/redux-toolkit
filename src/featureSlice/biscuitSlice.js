import { createSlice } from "@reduxjs/toolkit";

const biscuitSlice=createSlice({
    name:'biscuit',
    initialState:0,
    reducers:{
        increment:state=>state+1,
        decrement:state=>state-1
    }
})

export const {increment,decrement}=biscuitSlice.actions;
export default biscuitSlice.reducer