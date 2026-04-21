import {
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

export type UserId = string;

export type User = {
  id: UserId;
  name: string;
  description: string;
};

type UsersState = {
  entities: Record<string, User>;
  ids: UserId[];
  selectedUserId: string | undefined;
  fetchUsersStatus: "idle" | "pending" | "success" | "failed";
};

const initialUsersState: UsersState = {
  entities: {},
  ids: [],
  selectedUserId: undefined,
  fetchUsersStatus: "idle",
};

export const usersSlice = createSlice({
  name: "users",
  initialState: initialUsersState,
  selectors: {
    selectSelectedUser: (state) => state.selectedUserId,
    selectUsersEntities: (state) => state.entities,
    selectUsersIds: (state) => state.ids,
    selectIsFetchUsersPending: (state) => state.fetchUsersStatus === "pending",
    selectIsFetchUsersIdle: (state) => state.fetchUsersStatus === "idle",
    // RESELECT
    selectUsersList: createSelector(
      [
        (state) => state.ids,
        (state) => state.entities,
        (_, sort: "asc" | "desc") => sort,
      ],
      (usersIds, entities, sort) => {
        return usersIds
          .map((id) => entities[id])
          .sort((a, b) => {
            if (sort === "asc") {
              return a.name.localeCompare(b.name);
            } else {
              return b.name.localeCompare(a.name);
            }
          });
      }
    ),
  },
  reducers: {
    fetchUsersPending: (state) => {
      state.fetchUsersStatus = "pending";
    },
    fetchUsersFailed: (state) => {
      state.fetchUsersStatus = "failed";
    },
    fetchUsersSuccess: (state, action: PayloadAction<{ users: User[] }>) => {
      const { users } = action.payload;

      state.entities = users.reduce(
        (acc, curr) => ({ ...acc, [curr.id]: curr }),
        {}
      );
      state.ids = users.map((user) => user.id);

      state.fetchUsersStatus = "success";
    },
    removeSelected: (state) => {
      state.selectedUserId = undefined;
    },
    select: (state, action: PayloadAction<{ id: UserId }>) => {
      const { id } = action.payload;

      state.selectedUserId = id;
    },
  },
});
