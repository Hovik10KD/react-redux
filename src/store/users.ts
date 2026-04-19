import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type UserId = string;

export type User = {
  id: UserId;
  name: string;
  description: string;
};

/** Начальные данные — подставляются в store при создании. */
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

/**
 * `createSlice` для домена users: редьюсеры + actions + селекторы в одном месте.
 * Секция `selectors` доступна как `usersSlice.selectors` и ожидает корневой state
 * вида `{ users: UsersState }` (ключ совпадает с `name` по умолчанию).
 */
export const usersSlice = createSlice({
  name: "users",
  initialState: initialUsersState,
  reducers: {
    stored(state, action: PayloadAction<{ users: User[] }>) {
      const { users: list } = action.payload;
      state.entities = {};
      for (const u of list) {
        state.entities[u.id] = u;
      }
      state.ids = list.map((u) => u.id);
    },
    removeSelected(state) {
      state.selectedUserId = undefined;
    },
    select(state, action: PayloadAction<{ id: UserId }>) {
      state.selectedUserId = action.payload.id;
    },
  },
  selectors: {
    selectSelectedUserId: (state) => state.selectedUserId,
    selectUsersEntities: (state) => state.entities,
    selectUsersIds: (state) => state.ids,
    /** Мемоизация списка с учётом сортировки (аргумент `sort` — второй параметр селектора). */
    selectUsersList: createSelector(
      [
        (state: UsersState) => state.ids,
        (state: UsersState) => state.entities,
        (_state: UsersState, sort: "asc" | "desc") => sort,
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
    ),
  },
});

export const usersReducer = usersSlice.reducer;

/** Те же имена, что раньше — для `dispatch` из компонентов. */
export const usersActions = usersSlice.actions;

export const selectSelectedUserId = usersSlice.selectors.selectSelectedUserId;
export const selectUsersEntities = usersSlice.selectors.selectUsersEntities;
export const selectUsersList = usersSlice.selectors.selectUsersList;
