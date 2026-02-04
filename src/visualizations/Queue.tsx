import React, { useState } from "react";

const pseudocodeQueue = [
  "enqueue(value): add to rear",
  "dequeue(): remove from front",
  "peek(): return front element"
];

interface Step {
  queue: number[];
  operation: string;
}

const QueueVisualizer: React.FC = () => {
  const [input, setInput] = useState("");
  const [queue, setQueue] = useState<number[]>([]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);

  const enqueue = () => {
    const num = parseInt(input);
    if (!isNaN(num)) {
      const newQueue = [...queue, num];
      setQueue(newQueue);
      setSteps([...steps, { queue: newQueue, operation: `Enqueue ${num}` }]);
      setStep(steps.length);
      setInput("");
    }
  };

  const dequeue = () => {
    if (queue.length === 0) return;
    const newQueue = [...queue];
    const removed = newQueue.shift()!;
    setQueue(newQueue);
    setSteps([...steps, { queue: newQueue, operation: `Dequeue ${removed}` }]);
    setStep(steps.length);
  };

  const nextStep = () => {
    setStep(prev => Math.min(prev + 1, steps.length - 1));
    setQueue(steps[Math.min(step + 1, steps.length - 1)]?.queue || queue);
  };

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>

      {/* Left: Controls & Pseudocode */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Queue Visualizer</h2>

        <input
          type="number"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter value"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }}
        />

        <button onClick={enqueue} style={{ width: "48%", padding: "10px", marginRight: "4%", background: "#f59e0b", color: "white", borderRadius: "8px" }}>Enqueue</button>
        <button onClick={dequeue} style={{ width: "48%", padding: "10px", background: "#ef4444", color: "white", borderRadius: "8px" }}>Dequeue</button>
        <button onClick={nextStep} style={{ width: "100%", padding: "10px", marginTop: "10px", background: "#34d399", color: "white", borderRadius: "8px" }}>Next Step</button>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {pseudocodeQueue.map((line, i) => (
          <pre key={i} style={{ background: steps[step]?.operation.toLowerCase().includes(line.split(":")[0]) ? "#fde68a" : "transparent", padding: "2px 5px" }}>
            {i + 1}: {line}
          </pre>
        ))}

        <p style={{ marginTop: "20px", fontWeight: "bold" }}>Current Queue: {queue.join(" → ")}</p>

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Enqueue:</b> O(1)</p>
          <p><b>Dequeue:</b> O(1)</p>
          <p><b>Peek:</b> O(1)</p>
          <p><b>Space:</b> O(n)</p>
        </div>
      </div>

      {/* Middle: Graphical Queue */}
      <div style={{ flex: 2, display: "flex", alignItems: "center", gap: "20px", padding: "20px", background: "#dbeafe", overflowX: "auto" }}>
        {queue.map((val, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "60px", height: "60px", background: "#3b82f6", color: "white", display: "flex", justifyContent: "center", alignItems: "center", borderRadius: "6px", fontWeight: "bold" }}>
              {val}
            </div>
            {i < queue.length - 1 && <span style={{ fontWeight: "bold", color: "#78350f" }}>→</span>}
          </div>
        ))}
        <div style={{ fontWeight: "bold", color: "#78350f" }}>{steps[step]?.operation || ""}</div>
      </div>

      {/* Right: Code Implementations (Black Background) */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>

        <div style={{ background: "#000000", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`class Queue {
  constructor() { this.queue = []; }
  enqueue(val) { this.queue.push(val); }
  dequeue() { return this.queue.shift(); }
  peek() { return this.queue[0]; }
}`}</pre>
        </div>

        <div style={{ background: "#000000", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`class Queue:
    def __init__(self):
        self.queue = []
    def enqueue(self, val):
        self.queue.append(val)
    def dequeue(self):
        return self.queue.pop(0)
    def peek(self):
        return self.queue[0]`}</pre>
        </div>

        <div style={{ background: "#000000", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`#include <stdio.h>
#define MAX 100
int queue[MAX], front=-1, rear=-1;
void enqueue(int val){ queue[++rear]=val; if(front==-1) front=0; }
int dequeue(){ return queue[front++]; }
int peek(){ return queue[front]; }`}</pre>
        </div>

        <div style={{ background: "#000000", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`class Queue {
  int[] queue = new int[100];
  int front=-1, rear=-1;
  void enqueue(int val){ queue[++rear]=val; if(front==-1) front=0; }
  int dequeue(){ return queue[front++]; }
  int peek(){ return queue[front]; }
}`}</pre>
        </div>

      </div>
    </div>
  );
};

export default QueueVisualizer;
