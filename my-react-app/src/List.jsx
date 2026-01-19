
import React from 'react'

// export default function List() {

//     const names = ["Bruce", "Clark", "Diana"];

//     const nameList = names.map(name => <li><h2>{name}</h2></li>)

//     return (
//         <ul>{nameList}</ul>
//     )



// }

// Example number 2, in which we will use an array of objects

import React from 'react'

export default function List() {

    const fruitNames = [{id:1,name: "apple", calroies: 100},
                        {id:2,name: "orange", calroies: 200},
                        {id:3,name: "banana", calroies: 300}];

    // fruitNames.sort((a, b) => a.name.localeCompare(b.name));  // Sorts the array  Alphabetically
    // fruitNames.sort((a, b) => b.name.localeCompare(a.name));  // Sorts the array in reverse
    // fruitNames.sort((a, b) => a.calroies - b.calroies);  // Sorts the array based on calroies
    // fruitNames.sort((a, b) => b.calroies - a.calroies);  // Sorts the array in reverse  
    
    const lowCalFruit = fruitList.filter(fruit => fruit.calroies < 200);

    const fruitList = lowCalFruit.map(lowCalFruit => <li key={lowCalFruit.id}>
                                                     {lowCalFruit.name}: &nbsp;
                                                     <b>{lowCalFruit.calroies}</b></li>);


    //const fruitList = fruitNames.map(fruit => <li key={fruit.name}><h2>{fruit.name}</h2></li>)

  return (
      <ul>{fruitList}</ul>
  )
}
