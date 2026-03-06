import { useState, useCallback } from "react";

// ============================================================
// 🌿 FEATURE BRANCH: feature/display
// Componente de pantalla de la calculadora
// ============================================================
const Display = ({ value, expression, branch }) => (
  <div style={{
    background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)",
    borderRadius: "16px",
    padding: "20px 24px",
    marginBottom: "20px",
    border: "1px solid rgba(99,179,237,0.2)",
    boxShadow: "inset 0 2px 20px rgba(0,0,0,0.5)",
    position: "relative",
    overflow: "hidden",
  }}>
    {/* Branch indicator */}
    <div style={{
      position: "absolute",
      top: "8px",
      left: "12px",
      fontSize: "10px",
      fontFamily: "'Courier New', monospace",
      color: branchColors[branch] || "#aaa",
      opacity: 0.8,
      letterSpacing: "0.05em",
    }}>
      ⎇ {branch}
    </div>

    {/* Expression */}
    <div style={{
      textAlign: "right",
      fontSize: "13px",
      fontFamily: "'Courier New', monospace",
      color: "rgba(99,179,237,0.6)",
      minHeight: "18px",
      marginBottom: "6px",
      marginTop: "14px",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    }}>
      {expression || "\u00A0"}
    </div>

    {/* Main value */}
    <div style={{
      textAlign: "right",
      fontSize: value.length > 10 ? "24px" : "40px",
      fontFamily: "'Courier New', monospace",
      fontWeight: "700",
      color: "#e2e8f0",
      letterSpacing: "-1px",
      lineHeight: 1,
      transition: "font-size 0.2s",
    }}>
      {value}
    </div>
  </div>
);

// ============================================================
// 🌿 FEATURE BRANCH: feature/buttons
// Componente de botón individual
// ============================================================
const CalcButton = ({ label, onClick, variant = "default", wide = false }) => {
  const [pressed, setPressed] = useState(false);

  const variantStyles = {
    default: {
      background: "linear-gradient(145deg, #1e2035, #16182a)",
      color: "#cbd5e0",
      border: "1px solid rgba(255,255,255,0.08)",
      hoverBg: "linear-gradient(145deg, #252840, #1a1d30)",
    },
    operator: {
      background: "linear-gradient(145deg, #2d3a5e, #1e2847)",
      color: "#63b3ed",
      border: "1px solid rgba(99,179,237,0.25)",
      hoverBg: "linear-gradient(145deg, #374880, #263560)",
    },
    equals: {
      background: "linear-gradient(145deg, #2ecc71, #27ae60)",
      color: "#fff",
      border: "1px solid rgba(46,204,113,0.3)",
      hoverBg: "linear-gradient(145deg, #3dd882, #2ecc71)",
    },
    clear: {
      background: "linear-gradient(145deg, #e74c3c, #c0392b)",
      color: "#fff",
      border: "1px solid rgba(231,76,60,0.3)",
      hoverBg: "linear-gradient(145deg, #f05a4a, #e74c3c)",
    },
    hotfix: {
      background: "linear-gradient(145deg, #e67e22, #d35400)",
      color: "#fff",
      border: "1px solid rgba(230,126,34,0.3)",
      hoverBg: "linear-gradient(145deg, #f39c12, #e67e22)",
    },
  };

  const style = variantStyles[variant] || variantStyles.default;

  return (
    <button
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onClick={onClick}
      style={{
        gridColumn: wide ? "span 2" : "span 1",
        background: pressed ? style.hoverBg : style.background,
        color: style.color,
        border: style.border,
        borderRadius: "12px",
        padding: "18px 8px",
        fontSize: label.length > 2 ? "13px" : "18px",
        fontFamily: "'Courier New', monospace",
        fontWeight: "600",
        cursor: "pointer",
        transition: "all 0.1s ease",
        transform: pressed ? "scale(0.95)" : "scale(1)",
        boxShadow: pressed
          ? "0 1px 4px rgba(0,0,0,0.4)"
          : "0 4px 12px rgba(0,0,0,0.3)",
        letterSpacing: "0.02em",
      }}
    >
      {label}
    </button>
  );
};

