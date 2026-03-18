export const EventProps = () => {
  const handlOnClick = () => {
    console.log("hey i am handleOn Click");
  };

  const handleMoveHower = () => {
    console.log("I am mouse Hower");
  };
  return (
    <>
      <WelcomeUser onClick={handlOnClick} moveHower={handleMoveHower} />
    </>
  );
};

const WelcomeUser = (props) => {
  const getting = () => {
    console.log("i am getting");
    props.onClick();
  };
  return (
    <>
      <button onClick={props.onClick}>ClickMe</button>
      <button onClick={props.moveHower}>Click me</button>
      <button onClick={getting}>getting</button>
    </>
  );
};
