# Ex04 Simple Calculator - React Project
## Date:10-12-2026
## Name : Poornima J
## Reg No : 212225040303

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
app.css

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea, #764ba2);
  padding: 20px;
}

.calculator {
  width: 100%;
  max-width: 350px;
  background: #222;
  padding: 25px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.calculator h2 {
  color: white;
  text-align: center;
  margin-bottom: 20px;
  font-size: 25px;
}

.display {
  width: 100%;
  min-height: 80px;
  background: #333;
  color: white;
  border-radius: 10px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 15px;
  font-size: 32px;
  overflow: hidden;
  overflow-wrap: anywhere;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

button {
  height: 60px;
  border: none;
  border-radius: 12px;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  background: #444;
  color: white;
  transition: 0.2s;
}

button:hover {
  background: #666;
  transform: scale(1.05);
}

button:active {
  transform: scale(0.95);
}

.special {
  background: #777;
}

.operator {
  background: #ff9500;
}

.operator:hover {
  background: #e68a00;
}

.equal {
  background: #2196f3;
}

.equal:hover {
  background: #1976d2;
}

.zero {
  grid-column: span 2;
}

/* Responsive Design */

@media (max-width: 480px) {
  .calculator {
    max-width: 320px;
    padding: 18px;
  }

  button {
    height: 55px;
    font-size: 18px;
  }

  .display {
    font-size: 27px;
  }
}


app.jsx

import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [firstValue, setFirstValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waiting, setWaiting] = useState(false);

  const handleNumber = (value) => {
    if (waiting) {
      setDisplay(value);
      setWaiting(false);
    } else {
      setDisplay(display === "0" ? value : display + value);
    }
  };

  const handleDecimal = () => {
    if (waiting) {
      setDisplay("0.");
      setWaiting(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOperator = (op) => {
    const current = parseFloat(display);

    if (operator && !waiting) {
      calculate();
    } else {
      setFirstValue(current);
    }

    setOperator(op);
    setWaiting(true);
  };

  const calculate = () => {
    const secondValue = parseFloat(display);
    let result;

    if (operator === "+") {
      result = firstValue + secondValue;
    } else if (operator === "-") {
      result = firstValue - secondValue;
    } else if (operator === "*") {
      result = firstValue * secondValue;
    } else if (operator === "/") {
      result = secondValue === 0 ? "Error" : firstValue / secondValue;
    }

    if (result !== undefined) {
      setDisplay(
        result === "Error"
          ? "Error"
          : String(Number(result.toFixed(8)))
      );
      setFirstValue(result === "Error" ? null : result);
      setOperator(null);
      setWaiting(true);
    }
  };

  const clear = () => {
    setDisplay("0");
    setFirstValue(null);
    setOperator(null);
    setWaiting(false);
  };

  const deleteLast = () => {
    if (waiting) return;

    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  };

  const percentage = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const buttons = [
    { label: "AC", action: clear, type: "special" },
    { label: "DEL", action: deleteLast, type: "special" },
    { label: "%", action: percentage, type: "operator" },
    { label: "÷", action: () => handleOperator("/"), type: "operator" },

    { label: "7", action: () => handleNumber("7") },
    { label: "8", action: () => handleNumber("8") },
    { label: "9", action: () => handleNumber("9") },
    { label: "×", action: () => handleOperator("*"), type: "operator" },

    { label: "4", action: () => handleNumber("4") },
    { label: "5", action: () => handleNumber("5") },
    { label: "6", action: () => handleNumber("6") },
    { label: "-", action: () => handleOperator("-"), type: "operator" },

    { label: "1", action: () => handleNumber("1") },
    { label: "2", action: () => handleNumber("2") },
    { label: "3", action: () => handleNumber("3") },
    { label: "+", action: () => handleOperator("+"), type: "operator" },

    { label: "0", action: () => handleNumber("0"), type: "zero" },
    { label: ".", action: handleDecimal },
    { label: "=", action: calculate, type: "equal" },
  ];

  return (
    <div className="container">
      <div className="calculator">

        <h2>Calculator</h2>

        <div className="display">
          {display}
        </div>

        <div className="buttons">
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={btn.action}
              className={btn.type || ""}
            >
              {btn.label}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;

index.css


body {
  font-family: Arial, sans-serif;
  background: #667eea;
}

index.html

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>calculator</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>


```


## OUTPUT

<img width="956" height="464" alt="image" src="https://github.com/user-attachments/assets/47409970-37a1-4363-b664-47e647aa567f" />

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
