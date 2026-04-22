import { configureStore } from "@reduxjs/toolkit";
import { usersSlice } from "./users";
import { countersReducer } from "./counters";
import { extraArgument } from "../extra-arguments";

export const store = configureStore({
  reducer: { counters: countersReducer, [usersSlice.name]: usersSlice.reducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: { extraArgument } }),
});
