import { useState } from "react";
import "./App.css";

function App() {
  let [counter, setCounter] = useState(0);

  // let counter=34;
  let increasefunction = () => {
    // counter = counter + 1;
    setCounter(counter + 1);
    console.log(counter);
    //dont do this , ek ek krky  krega
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter(counter + 1);

    //do this (seedha add krea directly)
    // setCounter(prevCounter => prevCounter +1);
    // setCounter(prevCounter => prevCounter+1)
    // setCounter(prevCounter => prevCounter+1)
    // setCounter(prevCounter => prevCounter+1)


    

    if (counter>=20){
      setCounter(20)
    }
  };

  let decreasefunction = () => {
    counter = counter - 1;
    setCounter(counter);
    console.log(counter);
    if (counter<0){
      setCounter(0);
    }
  };

  let beginfunction = () => {
    counter = 0;
    setCounter(counter);
  };

  let [counter1, setCounter1] = useState(2);

  const inc = () => {
    setCounter1(counter1 + 2);
  };

  const dec = () => {
    setCounter1(counter1 - 2);
  };

 
  return (
    <>
      <h1>Counter App</h1>
      <h2>Counter value: {counter}</h2>
      <button onClick={increasefunction}>increase</button>
      <br />
      <button onClick={decreasefunction}>decrease</button>
      <button onClick={beginfunction}>Remove</button>

      <h1>{counter1}</h1>
      <button onClick={inc}>increase value : {counter1}</button>
      <button onClick={dec}>decrease value: {counter1}</button>
    </>
  );
}

export default App;
