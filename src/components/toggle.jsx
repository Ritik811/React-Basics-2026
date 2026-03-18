import { useState } from "react";
import styles from "./toggle.module.css";

export const Toggle = () => {
  const [toggle, setToggle] = useState(false);
  const checkToggle = toggle ? "ON" : "OFF";
  const bgColor = { backgroundColor: `${toggle ? "red" : "green"}` };
  const handleOnClick = () => {
    setToggle(!toggle);
  };
  return (
    <>
      <div className={styles.outer} style={bgColor}>
        <div className={`${styles.inner} ${toggle ? styles.on : styles.off}`}>
          <button onClick={handleOnClick}>{checkToggle}</button>
        </div>
      </div>
    </>
  );
};
