import React, { useState, useEffect } from "react";

const heapPseudocode = [
  "function heapSort(arr):",
  "   buildMaxHeap(arr)",
  "   for i from n-1 down to 1:",
  "       swap(arr[0], arr[i])",
  "       heapify(arr, 0, i)"
];

interface Step {
  array: number[];
  operation: string;
  indices?: number[];
  line?: number;
}

const HeapSort: React.FC = () => {
  const [input, setInput] = useState("5,3,8,1,4");
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<number[]>([]);
  const [running, setRunning] = useState(false);

  const generateSteps = () => {
    const arr = input.split(",").map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    const s: Step[] = [];
    const temp = [...arr];

    const heapify = (arr: number[], n: number, i: number) => {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;

      if (l < n && arr[l] > arr[largest]) largest = l;
      if (r < n && arr[r] > arr[largest]) largest = r;

      if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        s.push({ array: [...arr], operation: `Swap ${arr[i]} and ${arr[largest]}`, indices: [i, largest], line: 4 });
        heapify(arr, n, largest);
      }
    };

    // Build max heap
    for (let i = Math.floor(temp.length / 2) - 1; i >= 0; i--) {
      heapify(temp, temp.length, i);
      s.push({ array: [...temp], operation: `Heapify at index ${i}`, indices: [i], line: 1 });
    }

    // Extract elements
    for (let i = temp.length - 1; i > 0; i--) {
      [temp[0], temp[i]] = [temp[i], temp[0]];
      s.push({ array: [...temp], operation: `Swap root ${temp[i]} with index ${i}`, indices: [0, i], line: 3 });
      heapify(temp, i, 0);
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
        <h2 style={{ color: "#b45309" }}>Heap Sort</h2>
        <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Enter numbers (comma separated)" style={{ width: "100%", padding: "12px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #fbbf24" }} />
        <button onClick={runSort} style={{ width: "48%", padding: "12px", marginRight: "4%", background: "#f59e0b", color: "white", fontWeight: "bold", border: "none", borderRadius: "10px", cursor: "pointer" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "12px", background: "#34d399", color: "white", fontWeight: "bold", border: "none", borderRadius: "10px", cursor: "pointer" }}>Next Step</button>

        <h3 style={{ color: "#92400e" }}>Pseudocode</h3>
        {heapPseudocode.map((line, i) => (
          <pre key={i} style={{ background: i === activeLine ? "#fde68a" : "transparent", padding: "3px 5px", borderRadius: "4px" }}>{line}</pre>
        ))}

        {result.length > 0 && <p style={{ marginTop: "20px", fontWeight: "bold", color: "#b45309" }}>Result: {result.join(", ")}</p>}
        <div>
          <h3 style={{ color: "#92400e" }}>Complexities</h3>
          <p><b>Time:</b> O(n log n)</p>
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
            <pre>{`function heapSort(arr) {
  function heapify(arr, n, i) {
    let largest = i;
    const l = 2*i+1, r = 2*i+2;
    if(l<n && arr[l]>arr[largest]) largest=l;
    if(r<n && arr[r]>arr[largest]) largest=r;
    if(largest!==i) { [arr[i],arr[largest]]=[arr[largest],arr[i]]; heapify(arr,n,largest); }
  }
  for(let i=Math.floor(arr.length/2)-1;i>=0;i--) heapify(arr, arr.length, i);
  for(let i=arr.length-1;i>0;i--) { [arr[0],arr[i]]=[arr[i],arr[0]]; heapify(arr, i, 0); }
  return arr;
}`}</pre>
          </div>
          {/* Python */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>Python</h4>
            <pre>{`def heapify(arr, n, i):
    largest = i
    l, r = 2*i+1, 2*i+2
    if l<n and arr[l]>arr[largest]: largest=l
    if r<n and arr[r]>arr[largest]: largest=r
    if largest!=i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr,n,largest)

def heap_sort(arr):
    n = len(arr)
    for i in range(n//2-1,-1,-1): heapify(arr,n,i)
    for i in range(n-1,0,-1):
        arr[i], arr[0] = arr[0], arr[i]
        heapify(arr,i,0)
    return arr`}</pre>
          </div>
          {/* C */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>C</h4>
            <pre>{`void heapify(int arr[], int n, int i){
    int largest=i,l=2*i+1,r=2*i+2;
    if(l<n && arr[l]>arr[largest]) largest=l;
    if(r<n && arr[r]>arr[largest]) largest=r;
    if(largest!=i){ int temp=arr[i]; arr[i]=arr[largest]; arr[largest]=temp; heapify(arr,n,largest);}
}
void heapSort(int arr[], int n){
    for(int i=n/2-1;i>=0;i--) heapify(arr,n,i);
    for(int i=n-1;i>0;i--){ int temp=arr[0]; arr[0]=arr[i]; arr[i]=temp; heapify(arr,i,0);}
}`}</pre>
          </div>
          {/* Java */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>Java</h4>
            <pre>{`void heapify(int[] arr, int n, int i){
    int largest=i,l=2*i+1,r=2*i+2;
    if(l<n && arr[l]>arr[largest]) largest=l;
    if(r<n && arr[r]>arr[largest]) largest=r;
    if(largest!=i){ int temp=arr[i]; arr[i]=arr[largest]; arr[largest]=temp; heapify(arr,n,largest);}
}
void heapSort(int[] arr){
    int n=arr.length;
    for(int i=n/2-1;i>=0;i--) heapify(arr,n,i);
    for(int i=n-1;i>0;i--){ int temp=arr[0]; arr[0]=arr[i]; arr[i]=temp; heapify(arr,i,0);}
}`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeapSort;
