import { useState } from "react";

import {
  selectSelectedUserId,
  selectUsersEntities,
  selectUsersList,
  usersActions,
  type User,
} from "../store/users.ts";
import { useAppDispatch, useAppSelector } from "../store/index.ts";

export function UsersList() {
  const dispatch = useAppDispatch();
  const [sortType, setSortType] = useState<"asc" | "desc">("asc");

  const selectedUserId = useAppSelector(selectSelectedUserId);
  const usersEntities = useAppSelector(selectUsersEntities);
  const sortedUsers = useAppSelector((state) =>
    selectUsersList(state, sortType)
  );

  const handleUserClick = (user: User) => {
    /** В «чистом» Redux объект action сам по себе state не меняет — нужен `dispatch`. */
    dispatch(usersActions.select({ id: user.id }));
  };

  const handleBackButtonClick = () => {
    dispatch(usersActions.removeSelected());
  };

  if (selectedUserId) {
    const user = usersEntities[selectedUserId];
    return (
      <section className="panel user-detail" aria-labelledby="user-detail-heading">
        <button
          type="button"
          className="btn"
          onClick={handleBackButtonClick}
        >
          ← К списку
        </button>
        <div className="user-detail__body">
          <h1 id="user-detail-heading">{user.name}</h1>
          <div>
            <div className="user-detail__label">ID</div>
            <p className="user-detail__mono">{user.id}</p>
          </div>
          <div>
            <div className="user-detail__label">Описание</div>
            <p>{user.description}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="panel users-panel" aria-labelledby="users-heading">
      <h2 className="panel__title" id="users-heading">
        Пользователи
      </h2>
      <div className="users-toolbar btn-row">
        <button
          type="button"
          className={`btn ${sortType === "asc" ? "btn--primary" : ""}`}
          onClick={() => setSortType("asc")}
        >
          По имени A→Z
        </button>
        <button
          type="button"
          className={`btn ${sortType === "desc" ? "btn--primary" : ""}`}
          onClick={() => setSortType("desc")}
        >
          По имени Z→A
        </button>
      </div>

      <div className="users-list-scroll">
        <ul>
          {sortedUsers.map((user) => (
            <li key={user.id}>
              <article className="user-row">
                <div className="user-row__meta">
                  <span className="user-row__id">{user.id}</span>
                  <span className="user-row__name">{user.name}</span>
                  <span className="user-row__desc">{user.description}</span>
                </div>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => handleUserClick(user)}
                >
                  Выбрать
                </button>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
