import React, { useState, useEffect } from "react";

const pseudocode = [
  "quickSort(arr, low, high):",         
  "   if low < high:",                   
  "       pi = partition(arr, low, high)", 
  "       quickSort(arr, low, pi-1)",   
  "       quickSort(arr, pi+1, high)",  
  "",                                   
  "partition(arr, low, high):",         
  "   pivot = arr[high]",                
  "   i = low - 1",                      
  "   for j = low to high-1:",           
  "       if arr[j] <= pivot:",          
  "           i += 1",                   
  "           swap(arr[i], arr[j])",     
  "   swap(arr[i+1], arr[high])",        
  "   return i+1"                        
];

interface Step {
  array: number[];
  operation: string;
  indices?: number[];
  line?: number;
}

const QuickSort: React.FC = () => {
  const [input, setInput] = useState("5,3,8,1,4");
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<number[]>([]);
  const [running, setRunning] = useState(false);

  const generateSteps = () => {
    const arr = input.split(",").map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    const s: Step[] = [];
    const temp = [...arr];

    const partition = (low: number, high: number) => {
      const pivot = temp[high];
      let i = low - 1;
      s.push({ array: [...temp], operation: `Pivot selected: ${pivot}`, indices: [high], line: 7 });
      for (let j = low; j < high; j++) {
        s.push({ array: [...temp], operation: `Compare: ${temp[j]} <= ${pivot}`, indices: [j, high], line: 10 });
        if (temp[j] <= pivot) {
          i++;
          [temp[i], temp[j]] = [temp[j], temp[i]];
          s.push({ array: [...temp], operation: `Swap: ${temp[i]} & ${temp[j]}`, indices: [i, j], line: 12 });
        }
      }
      [temp[i+1], temp[high]] = [temp[high], temp[i+1]];
      s.push({ array: [...temp], operation: `Swap pivot: ${temp[i+1]} & ${temp[high]}`, indices: [i+1, high], line: 13 });
      return i+1;
    };

    const quickSort = (low: number, high: number) => {
      if (low < high) {
        const pi = partition(low, high);
        quickSort(low, pi-1);
        quickSort(pi+1, high);
      }
    };

    quickSort(0, temp.length-1);
    s.push({ array: [...temp], operation: "Sorted", line: -1 });
    setSteps(s);
    setStep(0);
    setResult(temp);
  };

  const runSort = () => { generateSteps(); setRunning(true); };
  const nextStep = () => { if(steps.length === 0) generateSteps(); setStep(prev => Math.min(prev+1, steps.length-1)); };

  useEffect(() => {
    if(!running || steps.length===0) return;
    const interval = setInterval(() => {
      setStep(prev => {
        if(prev < steps.length-1) return prev+1;
        clearInterval(interval); setRunning(false); return prev;
      });
    }, 900);
    return () => clearInterval(interval);
  }, [running, steps]);

  const currentArray = steps[step]?.array || [];
  const highlight = steps[step]?.indices || [];
  const maxVal = Math.max(...currentArray, 1);
  const activeLine = steps[step]?.line ?? -1;

  return (
    <div style={{display:"flex", width:"100vw", height:"100vh", fontFamily:"'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", background:"#e0f2fe"}}>
      
      {/* Left */}
      <div style={{flex:1, padding:"20px", background:"#fef3c7", borderRight:"2px solid #fbbf24", overflowY:"auto"}}>
        <h2 style={{color:"#b45309"}}>Quick Sort</h2>
        <input type="text" value={input} onChange={e=>setInput(e.target.value)} placeholder="Enter numbers (comma separated)" style={{width:"100%", padding:"12px", marginBottom:"10px", borderRadius:"10px", border:"2px solid #fbbf24"}} />
        <button onClick={runSort} style={{width:"48%", padding:"12px", marginRight:"4%", background:"#f59e0b", color:"white", fontWeight:"bold", border:"none", borderRadius:"10px", cursor:"pointer"}}>Run</button>
        <button onClick={nextStep} style={{width:"48%", padding:"12px", background:"#34d399", color:"white", fontWeight:"bold", border:"none", borderRadius:"10px", cursor:"pointer"}}>Next Step</button>
        <h3 style={{color:"#92400e"}}>Pseudocode</h3>
        {pseudocode.map((line,i)=>(
          <pre key={i} style={{
            background: i === activeLine ? "#fde68a" : "transparent",
            padding:"3px 5px",
            borderRadius:"4px"
          }}>{line}</pre>
        ))}
        {result.length>0 && <p style={{marginTop:"20px", fontWeight:"bold", color:"#b45309"}}>Result: {result.join(", ")}</p>}
        <div>
          <h3 style={{color:"#92400e"}}>Complexities</h3>
          <p><b>Time:</b> O(n log n)</p>
          <p><b>Space:</b> O(log n)</p>
        </div>
      </div>

      {/* Middle */}
      <div style={{flex:1, display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", background:"#dbeafe"}}>
        <div style={{display:"flex", gap:"12px", alignItems:"flex-end", marginBottom:"20px"}}>
          {currentArray.map((val,idx)=>(
            <div key={idx} style={{
              width:"40px",
              height:`${(val/maxVal)*60}vh`,
              background: highlight.includes(idx)?"#f87171":"#f59e0b",
              color:"white",
              fontWeight:"bold",
              borderRadius:"6px",
              display:"flex",
              alignItems:"flex-end",
              justifyContent:"center",
              transition:"all 0.3s ease-in-out"
            }}>{val}</div>
          ))}
        </div>
        <p style={{fontWeight:"bold", color:"#78350f"}}>{steps[step]?.operation || ""}</p>
      </div>

      {/* Right */}
      <div style={{flex:1, padding:"20px", background:"#fef3c7", borderLeft:"2px solid #fbbf24", overflowY:"auto"}}>
        <h3 style={{color:"#92400e", marginBottom:"15px"}}>Code Implementations</h3>
        <div style={{display:"flex", flexDirection:"column", gap:"20px"}}>
          <div style={{background:"#1e293b", color:"#fef3c7", padding:"12px", borderRadius:"10px", fontFamily:"'Courier New', monospace"}}>
            <h4 style={{color:"#fbbf24"}}>JavaScript</h4>
            <pre>{`function quickSort(arr, low=0, high=arr.length-1) {
  if(low < high) {
    let pi = partition(arr, low, high);
    quickSort(arr, low, pi-1);
    quickSort(arr, pi+1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  let pivot = arr[high];
  let i = low-1;
  for(let j=low;j<high;j++){
    if(arr[j]<=pivot){
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i+1], arr[high]] = [arr[high], arr[i+1]];
  return i+1;
}`}</pre>
          </div>
          <div style={{background:"#1e293b", color:"#fef3c7", padding:"12px", borderRadius:"10px", fontFamily:"'Courier New', monospace"}}>
            <h4 style={{color:"#fbbf24"}}>Python</h4>
            <pre>{`def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr)-1
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi-1)
        quick_sort(arr, pi+1, high)
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low-1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i+1], arr[high] = arr[high], arr[i+1]
    return i+1`}</pre>
          </div>
          <div style={{background:"#1e293b", color:"#fef3c7", padding:"12px", borderRadius:"10px", fontFamily:"'Courier New', monospace"}}>
            <h4 style={{color:"#fbbf24"}}>C</h4>
            <pre>{`void quickSort(int arr[], int low, int high) {
    if(low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi-1);
        quickSort(arr, pi+1, high);
    }
}

int partition(int arr[], int low, int high) {
    int pivot = arr[high], i = low-1, temp;
    for(int j=low;j<high;j++){
        if(arr[j]<=pivot){
            i++;
            temp = arr[i]; arr[i]=arr[j]; arr[j]=temp;
        }
    }
    temp = arr[i+1]; arr[i+1]=arr[high]; arr[high]=temp;
    return i+1;
}`}</pre>
          </div>
          <div style={{background:"#1e293b", color:"#fef3c7", padding:"12px", borderRadius:"10px", fontFamily:"'Courier New', monospace"}}>
            <h4 style={{color:"#fbbf24"}}>Java</h4>
            <pre>{`void quickSort(int[] arr, int low, int high) {
    if(low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi-1);
        quickSort(arr, pi+1, high);
    }
}

int partition(int[] arr, int low, int high) {
    int pivot = arr[high], i = low-1, temp;
    for(int j=low;j<high;j++){
        if(arr[j] <= pivot){
            i++;
            temp = arr[i]; arr[i]=arr[j]; arr[j]=temp;
        }
    }
    temp = arr[i+1]; arr[i+1]=arr[high]; arr[high]=temp;
    return i+1;
}`}</pre>
          </div>
        </div>
      </div>

    </div>
  );
};

export default QuickSort;
