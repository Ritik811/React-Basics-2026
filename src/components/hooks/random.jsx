export const Reduce = () => {
  const arr = [
    { name: "Ritik", age: 24 },
    { name: "Adarsh", age: 40 },
    { name: "Vishal", age: 50 },
    { name: "random", age: 60 },
  ];
  const countUser = arr.length;
  const total =
    arr.reduce((accu, currEle) => {
      return accu + currEle.age;
    }, 0) / countUser;
  console.log(total);
  return (
    <>
      <div style={{ textAlign: "center" }}>
        {arr.map((currEle, indx) => {
          return (
            <li key={indx}>
              <h1>Name: {currEle.name}</h1>
              <h2>Age: {currEle.age}</h2>
            </li>
          );
        })}
      </div>

      <div>
        <p>Find The Average of Student </p>
        <p>Total student: {countUser}</p>
        <p>Average is : {total}</p>
      </div>
    </>
  );
};
