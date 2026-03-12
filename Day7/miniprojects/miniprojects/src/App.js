import logo from './logo.svg';
import './App.css';

/*import React, { useState } from "react";

function ClickCounter() {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={increaseCount}>Click Me</button>
    </div>
  );
}

export default ClickCounter;*/

/*import React, { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(name);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      <h3>{submittedName && `Hello, ${submittedName}`}</h3>
    </div>
  );
}

export default NameForm;*/

/*import React, { useState } from "react";

function ToggleParagraph() {
  const [show, setShow] = useState(true);

  const toggleText = () => {
    setShow(!show);
  };

  return (
    <div>
      <button onClick={toggleText}>
        {show ? "Hide" : "Show"}
      </button>

      {show && <p>This is a sample paragraph.</p>}
    </div>
  );
}

export default ToggleParagraph;*/

import React, { useState } from "react";

function DisableButton() {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
  };

  return (
    <div>
      <button onClick={handleClick} disabled={clicked}>
        Click Me
      </button>

      {clicked && <p>Button Clicked</p>}
    </div>
  );
}

export default DisableButton;