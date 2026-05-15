import React from "react";

import {
  useSelector,
  useDispatch
} from "react-redux";

import {
  increment,
  decrement
} from "../features/counterSlice";

function Counter() {

  // Read data
  const count = useSelector(
    (state) => state.counter.value
  );

  // Send actions
  const dispatch = useDispatch();

  return (

    <div>

      <h1>Count: {count}</h1>

      <button
        onClick={() =>
          dispatch(increment())
        }
      >
        Increment
      </button>

      <button
        onClick={() =>
          dispatch(decrement())
        }
      >
        Decrement
      </button>

    </div>

  );
}

export default Counter;