import { configureStore, createSelector } from "@reduxjs/toolkit";
import { useDispatch, useSelector, useStore } from "react-redux";
import { users, usersSlice } from "./users";
import { countersReducer } from "./counters";

export const store = configureStore({
  reducer: { counters: countersReducer, [usersSlice.name]: usersSlice.reducer },
});

store.dispatch(usersSlice.actions.stored({ users }));

export type AppState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
type Store = typeof store;

export const useAppSelector = useSelector.withTypes<AppState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppStore = useStore.withTypes<Store>();
export const createAppSelector = createSelector.withTypes<AppState>();
