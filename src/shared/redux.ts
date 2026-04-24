import {
  asyncThunkCreator,
  buildCreateSlice,
  createAsyncThunk,
  createSelector,
  type ThunkAction,
  type UnknownAction,
} from "@reduxjs/toolkit";
import type { store } from "../app/store";
import { extraArgument } from "../app/extra-arguments";
import { useDispatch, useSelector, useStore } from "react-redux";

export type AppState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
type Store = typeof store;
export type AppThunk<R = void> = ThunkAction<
  R,
  AppState,
  typeof extraArgument,
  UnknownAction
>;

export const useAppSelector = useSelector.withTypes<AppState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppStore = useStore.withTypes<Store>();
export const createAppSelector = createSelector.withTypes<AppState>();
export const createAppAsyncThunk = createAsyncThunk.withTypes<{
  state: AppState;
  dispatch: AppDispatch;
  extra: typeof extraArgument;
}>();
export const createSlice = buildCreateSlice({
  creators: { asyncThunk: asyncThunkCreator },
});
