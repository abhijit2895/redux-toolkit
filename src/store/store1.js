import { configureStore } from "@reduxjs/toolkit";
import biscuitReducer from '../featureSlice/biscuitSlice'
import cakeReducer from '../featureSlice/cakeSlice'
const store1=configureStore({
    reducer:{
      biscuit:biscuitReducer,
      cake:cakeReducer
    }
})

export default store1
