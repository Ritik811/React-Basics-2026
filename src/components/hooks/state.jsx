import { useState } from "react";

export const State = () => {
  const [count, setCount] = useState(0);
  const handleButton = () => {
    setCount(() => 
        count + 1);
  };
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          alignItems: "center",
          height: "100vh",
          justifyContent: "center",
          backgroundColor: "aquamarine",
          border: "2px solid black",
        }}
      >
        <h1 style={{ fontWeight: "900" }}>{count}</h1>
        <button
          onClick={handleButton}
          style={{
            backgroundColor: "blue",
            color: "black",
            padding: "1.2rem 3.2rem",
          }}
        >
          Increment+1
        </button>
      </div>
    </>
  );
};
