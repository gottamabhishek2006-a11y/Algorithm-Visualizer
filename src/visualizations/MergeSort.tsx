import React, { useState, useEffect } from "react";

const mergePseudocode = [
  "function mergeSort(arr):",
  "   if length(arr) > 1:",
  "       mid = len(arr) // 2",
  "       L = arr[:mid]",
  "       R = arr[mid:]",
  "       mergeSort(L)",
  "       mergeSort(R)",
  "       merge L and R into arr"
];

interface Step {
  array: number[];
  operation: string;
  indices?: number[];
  line?: number;
}

const MergeSort: React.FC = () => {
  const [input, setInput] = useState("5,3,8,1,4");
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<number[]>([]);
  const [running, setRunning] = useState(false);

  const generateSteps = () => {
    const arr = input.split(",").map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    const s: Step[] = [];

    const mergeSort = (temp: number[], left: number, right: number) => {
      if (left >= right) return;

      const mid = Math.floor((left + right) / 2);
      s.push({ array: [...temp], operation: `Split: ${left}-${mid} & ${mid+1}-${right}`, indices: [left, mid, right], line: 2 });

      mergeSort(temp, left, mid);
      mergeSort(temp, mid + 1, right);

      // merge step
      let L = temp.slice(left, mid + 1);
      let R = temp.slice(mid + 1, right + 1);
      let i = 0, j = 0, k = left;

      while (i < L.length && j < R.length) {
        s.push({ array: [...temp], operation: `Compare L[${i}]:${L[i]} & R[${j}]:${R[j]}`, indices: [k], line: 7 });
        if (L[i] <= R[j]) {
          temp[k] = L[i];
          s.push({ array: [...temp], operation: `Place L[${i}] at index ${k}`, indices: [k], line: 8 });
          i++;
        } else {
          temp[k] = R[j];
          s.push({ array: [...temp], operation: `Place R[${j}] at index ${k}`, indices: [k], line: 8 });
          j++;
        }
        k++;
      }
      while (i < L.length) {
        temp[k] = L[i];
        s.push({ array: [...temp], operation: `Place remaining L[${i}] at index ${k}`, indices: [k], line: 8 });
        i++; k++;
      }
      while (j < R.length) {
        temp[k] = R[j];
        s.push({ array: [...temp], operation: `Place remaining R[${j}] at index ${k}`, indices: [k], line: 8 });
        j++; k++;
      }
    };

    const tempArr = [...arr];
    mergeSort(tempArr, 0, tempArr.length - 1);
    s.push({ array: [...tempArr], operation: "Sorted", line: -1 });
    setSteps(s);
    setStep(0);
    setResult(tempArr);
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
        <h2 style={{ color: "#b45309" }}>Merge Sort</h2>
        <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Enter numbers (comma separated)" style={{ width: "100%", padding: "12px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #fbbf24" }} />
        <button onClick={runSort} style={{ width: "48%", padding: "12px", marginRight: "4%", background: "#f59e0b", color: "white", fontWeight: "bold", border: "none", borderRadius: "10px", cursor: "pointer" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "12px", background: "#34d399", color: "white", fontWeight: "bold", border: "none", borderRadius: "10px", cursor: "pointer" }}>Next Step</button>

        <h3 style={{ color: "#92400e" }}>Pseudocode</h3>
        {mergePseudocode.map((line, i) => (
          <pre key={i} style={{ background: i === activeLine ? "#fde68a" : "transparent", padding: "3px 5px", borderRadius: "4px" }}>{line}</pre>
        ))}

        {result.length > 0 && <p style={{ marginTop: "20px", fontWeight: "bold", color: "#b45309" }}>Result: {result.join(", ")}</p>}
        <div>
          <h3 style={{ color: "#92400e" }}>Complexities</h3>
          <p><b>Time:</b> O(n log n)</p>
          <p><b>Space:</b> O(n)</p>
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
            <pre>{`function mergeSort(arr) {
  if(arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  const merged = [];
  while(left.length && right.length) {
    if(left[0] <= right[0]) merged.push(left.shift());
    else merged.push(right.shift());
  }
  return merged.concat(left).concat(right);
}`}</pre>
          </div>
          {/* Python */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>Python</h4>
            <pre>{`def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr)//2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    result = []
    while left and right:
        if left[0] <= right[0]:
            result.append(left.pop(0))
        else:
            result.append(right.pop(0))
    return result + left + right`}</pre>
          </div>
          {/* C */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>C</h4>
            <pre>{`void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1;
    int n2 = r - m;
    int L[n1], R[n2];
    for(int i=0;i<n1;i++) L[i]=arr[l+i];
    for(int i=0;i<n2;i++) R[i]=arr[m+1+i];
    int i=0,j=0,k=l;
    while(i<n1 && j<n2) {
        if(L[i]<=R[j]) arr[k++]=L[i++];
        else arr[k++]=R[j++];
    }
    while(i<n1) arr[k++]=L[i++];
    while(j<n2) arr[k++]=R[j++];
}
void mergeSort(int arr[], int l, int r) {
    if(l>=r) return;
    int m=(l+r)/2;
    mergeSort(arr,l,m);
    mergeSort(arr,m+1,r);
    merge(arr,l,m,r);
}`}</pre>
          </div>
          {/* Java */}
          <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
            <h4 style={{ color: "#fbbf24" }}>Java</h4>
            <pre>{`void merge(int[] arr, int l, int m, int r) {
    int n1 = m-l+1, n2 = r-m;
    int[] L = new int[n1], R = new int[n2];
    for(int i=0;i<n1;i++) L[i]=arr[l+i];
    for(int i=0;i<n2;i++) R[i]=arr[m+1+i];
    int i=0,j=0,k=l;
    while(i<n1 && j<n2) {
        if(L[i]<=R[j]) arr[k++]=L[i++];
        else arr[k++]=R[j++];
    }
    while(i<n1) arr[k++]=L[i++];
    while(j<n2) arr[k++]=R[j++];
}
void mergeSort(int[] arr, int l, int r) {
    if(l>=r) return;
    int m=(l+r)/2;
    mergeSort(arr,l,m);
    mergeSort(arr,m+1,r);
    merge(arr,l,m,r);
}`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MergeSort;
