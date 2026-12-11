import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Authentication/authSlice";
import loaderReducer from "../Authentication/loaderSlice";
import hospitalAuthSliceReducer from "../Authentication/hospitalAuthSlice";
import  bloodbankAuthSliceReducer  from "../Authentication/bloodbankAuthSlice";

export default configureStore({
  reducer: {
    user: authReducer,
    loader: loaderReducer,
    hospital: hospitalAuthSliceReducer,
    bloodbank: bloodbankAuthSliceReducer
  },
});
