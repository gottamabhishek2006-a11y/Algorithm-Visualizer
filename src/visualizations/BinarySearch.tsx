import React, { useState, useEffect } from "react";

const binaryPseudo = [
  "low = 0, high = n-1",
  "while low <= high:",
  "   mid = (low + high) // 2",
  "   if arr[mid] == target: return mid",
  "   else if arr[mid] < target: low = mid + 1",
  "   else: high = mid - 1",
  "return -1"
];

interface Step {
  array: number[];
  operation: string;
  indices?: number[];
  line?: number;
}

const BinarySearch: React.FC = () => {
  const [input, setInput] = useState("1,3,4,5,8,9");
  const [target, setTarget] = useState("5");
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [foundIndex, setFoundIndex] = useState<number | null>(null);
  const [running, setRunning] = useState(false);

  const generateSteps = () => {
    const arr = input.split(",").map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    const targetNum = parseInt(target);
    const s: Step[] = [];

    let low = 0;
    let high = arr.length - 1;
    let found = -1;

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      s.push({ array: [...arr], operation: `Check mid index ${mid}`, indices: [low, mid, high], line: 2 });
      if (arr[mid] === targetNum) {
        s.push({ array: [...arr], operation: `Found ${targetNum} at index ${mid}`, indices: [mid], line: 3 });
        found = mid;
        break;
      } else if (arr[mid] < targetNum) {
        s.push({ array: [...arr], operation: `${arr[mid]} < ${targetNum}, move low to ${mid + 1}`, indices: [mid], line: 4 });
        low = mid + 1;
      } else {
        s.push({ array: [...arr], operation: `${arr[mid]} > ${targetNum}, move high to ${mid - 1}`, indices: [mid], line: 5 });
        high = mid - 1;
      }
    }

    if (found === -1) s.push({ array: [...arr], operation: `${targetNum} not found`, line: 6 });

    setSteps(s);
    setStep(0);
    setFoundIndex(found);
  };

  const runSearch = () => { generateSteps(); setRunning(true); };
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
        <h2 style={{ color: "#b45309" }}>Binary Search</h2>
        <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Enter sorted array (comma separated)" style={{ width: "100%", padding: "12px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #fbbf24" }} />
        <input type="text" value={target} onChange={e => setTarget(e.target.value)} placeholder="Enter element to search" style={{ width: "100%", padding: "12px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #fbbf24" }} />
        <button onClick={runSearch} style={{ width: "48%", padding: "12px", marginRight: "4%", background: "#f59e0b", color: "white", fontWeight: "bold", border: "none", borderRadius: "10px", cursor: "pointer" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "12px", background: "#34d399", color: "white", fontWeight: "bold", border: "none", borderRadius: "10px", cursor: "pointer" }}>Next Step</button>

        <h3 style={{ color: "#92400e" }}>Pseudocode</h3>
        {binaryPseudo.map((line, i) => (
          <pre key={i} style={{ background: i === activeLine ? "#fde68a" : "transparent", padding: "3px 5px", borderRadius: "4px" }}>{line}</pre>
        ))}

        {foundIndex !== null && <p style={{ marginTop: "20px", fontWeight: "bold", color: "#b45309" }}>Result: {foundIndex >= 0 ? `Found at index ${foundIndex}` : "Not Found"}</p>}
        <div>
          <h3 style={{ color: "#92400e" }}>Complexities</h3>
          <p><b>Time:</b> O(log n)</p>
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
            <pre>{`function binarySearch(arr, target){
  let low=0, high=arr.length-1;
  while(low<=high){
    let mid=Math.floor((low+high)/2);
    if(arr[mid]===target) return mid;
    else if(arr[mid]<target) low=mid+1;
    else high=mid-1;
  }
  return -1;
}`}</pre>
          </div>
          {/* Python */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>Python</h4>
            <pre>{`def binary_search(arr, target):
    low, high = 0, len(arr)-1
    while low <= high:
        mid = (low+high)//2
        if arr[mid]==target:
            return mid
        elif arr[mid]<target:
            low = mid+1
        else:
            high = mid-1
    return -1`}</pre>
          </div>
          {/* C */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>C</h4>
            <pre>{`int binarySearch(int arr[], int n, int target){
    int low=0, high=n-1;
    while(low<=high){
        int mid=(low+high)/2;
        if(arr[mid]==target) return mid;
        else if(arr[mid]<target) low=mid+1;
        else high=mid-1;
    }
    return -1;
}`}</pre>
          </div>
          {/* Java */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>Java</h4>
            <pre>{`int binarySearch(int[] arr, int target){
    int low=0, high=arr.length-1;
    while(low<=high){
        int mid=(low+high)/2;
        if(arr[mid]==target) return mid;
        else if(arr[mid]<target) low=mid+1;
        else high=mid-1;
    }
    return -1;
}`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BinarySearch;
