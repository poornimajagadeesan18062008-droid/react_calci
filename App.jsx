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