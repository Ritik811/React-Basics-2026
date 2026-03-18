import { useRef } from "react";

export const LearnUseRef = () => {
  const username = useRef(null);
  const password = useRef(null);

  const handleOnSubmit = (evt) => {
    evt.preventDefault();
    console.log(username.current.value);
    console.log(password.current.value);
  };
  return (
    <>
      <form onSubmit={handleOnSubmit}>
        <input type="text" name="username" ref={username} />
        <br /> <br /> <br />
        <input type="text" name="password" ref={password} />
        <br />
        <button>Submit</button>
      </form>
    </>
  );
};
