import { createSelector } from "@reduxjs/toolkit";
import { fetchUsers } from "../../model/fetch-users";
import type { ExtraArgument } from "../extra-arguments";
import { createSlice } from "../../shared/redux";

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
  reducers: (creator) => ({
    fetchUser: creator.asyncThunk<
      User,
      { userId: string },
      { extra: ExtraArgument }
    >(
      (params, thunkApi) => {
        return thunkApi.extra.api.getUser(params.userId);
      },
      {
        pending: (state) => {
          state.fetchUserStatus = "pending";
        },
        fulfilled: (state, action) => {
          const user = action.payload;

          state.entities = [user].reduce(
            (acc, curr) => ({ ...acc, [curr.id]: curr }),
            {}
          );
          state.ids = [user].map((user) => user.id);

          state.fetchUserStatus = "success";
        },
        rejected: (state) => {
          state.fetchUserStatus = "failed";
        },
      }
    ),
    deleteUser: creator.asyncThunk<
      string,
      { userId: string },
      { extra: ExtraArgument }
    >(
      async ({ userId }, thunkApi) => {
        await thunkApi.extra.api.deleteUser(userId);
        thunkApi.extra.router.navigate("/users");

        return userId;
      },
      {
        pending: (state) => {
          state.deleteUserStatus = "pending";
        },
        fulfilled: (state, action) => {
          const userId = action.payload;

          delete state.entities[userId];
          state.ids = state.ids.filter((id) => id !== userId);

          state.deleteUserStatus = "success";
        },
        rejected: (state) => {
          state.deleteUserStatus = "failed";
        },
      }
    ),
  }),
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state) => {
      state.fetchUsersStatus = "pending";
    });
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.fetchUsersStatus = "success";
      const users = action.payload;

      state.entities = users.reduce(
        (acc, curr) => ({ ...acc, [curr.id]: curr }),
        {}
      );
      state.ids = users.map((user) => user.id);
    });
    builder.addCase(fetchUsers.rejected, (state) => {
      state.fetchUsersStatus = "failed";
    });
  },
});
