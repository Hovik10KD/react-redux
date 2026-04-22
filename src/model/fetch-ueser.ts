import type { AppThunk } from "../shared/redux";
import { usersSlice } from "../app/store/users";

export const fetchUser =
  (id: string): AppThunk =>
  (dispatch, getState, { api }) => {
    const isPending = usersSlice.selectors.selectIsFetchUserPending(getState());

    if (isPending) {
      return;
    }

    dispatch(usersSlice.actions.fetchUserPending());

    api
      .getUser(id)
      .then((res) => {
        dispatch(usersSlice.actions.fetchUserSuccess({ users: [res] }));
      })
      .catch(() => {
        dispatch(usersSlice.actions.fetchUserFailed());
      });
  };
