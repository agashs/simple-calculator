import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    setDisplay((previous) => previous + value);
  };

  const clearDisplay = () => setDisplay("");
  const deleteLast = () => setDisplay((previous) => previous.slice(0, -1));

  const calculate = () => {
    try {
      if (!display || !/^[0-9+\-*/.() ]+$/.test(display)) {
        setDisplay("Error");
        return;
      }

      // Evaluate only a calculator expression containing approved characters.
      // eslint-disable-next-line no-new-func
      const result = Function('"use strict"; return (' + display + ')')();

      if (!Number.isFinite(result)) {
        setDisplay("Error");
      } else {
        setDisplay(String(Number(result.toFixed(10))));
      }
    } catch {
      setDisplay("Error");
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+"
  ];

  return (
    <main className="page">
      <section className="calculator">
        <h1>Simple Calculator</h1>
        <p className="subtitle">Perform basic arithmetic operations</p>

        <input
          className="display"
          type="text"
          value={display}
          placeholder="0"
          aria-label="Calculator display"
          readOnly
        />

        <div className="buttons">
          {buttons.map((item) => (
            <button
              key={item}
              type="button"
              className={["+", "-", "*", "/", "="].includes(item)
                ? "operator" : "number"}
              onClick={() => item === "=" ? calculate() : handleClick(item)}
            >
              {item}
            </button>
          ))}
          <button type="button" className="clear" onClick={clearDisplay}>
            C
          </button>
          <button type="button" className="delete" onClick={deleteLast}>
            DEL
          </button>
        </div>
        <p className="footer">React.js Calculator</p>
      </section>
    </main>
  );
}

export default Calculator;
