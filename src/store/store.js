import { createStore } from "redux";
import reducerCounter from "./reducerCounter";

const store=createStore(reducerCounter);

export default store;