import type { AppThunk } from "../shared/redux";
import { usersSlice } from "../app/store/users";

export const fetchUsers =
  (refetch?: boolean): AppThunk =>
  (dispatch, getState, { api }) => {
    const isIdle = usersSlice.selectors.selectIsFetchUsersIdle(getState());

    if (!isIdle && !refetch) {
      return;
    }

    dispatch(usersSlice.actions.fetchUsersPending());

    api
      .getUsers()
      .then((res) => {
        dispatch(usersSlice.actions.fetchUsersSuccess({ users: res }));
      })
      .catch(() => {
        dispatch(usersSlice.actions.fetchUsersFailed());
      });
  };
