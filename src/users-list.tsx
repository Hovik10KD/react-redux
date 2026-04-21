import { useEffect, useState } from "react";

import { usersSlice, type User } from "./store/users";
import { useAppSelector } from "./store";
import { api } from "./shared/api";

export function UsersList() {
  const [sortType, setSortType] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    api.getUsers().then((res) => {
      console.log(res);
    });
  }, []);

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
    usersSlice.actions.select({ id: user.id });
  };

  const handleBackButtonClick = () => {
    usersSlice.actions.removeSelected();
  };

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
