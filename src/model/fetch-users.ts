import { usersSlice } from "../app/store/users";
import { createAppAsyncThunk } from "../shared/redux";

export const fetchUsers = createAppAsyncThunk(
  "users/fetchUsers",
  async (_: { refetch?: boolean }, thunkAPI) => {
    return thunkAPI.extra.api.getUsers();
  },
  {
    condition(params, { getState }) {
      const isIdle = usersSlice.selectors.selectIsFetchUserIdle(getState());

      if (!params?.refetch && !isIdle) {
        return false;
      }

      return true;
    },
  }
);
