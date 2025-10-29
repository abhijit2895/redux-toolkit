import { createSlice } from "@reduxjs/toolkit";

const cakeSlice=createSlice({
    name:'cake',
    initialState:0,
    reducers:{
        incrementC:state=>state+1,
        decrementC:state=>state-1
    }
})

export const {incrementC,decrementC}=cakeSlice.actions;
export default cakeSlice.reducer