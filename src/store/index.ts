import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector, useStore } from "react-redux";

import { countersReducer } from "./counters.ts";
import { usersReducer, users, usersActions } from "./users.ts";
import type { AppState } from "./state.ts";

/**
 * `configureStore` из Redux Toolkit оборачивает `createStore` + `combineReducers`,
 * подключает devtools и проверки по умолчанию. Редьюсеры здесь — те же `createReducer`.
 */
export const store = configureStore({
  reducer: {
    counters: countersReducer,
    users: usersReducer,
  },
});

store.dispatch(usersActions.stored(users));

export type { AppState } from "./state.ts";
export type AppDispatch = typeof store.dispatch;
type Store = typeof store;

/** Типизированные хуки — чтобы `dispatch` и `state` знали типы из нашего store. */
export const useAppSelector = useSelector.withTypes<AppState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppStore = useStore.withTypes<Store>();
