import React, { useState, useEffect } from "react";

const pseudocode = [
  "fibonacci(n):",
  "   if n <= 1: return n",
  "   return fibonacci(n-1) + fibonacci(n-2)"
];

interface Step {
  n: number;
  value?: number;
  operation?: string;
}

const FibonacciVisualizer: React.FC = () => {
  const [n, setN] = useState(7);
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<number | null>(null);

  const generateSteps = () => {
    const s: Step[] = [];

    const fib = (num: number): number => {
      s.push({ n: num, operation: `Compute fibonacci(${num})` });
      if (num <= 1) return num;
      const val = fib(num - 1) + fib(num - 2);
      s.push({ n: num, value: val, operation: `Result fibonacci(${num}) = ${val}` });
      return val;
    };

    const res = fib(n);
    setSteps(s);
    setStep(0);
    setResult(res);
  };

  const runFibonacci = () => {
    generateSteps();
    setRunning(true);
  };

  const nextStep = () => {
    if (steps.length === 0) generateSteps();
    setStep(prev => Math.min(prev + 1, steps.length - 1));
  };

  useEffect(() => {
    if (!running || steps.length === 0) return;
    const interval = setInterval(() => {
      setStep(prev => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(interval);
        setRunning(false);
        return prev;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [running, steps]);

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      {/* Left: Controls & Pseudocode */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Fibonacci Visualizer</h2>
        <input
          type="number"
          value={n}
          onChange={e => setN(Number(e.target.value))}
          placeholder="Enter n"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }}
        />
        <button onClick={runFibonacci} style={{ width: "48%", padding: "10px", marginRight: "4%", background: "#f59e0b", color: "white", borderRadius: "8px" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "10px", background: "#34d399", color: "white", borderRadius: "8px" }}>Next Step</button>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {pseudocode.map((line, i) => (
          <pre key={i} style={{ background: i === step % pseudocode.length ? "#fde68a" : "transparent", padding: "2px 5px" }}>
            {i + 1}: {line}
          </pre>
        ))}

        {result !== null && <p style={{ marginTop: "20px", fontWeight: "bold" }}>Fibonacci({n}) = {result}</p>}

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Time:</b> O(2^n)</p>
          <p><b>Space:</b> O(n)</p>
        </div>
      </div>

      {/* Middle: Visualization */}
      <div style={{ flex: 2, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", background: "#dbeafe", padding: "10px" }}>
        <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
          {steps.slice(0, step + 1).map((s, idx) => (
            <div
              key={idx}
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "8px",
                background: "#3b82f6",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold"
              }}
            >
              {s.value !== undefined ? s.value : s.n}
            </div>
          ))}
        </div>
        <div style={{ marginTop: "20px", fontWeight: "bold", fontSize: "16px", color: "#78350f" }}>
          {steps[step]?.operation || ""}
        </div>
      </div>

      {/* Right: Code Implementations */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>

        {/* JavaScript */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n-1) + fibonacci(n-2);
}`}</pre>
        </div>

        {/* Python */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)`}</pre>
        </div>

        {/* C */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n-1) + fibonacci(n-2);
}`}</pre>
        </div>

        {/* Java */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n-1) + fibonacci(n-2);
}`}</pre>
        </div>
      </div>
    </div>
  );
};

export default FibonacciVisualizer;
