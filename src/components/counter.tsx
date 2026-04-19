import { bindActionCreators } from "redux";
import {
  decrementAction,
  incrementAction,
  selectCounter,
  type CounterId,
} from "../store/counters.ts";
import { useAppDispatch, useAppSelector } from "../store/index.ts";

export function Counter({ counterId }: { counterId: CounterId }) {
  const dispatch = useAppDispatch();

  /**
   * `bindActionCreators` оборачивает action creators так, что при вызове
   * сразу вызывается `dispatch` — удобно передать набор действий в дочерние компоненты.
   */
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
    <section className="panel counter-panel" aria-labelledby="counter-heading">
      <h2 className="panel__title" id="counter-heading">
        Счётчик
      </h2>
      <div className="counter-panel__row">
        <div className="btn-row">
          <button type="button" className="btn" onClick={handleDecrement}>
            −1
          </button>
          <button type="button" className="btn btn--primary" onClick={handleIncrement}>
            +1
          </button>
        </div>
        <output className="counter-panel__value" aria-live="polite">
          {counterState?.counter ?? 0}
        </output>
      </div>
    </section>
  );
}
