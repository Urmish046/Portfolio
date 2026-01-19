import { useEffect, useState, useRef } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
//import Toggle from './Toggle'
//import UseEffectHook from "./UseEffectHook";
import UseRefHook from "./UseRefHook";
import UseRefStopWatch from "./UseRefStopWatch";

function App() {

  const [count, setCount] = useState(0);
  const btnRef = useRef();

  useEffect(() => {
    // a.current = a.current+1;
    // console.log("a: ", a.current, "count: ", count);

    console.log('Fist Rendering');
    btnRef.current.style.backgroundColor = "red";
    

  },[]);


  return <>

  <UseRefHook></UseRefHook>
  <UseRefStopWatch/>
  
  <button ref={btnRef} onClick={() => setCount(count + 1)}>Inc the count</button>
  <button onClick={() => {btnRef.current.style.backgroundColor = "blue"; setCount(count - 1)}}>Dec the count</button>
  
  </>;
}

export default App;
