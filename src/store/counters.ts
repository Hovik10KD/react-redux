import { createAction, createReducer } from "@reduxjs/toolkit";

import type { AppState } from "./state.ts";

export type CounterId = string;

type CounterState = { counter: number };

/** Состояние: словарь счётчиков по id (каждый счётчик — отдельный объект в state). */
export type CountersState = Record<CounterId, CounterState | undefined>;

/**
 * `createAction` из Redux Toolkit создаёт типизированный action creator
 * и строковый `type` в одном месте.
 */
export const incrementAction = createAction<{ counterId: CounterId }>(
  "counters/increment"
);
export const decrementAction = createAction<{ counterId: CounterId }>(
  "counters/decrement"
);

export type CountersAction =
  | ReturnType<typeof incrementAction>
  | ReturnType<typeof decrementAction>;

const initialCountersState: CountersState = {};

/**
 * `createReducer` принимает начальное состояние и callback с `builder`.
 * Внутри колбэков Redux Toolkit по умолчанию использует **Immer**: можно
 * писать «мутации» (`state[x].counter++`), а на выходе получится
 * иммутабельное обновление.
 */
export const countersReducer = createReducer(
  initialCountersState,
  (builder) => {
    builder.addCase(incrementAction, (state, action) => {
      const { counterId } = action.payload;
      if (!state[counterId]) {
        state[counterId] = { counter: 0 };
      }
      state[counterId]!.counter += 1;
    });
    builder.addCase(decrementAction, (state, action) => {
      const { counterId } = action.payload;
      if (!state[counterId]) {
        state[counterId] = { counter: 0 };
      }
      state[counterId]!.counter -= 1;
    });
  }
);

/** Селектор: функция, которая достаёт кусок state для компонента. */
export const selectCounter = (state: AppState, counterId: CounterId) =>
  state.counters[counterId];
