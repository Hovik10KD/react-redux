import { Counter } from "./components/counter";
import { UsersList } from "./components/users-list";

function App() {
  return (
    <div className="app-shell">
      <Counter counterId="counter1" />
      <UsersList />
    </div>
  );
}

export default App;
