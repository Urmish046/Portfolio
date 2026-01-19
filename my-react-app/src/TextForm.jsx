import React, {useState} from 'react'


export default function TextForm(props) {
    const handleUpClick = () =>{
        console.log("Upper case was clicked"+Text);
        let newText = Text.toUpperCase();
         setText(newText);
    }


    const handleOnChange = (event) => {
        console.log("On change");
        setText(event.target.value);
    }


    const [Text, setText] = useState("Enter text here");
  return (
    <>
    <div className="container">
        <h1>{props.heading}</h1>
      <div className='mb-3'>
        <textarea className="form-control" value={Text} onChange={handleOnChange} id="myBox" rows="3"></textarea>
      </div>        
      <button className="btn btn-primary" onClick={handleUpClick}>Submit</button>
    </div>

    <div className="container my-3">
        <h1>Your text summary</h1>
        <p>{Text.split(" ").length} words and {Text.length} characters</p>
        <p>{0.008 * Text.split(" ").length} Minutes read</p>
        <h2>Preview</h2>
        <p>{Text}</p>
    </div>

    </>
  )
}
