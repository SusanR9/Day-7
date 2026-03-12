import logo from './logo.svg';
import './App.css';



/*function ClickExample() {
  return (
    <button onClick={() => console.log("Button Clicked")}>
      Click Me
    </button>
  );
}

export default ClickExample;*/



/*function InlineExample() {
  return (
    <button onClick={() => alert("Button Clicked")}>
      Click Me
    </button>
  );
}

export default InlineExample;*/



/*function Greeting() {

  function sayHello(name) {
    alert("Hello, " + name);
  }

  return (
    <button onClick={() => sayHello("John")}>
      Say Hello
    </button>
  );
}

export default Greeting;*/

/*import React, { useState } from "react";

function InputExample() {

  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        onChange={(e) => setText(e.target.value)}
      />

      <h3>{text}</h3>
    </div>
  );
}

export default InputExample;*/


/*import React, { useState } from "react";

function FormExample() {

  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(name);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>

      <p>Submitted Name: {submitted}</p>
    </div>
  );
}

export default FormExample;*/


/*function handleSubmit(event) {
  event.preventDefault();
  console.log("Form Submitted");
}*/

/*import React, { useState } from "react";

function ToggleText() {

  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        Toggle
      </button>

      {show && <p>Hello World</p>}
    </div>
  );
}

export default ToggleText;*/
/*import React from "react";

function MouseExample() {
  return (
    <button onMouseOver={() => console.log("Mouse Over")}>
      Hover Over Me
    </button>
  );
}

export default MouseExample;*/

/*import React from "react";

function KeyboardExample() {

  function handleKey() {
    console.log("Key Pressed");
  }

  return (
    <input
      type="text"
      onKeyDown={handleKey}
    />
  );
}

export default KeyboardExample;*/

import React, { useState } from "react";

function DisableButton() {

  const [disabled, setDisabled] = useState(false);

  return (
    <button
      disabled={disabled}
      onClick={() => setDisabled(true)}
    >
      Click Once
    </button>
  );
}

export default DisableButton;