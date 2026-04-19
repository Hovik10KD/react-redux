import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { AppState } from "./state.ts";

export type CounterId = string;

type CounterState = { counter: number };

/** Состояние: словарь счётчиков по id (каждый счётчик — отдельный объект в state). */
export type CountersState = Record<CounterId, CounterState | undefined>;

const initialCountersState: CountersState = {};

/**
 * `createSlice` объединяет редьюсер, action creators и типы действий:
 * имена кейсов превращаются в `counters/increment` и т.д. (префикс — `name`).
 * Тело редьюсеров оборачивается в Immer — «мутации» безопасны.
 */
export const countersSlice = createSlice({
  name: "counters",
  initialState: initialCountersState,
  reducers: {
    increment(state, action: PayloadAction<{ counterId: CounterId }>) {
      const { counterId } = action.payload;
      if (!state[counterId]) {
        state[counterId] = { counter: 0 };
      }
      state[counterId]!.counter += 1;
    },
    decrement(state, action: PayloadAction<{ counterId: CounterId }>) {
      const { counterId } = action.payload;
      if (!state[counterId]) {
        state[counterId] = { counter: 0 };
      }
      state[counterId]!.counter -= 1;
    },
  },
});

export const countersReducer = countersSlice.reducer;

/** Удобные имена для `bindActionCreators` в компонентах (как раньше). */
export const incrementAction = countersSlice.actions.increment;
export const decrementAction = countersSlice.actions.decrement;

/** Селектор: функция, которая достаёт кусок state для компонента. */
export const selectCounter = (state: AppState, counterId: CounterId) =>
  state.counters[counterId];
