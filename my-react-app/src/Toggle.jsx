
import React from 'react'
import { useState } from 'react'

export default function Toggle() {

     const [display, setDisplay] = useState(false);

  return (
    <div>

        <h1>Toggle State Button</h1>

       

        <button onClick={() => setDisplay(!display)}>Button</button>  
        <br></br>
        {display? "Urmish": "Haris"}  
            
      
    </div>
  )
}
