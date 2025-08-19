import { useState } from "react";
import { StrictMode } from "react";

function App() {
  let [Counter, setCounter] = useState(0);

  // let Counter = 5;
  const addValue = () => {
     if (Counter < 20) {
    Counter = Counter + 1;
     console.log(Counter);
    setCounter(Counter);
     };
   
  };
  const removeValue = () => {
    if (Counter > 0) {
    Counter = Counter - 1;
    console.log(Counter);
    setCounter(Counter) ;
    };
  };
  return (
    <>
      <h1>Counter App </h1>
      <h2>Counter value : {Counter} </h2>
      <button onClick={addValue}>Add Value</button>
      <br />
      <br />
      <button onClick={removeValue}>Remove Value</button>
    </>
  );
};

export default App;
