import { bindActionCreators } from "@reduxjs/toolkit";
import {
  decrementAction,
  incrementAction,
  selectCounter,
  type CounterId,
} from "./app/store/counters.ts";
import { useAppDispatch, useAppSelector } from "./shared/redux.ts";

export function Counter({ counterId }: { counterId: CounterId }) {
  const dispatch = useAppDispatch();

  const actions = bindActionCreators(
    { incrementAction, decrementAction },
    dispatch
  );

  const handleIncrement = () => {
    actions.incrementAction({ counterId });
  };

  const handleDecrement = () => {
    actions.decrementAction({ counterId });
  };

  const counterState = useAppSelector((state) =>
    selectCounter(state, counterId)
  );

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleIncrement}>Increment</button>
      <h3>{counterState?.counter}</h3>
    </div>
  );
}
