import type { AppThunk } from "../shared/redux";
import { usersSlice } from "../app/store/users";
import { fetchUsers } from "./fetch-users";

export const deleteUser =
  (id: string): AppThunk =>
  async (dispatch, _, { api, router }) => {
    dispatch(usersSlice.actions.deleteUserPending());
    try {
      await api.deleteUser(id);
      dispatch(usersSlice.actions.deleteUserSuccess({ userId: id }));

      dispatch(fetchUsers(true));
      router.navigate("/users");
    } catch {
      dispatch(usersSlice.actions.deleteUserFailed());
    }
  };
