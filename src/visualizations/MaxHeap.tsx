import React, { useState, useEffect } from "react";

const pseudocode = [
  "insert(x): place at end, bubble up",
  "extractMax(): swap root with last, bubble down"
];

interface HeapStep {
  heap: number[];
  operation: string;
  currentIndex?: number;
}

const MaxHeapVisualizer: React.FC = () => {
  const [input, setInput] = useState("5,3,8,1");
  const [steps, setSteps] = useState<HeapStep[]>([]);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<number[]>([]);

  const generateSteps = () => {
    const arr = input
      .split(",")
      .map(n => parseInt(n.trim()))
      .filter(n => !isNaN(n));
    const temp: number[] = [];
    const s: HeapStep[] = [];

    const bubbleUp = (heap: number[], index: number) => {
      let i = index;
      while (i > 0) {
        const parent = Math.floor((i - 1) / 2);
        if (heap[parent] < heap[i]) {
          [heap[parent], heap[i]] = [heap[i], heap[parent]];
          s.push({ heap: [...heap], operation: `Bubble up: swap ${heap[i]} & ${heap[parent]}`, currentIndex: i });
          i = parent;
        } else break;
      }
    };

    // Insert elements
    arr.forEach((num) => {
      temp.push(num);
      s.push({ heap: [...temp], operation: `Insert ${num}`, currentIndex: temp.length - 1 });
      bubbleUp(temp, temp.length - 1);
    });

    setSteps(s);
    setStep(0);
    setResult([...temp]);
  };

  const runHeap = () => {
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
    }, 1000);
    return () => clearInterval(interval);
  }, [running, steps]);

  // Calculate positions for tree-like layout
  const positions: Record<number, { x: number; y: number }> = {};
  const nodeGapX = 80;
  const nodeGapY = 80;
  const centerX = 300;

  const calculatePositions = (heap: number[]) => {
    const pos: Record<number, { x: number; y: number }> = {};
    const dfs = (index: number, x: number, y: number, gap: number) => {
      if (index >= heap.length) return;
      pos[index] = { x, y };
      dfs(2 * index + 1, x - gap, y + nodeGapY, gap / 2);
      dfs(2 * index + 2, x + gap, y + nodeGapY, gap / 2);
    };
    dfs(0, centerX, 50, 150);
    return pos;
  };

  const currentHeap = steps[step]?.heap || [];
  const positionsMap = calculatePositions(currentHeap);

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      
      {/* Left: Controls & Pseudocode */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Max Heap Visualizer</h2>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter numbers (comma separated)"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }}
        />
        <button onClick={runHeap} style={{ width: "48%", padding: "10px", marginRight: "4%", background: "#f59e0b", color: "white", borderRadius: "8px" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "10px", background: "#34d399", color: "white", borderRadius: "8px" }}>Next Step</button>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {pseudocode.map((line, i) => (
          <pre key={i} style={{ background: i === step % pseudocode.length ? "#fde68a" : "transparent", padding: "2px 5px" }}>
            {i + 1}: {line}
          </pre>
        ))}

        {result.length > 0 && <p style={{ marginTop: "20px", fontWeight: "bold" }}>Final Heap: {result.join(", ")}</p>}

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Time:</b> O(log n) per insert</p>
          <p><b>Space:</b> O(n)</p>
        </div>
      </div>

      {/* Middle: Heap Graph */}
      <div style={{ flex: 2, position: "relative", background: "#dbeafe" }}>
        <svg width="100%" height="100%">
          {/* Edges */}
          {currentHeap.map((_, idx) => {
            const left = 2 * idx + 1;
            const right = 2 * idx + 2;
            const lines = [];
            if (left < currentHeap.length) {
              lines.push(<line key={`${idx}-${left}`} x1={positionsMap[idx].x} y1={positionsMap[idx].y} x2={positionsMap[left].x} y2={positionsMap[left].y} stroke="#000" strokeWidth={2} />);
            }
            if (right < currentHeap.length) {
              lines.push(<line key={`${idx}-${right}`} x1={positionsMap[idx].x} y1={positionsMap[idx].y} x2={positionsMap[right].x} y2={positionsMap[right].y} stroke="#000" strokeWidth={2} />);
            }
            return lines;
          })}

          {/* Nodes */}
          {currentHeap.map((val, idx) => {
            const pos = positionsMap[idx];
            const current = steps[step]?.currentIndex === idx;
            return (
              <g key={idx}>
                <circle cx={pos.x} cy={pos.y} r={25} fill={current ? "#f87171" : "#16a34a"} />
                <text x={pos.x} y={pos.y + 5} textAnchor="middle" fill="white" fontWeight="bold">{val}</text>
              </g>
            );
          })}
        </svg>

        {/* Current operation */}
        <div style={{ position: "absolute", bottom: "10px", width: "100%", textAlign: "center", fontWeight: "bold", fontSize: "16px", color: "#78350f" }}>
          {steps[step]?.operation || ""}
        </div>
      </div>

      {/* Right: Code Implementations */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>

        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`class MaxHeap {
  constructor() { this.heap = []; }
  insert(x) { /* bubble up */ }
  extractMax() { /* bubble down */ }
}`}</pre>
        </div>

        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`class MaxHeap:
    def __init__(self):
        self.heap = []

    def insert(self, x):
        # bubble up
        pass

    def extract_max(self):
        # bubble down
        pass`}</pre>
        </div>

        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`typedef struct {
    int heap[100];
    int size;
} MaxHeap;

void insert(MaxHeap* h, int x) {
    // bubble up
}

int extractMax(MaxHeap* h) {
    // bubble down
}`}</pre>
        </div>

        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`class MaxHeap {
    int[] heap;
    int size;
    void insert(int x) { /* bubble up */ }
    int extractMax() { /* bubble down */ }
}`}</pre>
        </div>
      </div>
    </div>
  );
};

export default MaxHeapVisualizer;
