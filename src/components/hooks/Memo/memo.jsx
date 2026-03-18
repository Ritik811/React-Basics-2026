import { useState } from "react";
import { Count } from ".";

export const MemoCom = () => {
  const [count, setCount] = useState(0);
  return (
    <>
      <div>
        <h1>{count}</h1>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>
      <Count />
    </>
  );
};
