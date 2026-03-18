import { useState } from "react";
import { Count } from ".";
import { useMemo } from "react";

export const UseMemoCom = () => {
  const [count, setCount] = useState(0);

  const bioData = useMemo(() => {
    return { name: "Ritik", age: 25 };
  }, []);
  return (
    <>
      <div>
        <h1>{count}</h1>
        <button onClick={increment}>Increment</button>
        <button onClick={Decrement}>Decrement</button>
      </div>
      <Count bioData={bioData} />
    </>
  );
};
