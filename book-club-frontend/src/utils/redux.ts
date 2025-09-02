import { combineReducers, configureStore } from "@reduxjs/toolkit";
import sampleReducer from "./slices/sampleSlice";
import { useDispatch, useSelector } from "react-redux";

const rootReducer = combineReducers({
  // Add your reducers here
  sample: sampleReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const initialState: RootState = {
  sample: {
    count: 0,
  },
};

const store = configureStore({
  preloadedState: initialState,
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware();
  },
  devTools: process.env.NODE_ENV !== "production",
});

export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

export default store;
