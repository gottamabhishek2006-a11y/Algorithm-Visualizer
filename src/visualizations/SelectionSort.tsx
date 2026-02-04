import React, { useState, useEffect } from "react";

const selectionPseudocode = [
  "for i = 0 to n-1:",
  "   minIndex = i",
  "   for j = i+1 to n:",
  "       if arr[j] < arr[minIndex]: minIndex = j",
  "   swap(arr[i], arr[minIndex])"
];

interface Step {
  array: number[];
  operation: string;
  indices?: number[];
  line?: number;
}

const SelectionSort: React.FC = () => {
  const [input, setInput] = useState("5,3,8,1,4");
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<number[]>([]);
  const [running, setRunning] = useState(false);

  const generateSteps = () => {
    const arr = input.split(",").map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    const s: Step[] = [];
    const temp = [...arr];

    for (let i = 0; i < temp.length; i++) {
      let minIndex = i;
      s.push({ array: [...temp], operation: `Select minIndex: ${minIndex}`, indices: [i], line: 1 });

      for (let j = i + 1; j < temp.length; j++) {
        s.push({ array: [...temp], operation: `Compare: ${temp[j]} & ${temp[minIndex]}`, indices: [j, minIndex], line: 3 });
        if (temp[j] < temp[minIndex]) {
          minIndex = j;
          s.push({ array: [...temp], operation: `New minIndex: ${minIndex}`, indices: [minIndex], line: 3 });
        }
      }

      if (minIndex !== i) {
        [temp[i], temp[minIndex]] = [temp[minIndex], temp[i]];
        s.push({ array: [...temp], operation: `Swap: ${temp[i]} & ${temp[minIndex]}`, indices: [i, minIndex], line: 4 });
      }
    }

    s.push({ array: [...temp], operation: "Sorted", line: -1 });
    setSteps(s);
    setStep(0);
    setResult(temp);
  };

  const runSort = () => { generateSteps(); setRunning(true); };
  const nextStep = () => { if (steps.length === 0) generateSteps(); setStep(prev => Math.min(prev + 1, steps.length - 1)); };

  useEffect(() => {
    if (!running || steps.length === 0) return;
    const interval = setInterval(() => {
      setStep(prev => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(interval);
        setRunning(false);
        return prev;
      });
    }, 900);
    return () => clearInterval(interval);
  }, [running, steps]);

  const currentArray = steps[step]?.array || [];
  const highlight = steps[step]?.indices || [];
  const maxVal = Math.max(...currentArray, 1);
  const activeLine = steps[step]?.line ?? -1;

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", background: "#e0f2fe" }}>
      
      {/* Left Column */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", borderRight: "2px solid #fbbf24", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Selection Sort</h2>
        <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Enter numbers (comma separated)" style={{ width: "100%", padding: "12px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #fbbf24" }} />
        <button onClick={runSort} style={{ width: "48%", padding: "12px", marginRight: "4%", background: "#f59e0b", color: "white", fontWeight: "bold", border: "none", borderRadius: "10px", cursor: "pointer" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "12px", background: "#34d399", color: "white", fontWeight: "bold", border: "none", borderRadius: "10px", cursor: "pointer" }}>Next Step</button>

        <h3 style={{ color: "#92400e" }}>Pseudocode</h3>
        {selectionPseudocode.map((line, i) => (
          <pre key={i} style={{
            background: i === activeLine ? "#fde68a" : "transparent",
            padding: "3px 5px",
            borderRadius: "4px"
          }}>{line}</pre>
        ))}

        {result.length > 0 && <p style={{ marginTop: "20px", fontWeight: "bold", color: "#b45309" }}>Result: {result.join(", ")}</p>}
        <div>
          <h3 style={{ color: "#92400e" }}>Complexities</h3>
          <p><b>Time:</b> O(n²)</p>
          <p><b>Space:</b> O(1)</p>
        </div>
      </div>

      {/* Middle Column */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", background: "#dbeafe" }}>
        <div style={{ display: "flex", gap: "12px", alignItems: "flex-end", marginBottom: "20px" }}>
          {currentArray.map((val, idx) => (
            <div key={idx} style={{
              width: "40px",
              height: `${(val / maxVal) * 60}vh`,
              background: highlight.includes(idx) ? "#f87171" : "#f59e0b",
              color: "white",
              fontWeight: "bold",
              borderRadius: "6px",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              transition: "all 0.3s ease-in-out"
            }}>{val}</div>
          ))}
        </div>
        <p style={{ fontWeight: "bold", color: "#78350f" }}>{steps[step]?.operation || ""}</p>
      </div>

      {/* Right Column */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", borderLeft: "2px solid #fbbf24", overflowY: "auto" }}>
        <h3 style={{ color: "#92400e", marginBottom: "15px" }}>Code Implementations</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* JS */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
            <pre>{`function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let minIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) minIndex = j;
    }
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
  }
  return arr;
}`}</pre>
          </div>
          {/* Python */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>Python</h4>
            <pre>{`def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        minIndex = i
        for j in range(i+1, n):
            if arr[j] < arr[minIndex]:
                minIndex = j
        arr[i], arr[minIndex] = arr[minIndex], arr[i]
    return arr`}</pre>
          </div>
          {/* C */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>C</h4>
            <pre>{`void selectionSort(int arr[], int n) {
    int i, j, minIndex, temp;
    for (i = 0; i < n-1; i++) {
        minIndex = i;
        for (j = i+1; j < n; j++)
            if (arr[j] < arr[minIndex])
                minIndex = j;
        temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }
}`}</pre>
          </div>
          {/* Java */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>Java</h4>
            <pre>{`void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        int minIndex = i;
        for (int j = i+1; j < n; j++)
            if (arr[j] < arr[minIndex])
                minIndex = j;
        int temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }
}`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectionSort;
