import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { usersSlice, type User } from "./app/store/users";
import { useAppSelector } from "./shared/redux";

export function UsersList() {
  const navigate = useNavigate();
  const isPending = useAppSelector(
    usersSlice.selectors.selectIsFetchUsersPending
  );

  const [sortType, setSortType] = useState<"asc" | "desc">("asc");

  const sortedUsers = useAppSelector((state) =>
    usersSlice.selectors.selectUsersList(state, sortType)
  );

  const handleUserClick = (user: User) => {
    navigate(user.id, { relative: "path" });
  };

  if (isPending) {
    return <h1>Loading...</h1>;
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
