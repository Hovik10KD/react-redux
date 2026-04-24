import { createBrowserRouter, Link, Outlet, redirect } from "react-router-dom";
import { UsersList } from "./users-list";
import { Counters } from "./counters";
import { UserInfo } from "./user-info";
import { store } from "./app/store";
import { fetchUsers } from "./model/fetch-users";
import { usersSlice } from "./app/store/users";

const loadStore = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(store);
    }, 0);
  });

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <header>
          <Link to="users">Users</Link>
          {" || "}
          <Link to="counters">Counters</Link>
        </header>
        <Outlet />
      </div>
    ),
    children: [
      { index: true, loader: () => redirect("/users") },
      {
        path: "/users",
        element: <UsersList />,
        loader: () => {
          loadStore().then(() => {
            store.dispatch(fetchUsers({refetch: true}));
          });

          return null;
        },
      },
      { path: "/counters", element: <Counters /> },
      {
        path: "/users/:id",
        element: <UserInfo />,
        loader: ({ params }) => {
          loadStore().then(() => {
            store.dispatch(
              usersSlice.actions.fetchUser({
                userId: params.id,
              })
            );
          });

          return null;
        },
      },
    ],
  },
]);
