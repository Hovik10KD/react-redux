import type { AppState } from "./state.ts";

export type CounterId = string;

type CounterState = { counter: number };

/** Состояние: словарь счётчиков по id (каждый счётчик — отдельный объект в state). */
export type CountersState = Record<CounterId, CounterState | undefined>;

const initialCounterState = (): CounterState => ({ counter: 0 });

// --- Типы действий (строковые константы — договорённость Redux) ---

export const COUNTERS_INCREMENT = "counters/increment" as const;
export const COUNTERS_DECREMENT = "counters/decrement" as const;

// --- Объекты действий (action creators): чистые функции, возвращающие action ---

/** Action — обычный JS-объект с полем `type` и опционально `payload`. */
export type IncrementAction = {
  type: typeof COUNTERS_INCREMENT;
  payload: { counterId: CounterId };
};

export type DecrementAction = {
  type: typeof COUNTERS_DECREMENT;
  payload: { counterId: CounterId };
};

export type CountersAction = IncrementAction | DecrementAction;

export function incrementAction(payload: {
  counterId: CounterId;
}): IncrementAction {
  return { type: COUNTERS_INCREMENT, payload };
}

export function decrementAction(payload: {
  counterId: CounterId;
}): DecrementAction {
  return { type: COUNTERS_DECREMENT, payload };
}

const initialCountersState: CountersState = {};

/**
 * Редьюсер — чистая функция (state, action) => newState.
 * В отличие от Redux Toolkit + Immer, здесь нельзя мутировать state:
 * всегда возвращаем новый объект/копии вложенных данных.
 */
export function countersReducer(
  state: CountersState = initialCountersState,
  action: CountersAction
): CountersState {
  switch (action.type) {
    case COUNTERS_INCREMENT: {
      const { counterId } = action.payload;
      const prev = state[counterId] ?? initialCounterState();
      return {
        ...state,
        [counterId]: { counter: prev.counter + 1 },
      };
    }
    case COUNTERS_DECREMENT: {
      const { counterId } = action.payload;
      const prev = state[counterId] ?? initialCounterState();
      return {
        ...state,
        [counterId]: { counter: prev.counter - 1 },
      };
    }
    default:
      return state;
  }
}

/** Селектор: функция, которая достаёт кусок state для компонента. */
export const selectCounter = (state: AppState, counterId: CounterId) =>
  state.counters[counterId];
