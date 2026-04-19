import { createSelector } from "reselect";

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

export const USERS_STORED = "users/stored" as const;
export const USERS_REMOVE_SELECTED = "users/removeSelected" as const;
export const USERS_SELECT = "users/select" as const;

export type UsersStoredAction = {
  type: typeof USERS_STORED;
  payload: { users: User[] };
};

export type UsersRemoveSelectedAction = {
  type: typeof USERS_REMOVE_SELECTED;
};

export type UsersSelectAction = {
  type: typeof USERS_SELECT;
  payload: { id: UserId };
};

export type UsersAction =
  | UsersStoredAction
  | UsersRemoveSelectedAction
  | UsersSelectAction;

export const usersActions = {
  stored: (users: User[]): UsersStoredAction => ({
    type: USERS_STORED,
    payload: { users },
  }),
  removeSelected: (): UsersRemoveSelectedAction => ({
    type: USERS_REMOVE_SELECTED,
  }),
  select: (payload: { id: UserId }): UsersSelectAction => ({
    type: USERS_SELECT,
    payload,
  }),
};

/**
 * Редьюсер users: каждое ветвление возвращает новый state (иммутабельность).
 */
export function usersReducer(
  state: UsersState = initialUsersState,
  action: UsersAction
): UsersState {
  switch (action.type) {
    case USERS_STORED: {
      const { users: list } = action.payload;
      const entities: Record<string, User> = {};
      for (const u of list) {
        entities[u.id] = u;
      }
      return {
        ...state,
        entities,
        ids: list.map((u) => u.id),
      };
    }
    case USERS_REMOVE_SELECTED:
      return { ...state, selectedUserId: undefined };
    case USERS_SELECT:
      return { ...state, selectedUserId: action.payload.id };
    default:
      return state;
  }
}

// --- Селекторы: базовые — простые функции от AppState ---

export const selectSelectedUserId = (state: AppState) =>
  state.users.selectedUserId;

export const selectUsersEntities = (state: AppState) =>
  state.users.entities;

export const selectUsersIds = (state: AppState) => state.users.ids;

/**
 * Мемоизированный селектор (reselect): результат пересчитывается только если
 * изменились входные селекторы (ids, entities, sort). Это как `createSelector`
 * внутри Redux Toolkit.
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
