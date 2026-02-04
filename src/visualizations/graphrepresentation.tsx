import React, { useState, useEffect } from "react";

// Pseudocode
const pseudocode = [
  "addNode(v): add vertex v",
  "addEdge(u,v): add edge between u and v",
  "removeNode(v): delete vertex v and its edges",
  "removeEdge(u,v): delete edge between u and v"
];

interface Step {
  adjList: Record<string, string[]>;
  adjMatrix: number[][];
  operation: string;
  info?: string;
}

const GraphVisualizer: React.FC = () => {
  const [nodes, setNodes] = useState<string[]>([]);
  const [edges, setEdges] = useState<[string, string][]>([]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [inputNode, setInputNode] = useState("");
  const [inputEdge, setInputEdge] = useState<[string, string]>(["", ""]);
  const [result, setResult] = useState("");

  const buildAdjStructures = (nodes: string[], edges: [string, string][]) => {
    const adjList: Record<string, string[]> = {};
    nodes.forEach(n => (adjList[n] = []));
    edges.forEach(([u, v]) => {
      adjList[u]?.push(v);
      adjList[v]?.push(u);
    });

    const n = nodes.length;
    const adjMatrix: number[][] = Array.from({ length: n }, () => Array(n).fill(0));
    edges.forEach(([u, v]) => {
      const i = nodes.indexOf(u);
      const j = nodes.indexOf(v);
      if (i !== -1 && j !== -1) {
        adjMatrix[i][j] = 1;
        adjMatrix[j][i] = 1;
      }
    });
    return { adjList, adjMatrix };
  };

  const addStep = (operation: string, info?: string) => {
    const { adjList, adjMatrix } = buildAdjStructures(nodes, edges);
    const newStep: Step = { adjList, adjMatrix, operation, info };
    setSteps(prev => [...prev, newStep]);
    setStep(steps.length);
  };

  const addNode = (v: string) => {
    if (!v || nodes.includes(v)) return;
    setNodes(prev => [...prev, v]);
    setResult(`Added node "${v}"`);
    setInputNode("");
  };

  const addEdge = (u: string, v: string) => {
    if (!nodes.includes(u) || !nodes.includes(v)) return;
    setEdges(prev => [...prev, [u, v]]);
    setResult(`Added edge "${u}→${v}"`);
    setInputEdge(["", ""]);
  };

  const removeNode = (v: string) => {
    if (!nodes.includes(v)) return;
    setNodes(prev => prev.filter(n => n !== v));
    setEdges(prev => prev.filter(([x, y]) => x !== v && y !== v));
    setResult(`Removed node "${v}"`);
  };

  const removeEdge = (u: string, v: string) => {
    setEdges(prev => prev.filter(([x, y]) => !(x === u && y === v) && !(x === v && y === u)));
    setResult(`Removed edge "${u}→${v}"`);
  };

  // Add steps whenever nodes or edges change
  useEffect(() => {
    if (nodes.length || edges.length || result) {
      addStep(result.split(" ")[0] + " Node/Edge", result);
    }
  }, [nodes, edges]);

  const nextStep = () => setStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 0));

  // Node positions (circular layout based on current nodes)
  const radius = 120;
  const nodePositions = nodes.map((node, i) => {
    const angle = (i / nodes.length) * 2 * Math.PI;
    return { node, x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
  });

  const buttonStyle: React.CSSProperties = {
    padding: "6px 12px",
    margin: 5,
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    background: "#fbbf24",
    color: "#1e293b",
    fontWeight: "bold",
    transition: "0.3s"
  };

  const inputStyle: React.CSSProperties = {
    padding: "6px",
    borderRadius: 6,
    border: "1px solid #ccc",
    marginRight: 5
  };

  const boxStyle: React.CSSProperties = {
    background: "#0f172a",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    color: "#fef3c7",
    fontFamily: "'Courier New', monospace"
  };

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      {/* Left Panel */}
      <div style={{ flex: 1, padding: 20, background: "#fef3c7", overflowY: "auto", borderRadius: 12 }}>
        <h2 style={{ color: "#b45309" }}>Graph Visualizer</h2>

        <div>
          <h4>Add Node</h4>
          <input value={inputNode} onChange={e => setInputNode(e.target.value)} placeholder="Node" style={inputStyle} />
          <button onClick={() => addNode(inputNode)} style={buttonStyle}>Add</button>
        </div>

        <div style={{ marginTop: 10 }}>
          <h4>Add Edge</h4>
          <input value={inputEdge[0]} onChange={e => setInputEdge([e.target.value, inputEdge[1]])} placeholder="From" style={inputStyle} />
          <input value={inputEdge[1]} onChange={e => setInputEdge([inputEdge[0], e.target.value])} placeholder="To" style={inputStyle} />
          <button onClick={() => addEdge(inputEdge[0], inputEdge[1])} style={buttonStyle}>Add Edge</button>
        </div>

        <div style={{ marginTop: 10 }}>
          <h4>Remove Node</h4>
          <input onChange={e => removeNode(e.target.value)} placeholder="Node" style={inputStyle} />
        </div>

        <div style={{ marginTop: 10 }}>
          <h4>Remove Edge</h4>
          <input placeholder="From" onChange={e => setInputEdge([e.target.value, inputEdge[1]])} style={inputStyle} />
          <input placeholder="To" onChange={e => setInputEdge([inputEdge[0], e.target.value])} style={inputStyle} />
          <button onClick={() => removeEdge(inputEdge[0], inputEdge[1])} style={buttonStyle}>Remove Edge</button>
        </div>

        <div style={{ marginTop: 10 }}>
          <button onClick={prevStep} style={buttonStyle}>Prev Step</button>
          <button onClick={nextStep} style={buttonStyle}>Next Step</button>
        </div>

        <h3 style={{ marginTop: 20 }}>Pseudocode</h3>
        {pseudocode.map((line, i) => (
          <pre
            key={i}
            style={{
              background: steps[step]?.operation.toLowerCase().includes(line.split(":")[0]) ? "#fde68a" : "transparent",
              padding: "4px 6px",
              borderRadius: 6,
              transition: "0.3s",
              marginBottom: 3
            }}
          >
            {i + 1}: {line}
          </pre>
        ))}

        <h3>Result</h3>
        <p style={{ fontWeight: "bold", color: "#b45309" }}>{result}</p>

        <h3>Complexities</h3>
        <p><b>Add Node:</b> O(1)</p>
        <p><b>Add Edge:</b> O(1)</p>
        <p><b>Remove Node:</b> O(E)</p>
        <p><b>Remove Edge:</b> O(1)</p>
        <p><b>Space:</b> O(V+E)</p>
      </div>

      {/* Middle Panel */}
      <div style={{ flex: 2, background: "#dbeafe", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", overflow: "auto", padding: 20, borderRadius: 12 }}>
        <h3>Graph</h3>
        <div style={{ position: "relative", width: 400, height: 400 }}>
          {/* Edges */}
          <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
            {edges.map(([u, v], i) => {
              const start = nodePositions.find(n => n.node === u);
              const end = nodePositions.find(n => n.node === v);
              if (!start || !end) return null;
              return (
                <line
                  key={i}
                  x1={200 + start.x}
                  y1={200 + start.y}
                  x2={200 + end.x}
                  y2={200 + end.y}
                  stroke="#0f172a"
                  strokeWidth={3}
                />
              );
            })}
          </svg>

          {/* Nodes */}
          {nodePositions.map(({ node, x, y }) => (
            <div
              key={node}
              style={{
                position: "absolute",
                left: 200 + x - 15,
                top: 200 + y - 15,
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: "#fbbf24",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontWeight: "bold",
                cursor: "pointer",
                zIndex: 10,
              }}
            >
              {node}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20, textAlign: "center" }}>
          <h3>Adjacency List</h3>
          <pre style={{ textAlign: "left", background: "#e0f2fe", padding: 10, borderRadius: 8 }}>
            {JSON.stringify(buildAdjStructures(nodes, edges).adjList, null, 2)}
          </pre>

          <h3>Adjacency Matrix</h3>
          <pre style={{ textAlign: "left", background: "#e0f2fe", padding: 10, borderRadius: 8 }}>
            {JSON.stringify(buildAdjStructures(nodes, edges).adjMatrix, null, 2)}
          </pre>
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ flex: 1, padding: 20, background: "#1e293b", overflowY: "auto", borderRadius: 12 }}>
        <h3 style={{ color: "#fbbf24" }}>Code Implementations</h3>

        <div style={boxStyle}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`class Graph {
  constructor() { this.adjList = {}; }
  addNode(v){ /* ... */ }
  addEdge(u,v){ /* ... */ }
  removeNode(v){ /* ... */ }
  removeEdge(u,v){ /* ... */ }
}`}</pre>
        </div>

        <div style={boxStyle}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`class Graph:
    def __init__(self):
        self.adjList = {}
    def addNode(self,v): pass
    def addEdge(self,u,v): pass
    def removeNode(self,v): pass
    def removeEdge(self,u,v): pass`}</pre>
        </div>

        <div style={boxStyle}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`struct Graph { int V; int** adjMatrix; /* Add functions */ };`}</pre>
        </div>

        <div style={boxStyle}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`class Graph {
  int V;
  int[][] adjMatrix;
  void addNode(int v){}
  void addEdge(int u,int v){}
  void removeNode(int v){}
  void removeEdge(int u,int v){}
}`}</pre>
        </div>
      </div>
    </div>
  );
};

export default GraphVisualizer;
