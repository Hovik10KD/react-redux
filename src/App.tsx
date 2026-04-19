import { Counter } from "./counter";
import { UsersList } from "./users-list";

function App() {
  return (
    <div>
      <Counter counterId="counter1" />
      <UsersList />
    </div>
  );
}

export default App;
