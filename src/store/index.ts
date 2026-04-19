import {
  combineReducers,
  legacy_createStore as createStore,
  type Reducer,
} from "redux";
import { useDispatch, useSelector, useStore } from "react-redux";

import { countersReducer } from "./counters.ts";
import { usersReducer, users, usersActions } from "./users.ts";
import type { AppState } from "./state.ts";

/**
 * `combineReducers` собирает несколько редьюсеров в один:
 * ключ в объекте = ключ в `state` (например `state.counters`, `state.users`).
 */
const combinedReducer = combineReducers({
  counters: countersReducer,
  users: usersReducer,
});

/**
 * В Redux 5 тип `combineReducers` связывает preloaded state с `Partial`, и тогда
 * TypeScript может считать, что в `useSelector` приходит `Partial<AppState>`.
 * Для учебного кода явно фиксируем редьюсер как `Reducer<AppState>`, чтобы
 * селекторы и хуки совпадали с реальной полной формой state.
 */
export const rootReducer = combinedReducer as unknown as Reducer<AppState>;

/**
 * `createStore` создаёт хранилище: один объект state и функция `dispatch(action)`.
 * В Redux 5 рекомендуют `configureStore` из RTK; для «чистого» Redux используем
 * `legacy_createStore` (то же API, что раньше называлось `createStore`).
 */
export const store = createStore(rootReducer);

/**
 * Начальная загрузка списка пользователей в state (как раньше через dispatch
 * после создания store).
 */
store.dispatch(usersActions.stored(users));

export type { AppState } from "./state.ts";
export type AppDispatch = typeof store.dispatch;
type Store = typeof store;

/** Типизированные хуки — чтобы `dispatch` и `state` знали типы из нашего store. */
export const useAppSelector = useSelector.withTypes<AppState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppStore = useStore.withTypes<Store>();
