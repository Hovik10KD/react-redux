import { Counter } from "./counter";

export const Counters = () => {
  return (
    <div>
      <Counter counterId="counter1" />
      <hr />
      <Counter counterId="counter1" />
    </div>
  );
};
