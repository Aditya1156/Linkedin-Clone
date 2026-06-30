import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducer/authReducer/index.js"


/* Steps for STATE MANAGEMENT
Submit Action
Handle action in its reducer
Register Here in Store file -> Reducer

*/


export const store = configureStore({

  reducer: {
    auth: authReducer
  }
})