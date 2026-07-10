import React, {useState} from 'react'

export default function TextForm(props) {
    const handleUpClick=()=>{
        console.log("uppercase was clicked"+text);
        let newText=text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to uppercase!","success");
    }
     const handleLoClick=()=>{
        console.log("lowercase was clicked"+text);
        let newText=text.toLowerCase();
        setText(newText)
        props.showAlert("Converted to lowercase!","success");
    }
     const handleClearClick=()=>{
        console.log("clear text was clicked"+text);
        let newText="";
        setText(newText)
        props.showAlert("Text cleared!","success");
    }
    const handleCopy=()=>{
      var text=document.getElementById("myBox");
      text.select();
      navigator.clipboard.writeText(text.value);
      props.showAlert("Copied to clipboard!","success");
    }
    const handleExtraSpaces=()=>{
      let newText=text.split(/[ ]+/);
      setText(newText.join(" "))
      props.showAlert("Extra spaces removed!","success");
    }
    const handleOnChange=(event)=>{
        setText(event.target.value)
    }
    const[text,setText]=useState("");
  return (
    <>
<div className="container" style={{color: props.mode==='dark'?'white':'#042742'}}>
    <h1>{props.heading}</h1>
    <div className="mb-3">
  <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'#042742':'white',color:  props.mode==='dark'?'white':'black'}} id="myBox" rows="8"></textarea>
  </div>
    <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to Uppercase</button>
    <button className="btn btn-primary mx-1" onClick={handleLoClick}>Convert to Lowercase</button>
    <button className="btn btn-primary mx-1" onClick={handleClearClick}>Clear text</button>
    <button className="btn btn-primary mx-1" onClick={handleCopy}>Copy text</button>
    <button className="btn btn-primary mx-1" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
    
</div>
<div className="container my-3" style={{color: props.mode==='dark'?'white':'#042742'}}>
  <h2>Your text summary</h2>
  <p>{text.split(" ").length} words and {text.length} characters</p>
  <p>{0.008 * text.split(" ").length} minutes read</p>
  <h2>Preview</h2>
  <p>{text.length>0?text:'Enter something in the text box above to preview it'}</p>
</div>
</>
  )
}
