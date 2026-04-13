import React from "react";
import ThirdChild from "./ThirdChild";

interface CountProps {
  count: number;
}
const CounterApp: React.FC<CountProps> = () => {
  return (
    <div className="counter-container">
      <h1 className="counter-title">Simple Counter</h1>
      <ThirdChild />
    </div>
  );
};

export default CounterApp;
