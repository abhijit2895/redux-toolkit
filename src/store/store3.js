import { configureStore } from "@reduxjs/toolkit";
import usersReducer from '../featureSlice/userSlice'
const store3=configureStore({
    reducer:{
        users:usersReducer
    }
})

export default store3