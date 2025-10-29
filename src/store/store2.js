import { configureStore } from "@reduxjs/toolkit";
import bankReducer from '../featureSlice/bankSlice'
const store2=configureStore({
    reducer:{
        bank:bankReducer
    }
})

export default store2