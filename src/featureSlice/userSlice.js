import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const API_URL='https://jsonplaceholder.typicode.com/users'

export const fetchUsers=createAsyncThunk("users/fetchUsers",async()=>{
    const response=await axios.get(API_URL);
    return response.data
})

export const addUsers=createAsyncThunk("users/addUsers",async(newUser)=>{
    const response=await axios.post(API_URL,newUser);
    return response.data
})

const userSlice=createSlice({
    name:"users",
    initialState:{users:[],loading:false,error:null},
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchUsers.pending,(state,action)=>{
             state.loading=true
        })
        .addCase(fetchUsers.fulfilled,(state,action)=>{
            state.users=action.payload
            state.loading=false
        })
        .addCase(fetchUsers.rejected,(state,action)=>{
            state.loading=false
            state.error=action.error.message
        })
        .addCase(addUsers.pending,(state,action)=>{
             state.loading=true
        })
        .addCase(addUsers.fulfilled,(state,action)=>{
            state.users.push(action.payload)
            state.loading=false
        })
        .addCase(addUsers.rejected,(state,action)=>{
            state.loading=false
            state.error=action.error.message
        })

    }
})

export default userSlice.reducer
