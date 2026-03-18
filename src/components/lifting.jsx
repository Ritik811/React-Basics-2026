import { useState } from "react";

export const LifitingUp = () => {
  const [inputVal, setInputVal] = useState("");
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "100vh",
          justifyContent: "center",
        }}
      >
        <InputValue inputVal={inputVal} setInputVal={setInputVal} />
        <DisplayValue inputVal={inputVal} />
      </div>
    </>
  );
};

const InputValue = ({ inputVal, setInputVal }) => {
  // const handleInput = (evt) => {
  //   setInputVal(evt.target.value);
  // };
  console.log(inputVal);
  return (
    <>
      <center>
        <input
          type="text"
          placeholder="Enter your Name"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
        />
      </center>
    </>
  );
};

const DisplayValue = ({ inputVal }) => {
  return (
    <>
      <center>
        <h1>You Enter This Name: {inputVal}</h1>
      </center>
    </>
  );
};
