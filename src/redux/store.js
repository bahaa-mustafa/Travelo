// store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from  "./Slice/authSlice";
import hotelReducer from  "./Slice/Hotel/hotelSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
     hotel: hotelReducer,
  },
});
