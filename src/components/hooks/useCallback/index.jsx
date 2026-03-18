import { memo } from "react";
import { useCallback } from "react";
import { useState } from "react";

const Button = memo(({ onClick, children }) => {
  console.log("Rendering Button Component: ", children);

  return <button onClick={onClick}>{children}</button>;
});

export const UseCallback = () => {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    console.log("Increment is Rendering : ");
    setCount((prev) => prev + 1);
  }, []);

  const decrement = useCallback(() => {
    console.log("Decrement is Rendering: ");
    setCount((prev) => prev - 1);
  }, []);

  return (
    <>
      <div>
        <h1>{count}</h1>
        <Button onClick={increment}>Increment</Button>
        <Button onClick={decrement}>Decrement</Button>
      </div>
    </>
  );
};
