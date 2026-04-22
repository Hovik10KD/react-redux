import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "./shared/redux";
import { usersSlice } from "./app/store/users";
import { deleteUser } from "./model/delete-user";

export const UserInfo = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const dispatch = useAppDispatch();
  const isPending = useAppSelector(
    usersSlice.selectors.selectIsFetchUserPending
  );
  const isDeletePending = useAppSelector(
    usersSlice.selectors.selectIsDeletingUserPending
  );

  const user = useAppSelector((state) =>
    usersSlice.selectors.selectUserById(state, id)
  );

  const handleBackButtonClick = () => {
    navigate("..", { relative: "path" });
  };

  const handleDeleteButtonClick = () => {
    dispatch(deleteUser(id));
  };

  if (isPending || !user) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <button onClick={handleBackButtonClick}>Back</button>
      <h1>Name: {user.name}</h1>
      <h2>ID: {user.id}</h2>
      <h2>Description: {user.description}</h2>
      <button disabled={isDeletePending} onClick={handleDeleteButtonClick}>
        DELETE
      </button>
    </div>
  );
};
