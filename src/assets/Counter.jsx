import { useEffect } from "react";

const Counter = ({ val1, val2 }) => {
  //   const handle = () => {
  //     console.log("handle Counter Called");
  //   };

  //   const handleData = () => {
  //     console.log("handaleData Called");
  //   };
  //   // handleData();

  //   useEffect(() => {
  //     // handle();
  //   }, []);

  //   useEffect(() => {
  //     // handleData();
  //     handle();
  //   }, [val1,val2]);

  useEffect(() => {
    console.log("mounting phase only");
  }, []);

  useEffect(() => {
    console.log("updating phase only");
  }, [val1]);

  useEffect(() => {
    return () => console.log("unmaunting");
  },[]);

  return (
    <div>
      <h1>Counter Value1 {val1}</h1>
      <h1>Counter Value2 {val2}</h1>
    </div>
  );
};
export default Counter;
