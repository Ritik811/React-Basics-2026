import { memo } from "react";
import { useRef } from "react";

export const Count = memo(({bioData}) => {
  const count = useRef(0);
  return (
    <>
      <div>
        <p>
          This value check this components how many time are rerender{" "}
          <span>{count.current++}</span>
        </p>
      </div>
    </>
  );
});
