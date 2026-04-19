import { createAction, createReducer, createSelector } from "@reduxjs/toolkit";

import type { AppState } from "./state.ts";

export type UserId = string;

export type User = {
  id: UserId;
  name: string;
  description: string;
};

/** Начальные данные (как раньше) — подставляются в store при создании. */
export const users: User[] = Array.from({ length: 3000 }, (_, index) => ({
  id: `user-${index}`,
  name: `User ${index}`,
  description: `Description for user ${index}`,
}));

type UsersState = {
  entities: Record<string, User>;
  ids: UserId[];
  selectedUserId: string | undefined;
};

export type { UsersState };

const initialUsersState: UsersState = {
  entities: {},
  ids: [],
  selectedUserId: undefined,
};

const stored = createAction<{ users: User[] }>("users/stored");
const removeSelected = createAction("users/removeSelected");
const select = createAction<{ id: UserId }>("users/select");

export type UsersAction =
  | ReturnType<typeof stored>
  | ReturnType<typeof removeSelected>
  | ReturnType<typeof select>;

/**
 * Объект с теми же именами, что раньше — удобно диспатчить из компонентов.
 */
export const usersActions = {
  stored: (list: User[]) => stored({ users: list }),
  removeSelected,
  select,
};

/**
 * `createReducer` + Immer: для `stored` можно присвоить `entities` и `ids`
 * напрямую, без ручного spread копирования всего state.
 */
export const usersReducer = createReducer(initialUsersState, (builder) => {
  builder.addCase(stored, (state, action) => {
    const { users: list } = action.payload;
    state.entities = {};
    for (const u of list) {
      state.entities[u.id] = u;
    }
    state.ids = list.map((u) => u.id);
  });
  builder.addCase(removeSelected, (state) => {
    state.selectedUserId = undefined;
  });
  builder.addCase(select, (state, action) => {
    state.selectedUserId = action.payload.id;
  });
});

// --- Селекторы: базовые — простые функции от AppState ---

export const selectSelectedUserId = (state: AppState) =>
  state.users.selectedUserId;

export const selectUsersEntities = (state: AppState) =>
  state.users.entities;

export const selectUsersIds = (state: AppState) => state.users.ids;

/**
 * `createSelector` входит в Redux Toolkit (на базе reselect): мемоизация
 * производных данных от state.
 */
export const selectUsersList = createSelector(
  [
    selectUsersIds,
    selectUsersEntities,
    (_state: AppState, sort: "asc" | "desc") => sort,
  ],
  (ids, entities, sort) => {
    return ids
      .map((id) => entities[id])
      .filter((u): u is User => u !== undefined)
      .sort((a, b) => {
        if (sort === "asc") {
          return a.name.localeCompare(b.name);
        }
        return b.name.localeCompare(a.name);
      });
  }
);
