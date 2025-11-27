import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  // Handle button clicks
  const handleClick = (value) => {
    setError("");
    setInput((prev) => prev + value);
  };

  // Handle typing in input field
  const handleChange = (e) => {
    setError("");
    setInput(e.target.value);
  };

  const clear = () => {
    setInput("");
    setError("");
  };

  const calculate = () => {
    try {
      if (input.includes("/0")) {
        setError("Cannot divide by zero");
        return;
      }
      // eslint-disable-next-line no-eval
      const result = eval(input);
      setInput(result.toString());
    } catch {
      setError("Invalid Expression");
    }
  };

  return (
    <div className="calculator">
      <h2>React Calculator</h2>

      {/* Input field for typing */}
      <input
        type="text"
        value={input}
        onChange={handleChange}
        className="calc-input"
        placeholder="Type expression..."
      />

      {/* Error message */}
      {error && <div className="error">{error}</div>}

      {/* Buttons for clicking */}
      <div className="buttons">
        <button onClick={clear}>C</button>
        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("+")}>+</button>
        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("-")}>-</button>
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("*")}>*</button>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick("/")}>/</button>
        <button onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default App;