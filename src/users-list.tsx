import { useEffect, useState } from "react";

import { usersSlice, type User } from "./store/users";
import { useAppDispatch, useAppSelector, useAppStore } from "./store";
import { fetchUsers } from "./model/fetch-users";

export function UsersList() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const isPending = useAppSelector(
    usersSlice.selectors.selectIsFetchUsersPending
  );

  const [sortType, setSortType] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch, store]);

  const selectedUserId = useAppSelector(
    usersSlice.selectors.selectSelectedUser
  );
  const usersEntities = useAppSelector(
    usersSlice.selectors.selectUsersEntities
  );
  const sortedUsers = useAppSelector((state) =>
    usersSlice.selectors.selectUsersList(state, sortType)
  );

  const handleUserClick = (user: User) => {
    dispatch(usersSlice.actions.select({ id: user.id }));
  };

  const handleBackButtonClick = () => {
    dispatch(usersSlice.actions.removeSelected());
  };

  if (isPending) {
    return <h1>Loading...</h1>;
  }

  if (selectedUserId) {
    return (
      <div>
        <button onClick={handleBackButtonClick}>Back</button>
        <h1>Name: {usersEntities[selectedUserId].name}</h1>
        <h2>ID: {usersEntities[selectedUserId].id}</h2>
        <h2>Description: {usersEntities[selectedUserId].description}</h2>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex" }}>
        <button onClick={() => setSortType("asc")}>Sort by "asc"</button>
        <button onClick={() => setSortType("desc")}>Sort by "desc"</button>
      </div>

      <ul>
        {sortedUsers.map((user) => (
          <li key={user.id}>
            <ul>
              <li>{user.id}</li>
              <li>{user.name}</li>
              <li>{user.description}</li>
              <li>
                <button onClick={() => handleUserClick(user)}>
                  Select User
                </button>
              </li>
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
