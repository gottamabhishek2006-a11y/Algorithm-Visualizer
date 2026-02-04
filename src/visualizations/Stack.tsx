import React, { useState } from "react";

const pseudocodeStack = [
  "push(value): add to top",
  "pop(): remove from top",
  "peek(): return top element"
];

interface Step {
  stack: number[];
  operation: string;
}

const StackVisualizer: React.FC = () => {
  const [input, setInput] = useState("");
  const [stack, setStack] = useState<number[]>([]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);

  const push = () => {
    const num = parseInt(input);
    if (!isNaN(num)) {
      const newStack = [...stack, num];
      setStack(newStack);
      setSteps([...steps, { stack: newStack, operation: `Push ${num}` }]);
      setStep(steps.length);
      setInput("");
    }
  };

  const pop = () => {
    if (stack.length === 0) return;
    const newStack = [...stack];
    const removed = newStack.pop()!;
    setStack(newStack);
    setSteps([...steps, { stack: newStack, operation: `Pop ${removed}` }]);
    setStep(steps.length);
  };

  const nextStep = () => {
    setStep(prev => Math.min(prev + 1, steps.length - 1));
    setStack(steps[Math.min(step + 1, steps.length - 1)]?.stack || stack);
  };

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>

      {/* Left: Controls & Pseudocode */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Stack Visualizer</h2>

        <input
          type="number"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter value"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }}
        />

        <button onClick={push} style={{ width: "48%", padding: "10px", marginRight: "4%", background: "#f59e0b", color: "white", borderRadius: "8px" }}>Push</button>
        <button onClick={pop} style={{ width: "48%", padding: "10px", background: "#ef4444", color: "white", borderRadius: "8px" }}>Pop</button>
        <button onClick={nextStep} style={{ width: "100%", padding: "10px", marginTop: "10px", background: "#34d399", color: "white", borderRadius: "8px" }}>Next Step</button>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {pseudocodeStack.map((line, i) => (
          <pre key={i} style={{ background: steps[step]?.operation.toLowerCase().includes(line.split(":")[0]) ? "#fde68a" : "transparent", padding: "2px 5px" }}>
            {i + 1}: {line}
          </pre>
        ))}

        <p style={{ marginTop: "20px", fontWeight: "bold" }}>Current Stack (Top → Bottom): {stack.slice().reverse().join(" → ")}</p>

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Push:</b> O(1)</p>
          <p><b>Pop:</b> O(1)</p>
          <p><b>Peek:</b> O(1)</p>
          <p><b>Space:</b> O(n)</p>
        </div>
      </div>

      {/* Middle: Graphical Stack */}
      <div style={{ flex: 2, display: "flex", flexDirection: "column-reverse", justifyContent: "flex-start", gap: "20px", padding: "20px", background: "#dbeafe", overflowY: "auto" }}>
        {stack.map((val, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "60px", height: "60px", background: "#3b82f6", color: "white", borderRadius: "6px", fontWeight: "bold", margin: "0 auto" }}>
            {val}
          </div>
        ))}
        <div style={{ fontWeight: "bold", color: "#78350f" }}>{steps[step]?.operation || ""}</div>
      </div>

      {/* Right: Code Implementations (Black Background) */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>

        <div style={{ background: "#000000", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`class Stack {
  constructor() { this.stack = []; }
  push(val) { this.stack.push(val); }
  pop() { return this.stack.pop(); }
  peek() { return this.stack[this.stack.length - 1]; }
}`}</pre>
        </div>

        <div style={{ background: "#000000", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`class Stack:
    def __init__(self):
        self.stack = []
    def push(self, val):
        self.stack.append(val)
    def pop(self):
        return self.stack.pop()
    def peek(self):
        return self.stack[-1]`}</pre>
        </div>

        <div style={{ background: "#000000", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`#include <stdio.h>
#define MAX 100
int stack[MAX], top=-1;
void push(int val){ stack[++top]=val; }
int pop(){ return stack[top--]; }
int peek(){ return stack[top]; }`}</pre>
        </div>

        <div style={{ background: "#000000", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`class Stack {
  int[] stack = new int[100];
  int top=-1;
  void push(int val){ stack[++top]=val; }
  int pop(){ return stack[top--]; }
  int peek(){ return stack[top]; }
}`}</pre>
        </div>

      </div>
    </div>
  );
};

export default StackVisualizer;
