import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector, useStore } from "react-redux";

import { countersReducer } from "./counters.ts";
import { users, usersReducer, usersSlice } from "./users.ts";
import type { AppState } from "./state.ts";

/**
 * `configureStore` подключает slice-редьюсеры и middleware RTK (в т.ч. проверки).
 */
export const store = configureStore({
  reducer: {
    counters: countersReducer,
    users: usersReducer,
  },
});

store.dispatch(usersSlice.actions.stored({ users }));

export type { AppState } from "./state.ts";
export type AppDispatch = typeof store.dispatch;
type Store = typeof store;

export const useAppSelector = useSelector.withTypes<AppState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppStore = useStore.withTypes<Store>();
