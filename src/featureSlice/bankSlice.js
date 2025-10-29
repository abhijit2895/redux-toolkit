import { createSlice } from "@reduxjs/toolkit";

const bankReducer=createSlice({
    name:"bank",
    initialState:{balance:2000},
    reducers:{
        deposit:(state,action)=>{
            state.balance+=action.payload
        },
        withdraw:(state,action)=>{
            if(state.balance>=action.payload){
                state.balance-=action.payload
            }else{
                alert("Insufficient balance")
            }
        }
    }
})

export const {deposit,withdraw}=bankReducer.actions
export default bankReducer.reducer