// ============================================================
// 🌿 DEVELOP BRANCH: Historia de commits
// ============================================================
const GitLog = ({ history }) => (
  <div style={{
    marginTop: "20px",
    background: "rgba(0,0,0,0.3)",
    borderRadius: "12px",
    padding: "14px",
    border: "1px solid rgba(255,255,255,0.06)",
    maxHeight: "140px",
    overflowY: "auto",
  }}>
    <div style={{
      fontSize: "10px",
      fontFamily: "'Courier New', monospace",
      color: "#718096",
      marginBottom: "8px",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
    }}>
      ⎇ git log — historial
    </div>
    {history.length === 0 ? (
      <div style={{ fontSize: "11px", color: "#4a5568", fontFamily: "'Courier New', monospace" }}>
        Sin operaciones aún...
      </div>
    ) : (
      [...history].reverse().map((entry, i) => (
        <div key={i} style={{
          fontSize: "11px",
          fontFamily: "'Courier New', monospace",
          color: i === 0 ? "#68d391" : "#4a5568",
          padding: "2px 0",
          borderLeft: `2px solid ${i === 0 ? "#68d391" : "transparent"}`,
          paddingLeft: "8px",
          transition: "all 0.3s",
        }}>
          <span style={{ color: "#805ad5" }}>{entry.hash}</span>{" "}
          {entry.operation}
        </div>
      ))
    )}
  </div>
);

// ============================================================
// Branch color map
// ============================================================
const branchColors = {
  main: "#63b3ed",
  hotfix: "#ed8936",
  release: "#4fd1c7",
  develop: "#b794f4",
  "feature/display": "#68d391",
  "feature/buttons": "#68d391",
};

// ============================================================
// 🔧 HOTFIX BRANCH: Manejo de errores de división por cero
// ============================================================
function safeDivide(a, b) {
  if (b === 0) return "Error: ÷0";
  return a / b;
}

