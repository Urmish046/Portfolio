
function ButtonsBroCode(){
   // return (<button className="button">Click Me</button>)


   const handleOnClick = () => {
       console.log("Button Clicked");
   }

   const handleOnClick2 = (name) => {
    console.log("Button Clicked 2");
   }

   return(<button onClick={() => handleOnClick2("bro")}>Helllloooooo</button>)
}

export default ButtonsBroCode