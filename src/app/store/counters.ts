import { createAction, createReducer } from "@reduxjs/toolkit";
import type { AppState } from "../../shared/redux";

type CounterState = { counter: number };
type CountersState = Record<CounterId, CounterState | undefined>;
export type CounterId = string;

export const incrementAction = createAction<{ counterId: CounterId }>(
  "counters/increment"
);
export const decrementAction = createAction<{ counterId: CounterId }>(
  "counters/decrement"
);

const initialCounterState: CounterState = { counter: 0 };
const initialCountersState: CountersState = {};

export const countersReducer = createReducer(
  initialCountersState,
  (builder) => {
    builder.addCase(incrementAction, (state, action) => {
      const { counterId } = action.payload;
      const currentCounter = state[counterId] ?? initialCounterState;

      // IMMER
      if (!state[counterId]) {
        state[counterId] = initialCounterState;
      }

      currentCounter.counter++;
    });
    builder.addCase(decrementAction, (state, action) => {
      const { counterId } = action.payload;
      const currentCounter = state[counterId] ?? initialCounterState;

      // IMMER
      if (!state[counterId]) {
        state[counterId] = initialCounterState;
      }

      currentCounter.counter--;
    });
  }
);

export const selectCounter = (state: AppState, counterId: CounterId) =>
  state.counters[counterId];