// ============================================================
// 🚀 MAIN BRANCH: Calculadora principal (merge de todas las ramas)
// ============================================================
export default function GitflowCalculator() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [operator, setOperator] = useState(null);
  const [prevValue, setPrevValue] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [history, setHistory] = useState([]);
  const [activeBranch, setActiveBranch] = useState("main");

  // Generate a fake short commit hash
  const makeHash = () => Math.random().toString(16).slice(2, 9);

  const addToHistory = useCallback((op) => {
    setHistory(prev => [...prev.slice(-19), { hash: makeHash(), operation: op }]);
  }, []);

  // 🌿 feature/input-handling
  const handleDigit = useCallback((digit) => {
    setActiveBranch("feature/buttons");
    if (waitingForOperand) {
      setDisplay(String(digit));
      setWaitingForOperand(false);
    } else {
      setDisplay(prev => prev === "0" ? String(digit) : prev.length < 12 ? prev + digit : prev);
    }
  }, [waitingForOperand]);

  const handleDecimal = useCallback(() => {
    setActiveBranch("feature/buttons");
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes(".")) {
      setDisplay(prev => prev + ".");
    }
  }, [display, waitingForOperand]);

  // 🌿 feature/operators — merge to develop
  const handleOperator = useCallback((op) => {
    setActiveBranch("develop");
    const current = parseFloat(display);

    if (prevValue !== null && !waitingForOperand) {
      const result = calculate(prevValue, current, operator);
      const isError = typeof result === "string";
      const resultStr = isError ? result : formatResult(result);
      addToHistory(`${prevValue} ${operator} ${current} = ${resultStr}`);
      setDisplay(resultStr);
      setPrevValue(isError ? null : result);
      setExpression(`${resultStr} ${op}`);
    } else {
      setPrevValue(current);
      setExpression(`${current} ${op}`);
    }

    setOperator(op);
    setWaitingForOperand(true);
  }, [display, prevValue, operator, waitingForOperand, addToHistory]);

  // 🔧 hotfix/division-fix — merged to main & develop
  const calculate = (a, b, op) => {
    switch (op) {
      case "+": return a + b;
      case "−": return a - b;
      case "×": return a * b;
      case "÷": return safeDivide(a, b);
      default: return b;
    }
  };

  const formatResult = (num) => {
    if (typeof num !== "number") return num;
    const str = String(parseFloat(num.toFixed(10)));
    return str.length > 12 ? num.toExponential(4) : str;
  };

  // 🚀 release/v1.0 — equals logic
  const handleEquals = useCallback(() => {
    setActiveBranch("release");
    if (operator === null || prevValue === null) return;
    const current = parseFloat(display);
    const result = calculate(prevValue, current, operator);
    const isError = typeof result === "string";
    const resultStr = isError ? result : formatResult(result);

    addToHistory(`${prevValue} ${operator} ${current} = ${resultStr}`);
    setExpression(`${prevValue} ${operator} ${current} =`);
    setDisplay(resultStr);
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(true);
    setActiveBranch("main");
  }, [display, operator, prevValue, addToHistory]);

  // 🔧 hotfix/clear — reset state
  const handleClear = useCallback(() => {
    setActiveBranch("hotfix");
    setDisplay("0");
    setExpression("");
    setOperator(null);
    setPrevValue(null);
    setWaitingForOperand(false);
    setTimeout(() => setActiveBranch("main"), 500);
  }, []);

  const handleSign = useCallback(() => {
    setDisplay(prev => prev.startsWith("-") ? prev.slice(1) : prev === "0" ? "0" : "-" + prev);
  }, []);

  const handlePercent = useCallback(() => {
    setDisplay(prev => formatResult(parseFloat(prev) / 100));
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a14 0%, #0d0d20 50%, #0a0a14 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Courier New', monospace",
      padding: "20px",
    }}>
      <div style={{ width: "100%", maxWidth: "360px" }}>

        {/* Header: Git branch legend */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "6px",
          marginBottom: "20px",
          justifyContent: "center",
        }}>
          {Object.entries(branchColors).slice(0, 5).map(([branch, color]) => (
            <div key={branch} style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              background: activeBranch === branch || (branch === "main" && activeBranch === "main")
                ? `rgba(${hexToRgb(color)}, 0.15)` : "rgba(255,255,255,0.03)",
              border: `1px solid ${activeBranch === branch ? color : "rgba(255,255,255,0.06)"}`,
              borderRadius: "20px",
              padding: "3px 10px",
              transition: "all 0.3s",
            }}>
              <div style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: color,
                boxShadow: activeBranch === branch ? `0 0 8px ${color}` : "none",
              }} />
              <span style={{
                fontSize: "10px",
                color: activeBranch === branch ? color : "#4a5568",
                transition: "color 0.3s",
              }}>
                {branch}
              </span>
            </div>
          ))}
        </div>

        {/* Calculator body */}
        <div style={{
          background: "linear-gradient(145deg, #12121e, #0e0e1a)",
          borderRadius: "24px",
          padding: "24px",
          boxShadow: "0 25px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)",
        }}>
          {/* Title */}
          <div style={{
            textAlign: "center",
            marginBottom: "16px",
            fontSize: "11px",
            color: "#4a5568",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}>
            🔀 Gitflow Calculator
          </div>

          {/* Display — feature/display branch */}
          <Display value={display} expression={expression} branch={activeBranch} />

          {/* Button Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "10px",
          }}>
            {/* Row 1 */}
            <CalcButton label="AC" onClick={handleClear} variant="clear" />
            <CalcButton label="+/−" onClick={handleSign} variant="hotfix" />
            <CalcButton label="%" onClick={handlePercent} variant="hotfix" />
            <CalcButton label="÷" onClick={() => handleOperator("÷")} variant="operator" />

            {/* Row 2 */}
            <CalcButton label="7" onClick={() => handleDigit("7")} />
            <CalcButton label="8" onClick={() => handleDigit("8")} />
            <CalcButton label="9" onClick={() => handleDigit("9")} />
            <CalcButton label="×" onClick={() => handleOperator("×")} variant="operator" />

            {/* Row 3 */}
            <CalcButton label="4" onClick={() => handleDigit("4")} />
            <CalcButton label="5" onClick={() => handleDigit("5")} />
            <CalcButton label="6" onClick={() => handleDigit("6")} />
            <CalcButton label="−" onClick={() => handleOperator("−")} variant="operator" />

            {/* Row 4 */}
            <CalcButton label="1" onClick={() => handleDigit("1")} />
            <CalcButton label="2" onClick={() => handleDigit("2")} />
            <CalcButton label="3" onClick={() => handleDigit("3")} />
            <CalcButton label="+" onClick={() => handleOperator("+")} variant="operator" />

            {/* Row 5 */}
            <CalcButton label="0" onClick={() => handleDigit("0")} wide />
            <CalcButton label="." onClick={handleDecimal} />
            <CalcButton label="=" onClick={handleEquals} variant="equals" />
          </div>

          {/* Git Log — develop branch */}
          <GitLog history={history} />
        </div>

        {/* Footer */}
        <div style={{
          textAlign: "center",
          marginTop: "14px",
          fontSize: "10px",
          color: "#2d3748",
          letterSpacing: "0.05em",
        }}>
          main ← develop ← feature/* | hotfix → main
        </div>
      </div>
    </div>
  );
}

// Helper: hex to rgb for transparency
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}
