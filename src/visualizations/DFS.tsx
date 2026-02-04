import React, { useState, useEffect } from "react";

const pseudocode = [
  "DFS(graph, start):",
  "   mark start visited",
  "   for neighbor in graph[start]:",
  "       if neighbor not visited:",
  "           DFS(graph, neighbor)"
];

interface Step {
  visited: number[];
  current?: number;
  operation?: string;
}

const DFSVisualizer: React.FC = () => {
  const [nodeCount, setNodeCount] = useState(6);
  const [edgesInput, setEdgesInput] = useState("0-1,0-2,1-3,1-4,2-4,3-4,3-5,4-5");
  const [startNode, setStartNode] = useState(0);
  const [graph, setGraph] = useState<Record<number, number[]>>({});
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<number[]>([]);

  // Generate graph
  const generateGraph = () => {
    const g: Record<number, number[]> = {};
    for (let i = 0; i < nodeCount; i++) g[i] = [];
    const edges = edgesInput.split(",").map(e => e.trim());
    edges.forEach(edge => {
      const [a, b] = edge.split("-").map(Number);
      if (!g[a]) g[a] = [];
      if (!g[b]) g[b] = [];
      g[a].push(b);
      g[b].push(a);
    });
    setGraph(g);
  };

  // DFS steps generation
  const generateSteps = () => {
    generateGraph();
    const visitedSet = new Set<number>();
    const s: Step[] = [];
    const order: number[] = [];

    const dfs = (node: number) => {
      visitedSet.add(node);
      order.push(node);
      s.push({ visited: Array.from(visitedSet), current: node, operation: `Visit node ${node}` });
      for (const neighbor of graph[node] || []) {
        if (!visitedSet.has(neighbor)) {
          s.push({ visited: Array.from(visitedSet), current: neighbor, operation: `DFS to neighbor ${neighbor}` });
          dfs(neighbor);
        }
      }
    };

    dfs(startNode);
    setSteps(s);
    setStep(0);
    setResult(order);
  };

  const runDFS = () => {
    generateSteps();
    setRunning(true);
  };

  const nextStep = () => {
    if (steps.length === 0) generateSteps();
    setStep(prev => Math.min(prev + 1, steps.length - 1));
  };

  // Automatic step-by-step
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

  // Node positions
  const positions: Record<number, { x: number; y: number }> = {};
  const radius = 200;
  const centerX = 300;
  const centerY = 250;
  for (let i = 0; i < nodeCount; i++) {
    const angle = (2 * Math.PI * i) / nodeCount;
    positions[i] = { x: centerX + radius * Math.cos(angle), y: centerY + radius * Math.sin(angle) };
  }

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      
      {/* Left: Controls & Pseudocode */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>DFS Visualizer</h2>

        {/* Inputs */}
        <input type="number" value={nodeCount} onChange={e => setNodeCount(Number(e.target.value))} placeholder="Node Count"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #fbbf24" }} />
        <input type="text" value={edgesInput} onChange={e => setEdgesInput(e.target.value)} placeholder="Edges (a-b,c-d,...)"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #fbbf24" }} />
        <input type="number" value={startNode} onChange={e => setStartNode(Number(e.target.value))} placeholder="Start Node"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #fbbf24" }} />

        {/* Buttons */}
        <button onClick={runDFS} style={{ width: "48%", padding: "10px", marginRight: "4%", borderRadius: "10px", border: "none", background: "#f59e0b", color: "white", fontWeight: "bold", cursor: "pointer", boxShadow: "0px 4px 6px rgba(0,0,0,0.2)" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "10px", borderRadius: "10px", border: "none", background: "#34d399", color: "white", fontWeight: "bold", cursor: "pointer", boxShadow: "0px 4px 6px rgba(0,0,0,0.2)" }}>Next Step</button>

        {/* Pseudocode */}
        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {pseudocode.map((line, i) => (
          <pre key={i} style={{ background: i === step % pseudocode.length ? "#fde68a" : "transparent", padding: "2px 5px" }}>{line}</pre>
        ))}

        {result.length > 0 && <p style={{ marginTop: "20px", fontWeight: "bold" }}>DFS Order: {result.join(" → ")}</p>}

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Time:</b> O(V + E)</p>
          <p><b>Space:</b> O(V)</p>
        </div>
      </div>

      {/* Middle: Graph */}
      <div style={{ flex: 2, position: "relative", background: "#dbeafe" }}>
        <svg width="100%" height="100%">
          {/* Edges */}
          {Object.keys(graph).map(u =>
            graph[Number(u)].map(v => {
              if (Number(u) < v) {
                const posU = positions[Number(u)];
                const posV = positions[v];
                return <line key={`${u}-${v}`} x1={posU.x} y1={posU.y} x2={posV.x} y2={posV.y} stroke="#000" strokeWidth={2} />;
              }
              return null;
            })
          )}
          {/* Nodes */}
          {Array.from({ length: nodeCount }, (_, i) => {
            const pos = positions[i];
            const visited = steps[step]?.visited.includes(i) || false;
            const current = steps[step]?.current === i;
            return (
              <g key={i}>
                <circle cx={pos.x} cy={pos.y} r={25} fill={current ? "#f87171" : visited ? "#34d399" : "#3b82f6"} />
                <text x={pos.x} y={pos.y + 5} textAnchor="middle" fill="white" fontWeight="bold">{i}</text>
              </g>
            );
          })}
        </svg>
        <div style={{ position: "absolute", bottom: "10px", width: "100%", textAlign: "center", fontWeight: "bold", fontSize: "16px", color: "#78350f" }}>
          {steps[step]?.operation || ""}
        </div>
      </div>

      {/* Right: Code in multiple languages */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>

        {/* JavaScript */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", marginBottom: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`function dfs(graph, start) {
  const visited = new Set();
  function dfsHelper(node) {
    visited.add(node);
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) dfsHelper(neighbor);
    }
  }
  dfsHelper(start);
}`}</pre>
        </div>

        {/* Python */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", marginBottom: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`def dfs(graph, start, visited=None):
    if visited is None:
        visited = set()
    visited.add(start)
    for neighbor in graph[start]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)
    return visited`}</pre>
        </div>

        {/* C */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", marginBottom: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`void DFS(int graph[][N], int start, int visited[]) {
    visited[start] = 1;
    for (int i = 0; i < N; i++) {
        if (graph[start][i] && !visited[i]) DFS(graph, i, visited);
    }
}`}</pre>
        </div>

        {/* Java */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`void dfs(int[][] graph, int start, boolean[] visited) {
    visited[start] = true;
    for (int i = 0; i < graph[start].length; i++) {
        if (!visited[graph[start][i]]) dfs(graph, graph[start][i], visited);
    }
}`}</pre>
        </div>
      </div>
    </div>
  );
};

export default DFSVisualizer;
