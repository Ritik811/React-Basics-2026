import { useBioContex } from ".";

export const Home = () => {
    const {myName,myAge} = useBioContex();
  return (
    <>
      <h1>My name is :{myName} , My Age is :{myAge} </h1>
    </>
  );
};
