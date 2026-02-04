import React, { useState, useEffect } from "react";

const factorialPseudocode = [
  "factorial(n):",
  "   if n <= 1: return 1",
  "   return n * factorial(n-1)"
];

interface FactorialStep {
  n: number;
  result: number;
  operation: string;
}

const FactorialVisualizer: React.FC = () => {
  const [input, setInput] = useState(5);
  const [steps, setSteps] = useState<FactorialStep[]>([]);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<number | null>(null);

  const generateSteps = () => {
    const seq: FactorialStep[] = [];

    const factorial = (n: number): number => {
      if (n <= 1) {
        seq.push({ n, result: 1, operation: `Return 1 for n=${n}` });
        return 1;
      }
      seq.push({ n, result: 0, operation: `Compute factorial(${n})` });
      const res = n * factorial(n - 1);
      seq.push({ n, result: res, operation: `n=${n} * factorial(${n - 1}) = ${res}` });
      return res;
    };

    const finalResult = factorial(input);
    setSteps(seq);
    setStep(0);
    setResult(finalResult);
  };

  const runFactorial = () => {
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
      {/* Left */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Factorial Visualizer</h2>
        <input
          type="number"
          value={input}
          onChange={e => setInput(Number(e.target.value))}
          placeholder="Enter n"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }}
        />
        <button onClick={runFactorial} style={{ width: "48%", padding: "10px", marginRight: "4%", background: "#f59e0b", color: "white", borderRadius: "8px" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "10px", background: "#34d399", color: "white", borderRadius: "8px" }}>Next Step</button>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {factorialPseudocode.map((line, i) => (
          <pre key={i} style={{ background: i === step % factorialPseudocode.length ? "#fde68a" : "transparent", padding: "2px 5px" }}>
            {i + 1}: {line}
          </pre>
        ))}

        {result !== null && <p style={{ marginTop: "20px", fontWeight: "bold" }}>Result: {result}</p>}
        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Time:</b> O(n)</p>
          <p><b>Space:</b> O(n) recursion</p>
        </div>
      </div>

      {/* Middle */}
      <div style={{ flex: 2, display: "flex", justifyContent: "center", alignItems: "center", background: "#dbeafe", flexDirection: "column", padding: "10px" }}>
        <div style={{ fontSize: "24px", fontWeight: "bold", color: "#78350f" }}>
          {steps[step]?.operation || ""}
        </div>
        <div style={{ marginTop: "20px", display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
          {steps[step] && <div style={{ padding: "10px 15px", borderRadius: "8px", background: "#3b82f6", color: "white", fontWeight: "bold" }}>
            n: {steps[step].n}, result: {steps[step].result}
          </div>}
        </div>
      </div>

      {/* Right */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n-1);
}`}</pre>
        </div>
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n-1)`}</pre>
        </div>
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n-1);
}`}</pre>
        </div>
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n-1);
}`}</pre>
        </div>
      </div>
    </div>
  );
};

export default FactorialVisualizer;
