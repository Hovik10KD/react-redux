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
  fetchUsersStatus: "idle" | "pending" | "success" | "failed";
  fetchUserStatus: "idle" | "pending" | "success" | "failed";
  deleteUserStatus: "idle" | "pending" | "success" | "failed";
};

const initialUsersState: UsersState = {
  entities: {},
  ids: [],
  fetchUsersStatus: "idle",
  fetchUserStatus: "idle",
  deleteUserStatus: "idle",
};

export const usersSlice = createSlice({
  name: "users",
  initialState: initialUsersState,
  selectors: {
    selectUsersEntities: (state) => state.entities,
    selectUsersIds: (state) => state.ids,
    selectIsFetchUsersPending: (state) => state.fetchUsersStatus === "pending",
    selectIsFetchUsersIdle: (state) => state.fetchUsersStatus === "idle",
    selectIsFetchUserPending: (state) => state.fetchUserStatus === "pending",
    selectIsFetchUserIdle: (state) => state.fetchUserStatus === "idle",
    selectUserById: (state, userId: string) => state.entities[userId],
    selectIsDeletingUserPending: (state) =>
      state.deleteUserStatus === "pending",
    selectIsDeletingUserIdle: (state) => state.deleteUserStatus === "idle",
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
    fetchUserPending: (state) => {
      state.fetchUserStatus = "pending";
    },
    fetchUserFailed: (state) => {
      state.fetchUserStatus = "failed";
    },
    fetchUserSuccess: (state, action: PayloadAction<{ users: User[] }>) => {
      const { users } = action.payload;

      state.entities = users.reduce(
        (acc, curr) => ({ ...acc, [curr.id]: curr }),
        {}
      );
      state.ids = users.map((user) => user.id);

      state.fetchUserStatus = "success";
    },
    deleteUserPending: (state) => {
      state.deleteUserStatus = "pending";
    },
    deleteUserFailed: (state) => {
      state.deleteUserStatus = "failed";
    },
    deleteUserSuccess: (state, action: PayloadAction<{ userId: string }>) => {
      const { userId } = action.payload;

      delete state.entities[userId];
      state.ids = state.ids.filter((id) => id !== userId);

      state.deleteUserStatus = "success";
    },
  },
});
