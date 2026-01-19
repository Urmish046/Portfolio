import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // useEffect: jab count change ho, tab document title change karo
  useEffect(() => {
    document.title = `You clicked ${count} times`;
    
  }, [count]);

  return (
    <div>
      <h2>You clicked {count} times</h2>
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}

export default Counter;
