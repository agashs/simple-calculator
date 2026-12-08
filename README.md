# Ex04 Simple Calculator - React Project
## Date:08-12-2026
## Name : Agash s
## Reg No :212224040014

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
```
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

cal.css
* {
  box-sizing: border-box;
}

.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  background: linear-gradient(135deg, #dbeafe, #eef2ff);
}

.calculator {
  width: 100%;
  max-width: 360px;
  padding: 28px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(30, 64, 175, 0.15);
  text-align: center;
}

.calculator h1 {
  margin: 0;
  color: #172554;
  font-size: 26px;
}

.subtitle {
  margin: 8px 0 22px;
  color: #64748b;
  font-size: 13px;
}

.display {
  width: 100%;
  height: 64px;
  margin-bottom: 18px;
  padding: 12px;
  border: 2px solid #dbeafe;
  border-radius: 12px;
  outline: none;
  background: #f8fafc;
  color: #172554;
  font-size: 27px;
  text-align: right;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 11px;
}

.buttons button {
  min-height: 58px;
  border: none;
  border-radius: 12px;
  font-size: 20px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s, filter 0.15s;
}

.buttons button:hover {
  filter: brightness(0.94);
  transform: translateY(-2px);
}

.buttons button:active {
  transform: scale(0.96);
}

.number {
  background: #eff6ff;
  color: #1e3a8a;
}

.operator {
  background: #2563eb;
  color: #ffffff;
}

.clear {
  grid-column: span 2;
  background: #ef4444;
  color: #ffffff;
}

.delete {
  grid-column: span 2;
  background: #64748b;
  color: #ffffff;
}

.footer {
  margin: 20px 0 0;
  color: #94a3b8;
  font-size: 12px;
}

@media (max-width: 420px) {
  .calculator {
    padding: 20px;
  }

  .buttons {
    gap: 8px;
  }

  .buttons button {
    min-height: 52px;
  }
}
App.js
import React from "react";
import Calculator from "./Calculator";

function App() {
  return <Calculator />;
}

export default App;
html, body, #root {
  min-height: 100%;
  margin: 0;
}

body {
  font-family: Arial, Helvetica, sans-serif;
}index.css

```


## OUTPUT
<img width="1917" height="1017" alt="Screenshot 2026-12-08 134733" src="https://github.com/user-attachments/assets/6027cf22-10f9-4be9-83d0-14592f1229e6" />


## RESULT
The program for developing a simple calculator in React.js is executed successfully.
