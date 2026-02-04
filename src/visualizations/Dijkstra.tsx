import React, { useState, useEffect } from "react";

const pseudocode = [
  "Dijkstra(graph, start):",
  "   set distance[start] = 0",
  "   mark all nodes unvisited",
  "   while there are unvisited nodes:",
  "       select unvisited node with smallest distance",
  "       for each neighbor:",
  "           if distance + weight < neighbor distance:",
  "               update neighbor distance",
  "       mark node visited"
];

interface Step {
  distances: Record<number, number>;
  visited: number[];
  current?: number;
  operation?: string;
}

const DijkstraVisualizer: React.FC = () => {
  const [nodeCount, setNodeCount] = useState(6);
  const [edgesInput, setEdgesInput] = useState("0-1-2,0-2-4,1-3-7,1-4-1,2-4-3,3-5-1,4-5-5");
  const [startNode, setStartNode] = useState(0);
  const [graph, setGraph] = useState<Record<number, { to: number; weight: number }[]>>({});
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [distancesResult, setDistancesResult] = useState<Record<number, number>>({});

  const generateSteps = () => {
    // Local graph to avoid async state issues
    const g: Record<number, { to: number; weight: number }[]> = {};
    for (let i = 0; i < nodeCount; i++) g[i] = [];
    edgesInput.split(",").map(e => e.trim()).forEach(edge => {
      const [a, b, w] = edge.split("-").map(Number);
      g[a].push({ to: b, weight: w });
      g[b].push({ to: a, weight: w }); // undirected
    });

    const distances: Record<number, number> = {};
    const visited: Set<number> = new Set();
    for (let i = 0; i < nodeCount; i++) distances[i] = Infinity;
    distances[startNode] = 0;

    const s: Step[] = [{ distances: { ...distances }, visited: [], current: startNode, operation: `Start at node ${startNode}` }];
    const pq: { node: number; dist: number }[] = [{ node: startNode, dist: 0 }];

    while (pq.length > 0) {
      pq.sort((a, b) => a.dist - b.dist);
      const { node } = pq.shift()!;
      if (visited.has(node)) continue;
      visited.add(node);
      s.push({ distances: { ...distances }, visited: Array.from(visited), current: node, operation: `Visit node ${node}` });

      for (const neighbor of g[node]) {
        if (!visited.has(neighbor.to)) {
          const newDist = distances[node] + neighbor.weight;
          if (newDist < distances[neighbor.to]) {
            distances[neighbor.to] = newDist;
            pq.push({ node: neighbor.to, dist: newDist });
            s.push({ distances: { ...distances }, visited: Array.from(visited), current: neighbor.to, operation: `Update distance of ${neighbor.to} to ${newDist}` });
          }
        }
      }
    }

    setGraph(g);
    setSteps(s);
    setStep(0);
    setDistancesResult(distances);
  };

  const runDijkstra = () => {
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

  const radius = 200;
  const centerX = 300;
  const centerY = 250;
  const positions: Record<number, { x: number; y: number }> = {};
  for (let i = 0; i < nodeCount; i++) {
    const angle = (2 * Math.PI * i) / nodeCount;
    positions[i] = { x: centerX + radius * Math.cos(angle), y: centerY + radius * Math.sin(angle) };
  }

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      {/* Left Controls & Pseudocode */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Dijkstra Visualizer</h2>
        <input type="number" value={nodeCount} onChange={e => setNodeCount(Number(e.target.value))} placeholder="Node Count" style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }} />
        <input type="text" value={edgesInput} onChange={e => setEdgesInput(e.target.value)} placeholder="Edges (a-b-w,...)" style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }} />
        <input type="number" value={startNode} onChange={e => setStartNode(Number(e.target.value))} placeholder="Start Node" style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }} />
        <button onClick={runDijkstra} style={{ width: "48%", padding: "10px", marginRight: "4%", background: "#f59e0b", color: "white", borderRadius: "8px" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "10px", background: "#34d399", color: "white", borderRadius: "8px" }}>Next Step</button>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {pseudocode.map((line, i) => (
          <pre key={i} style={{ background: i === step % pseudocode.length ? "#fde68a" : "transparent", padding: "2px 5px" }}>{line}</pre>
        ))}

        {Object.keys(distancesResult).length > 0 && <p style={{ marginTop: "20px", fontWeight: "bold" }}>Distances: {Object.entries(distancesResult).map(([k, v]) => `${k}: ${v}`).join(", ")}</p>}

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Time:</b> O((V+E) log V)</p>
          <p><b>Space:</b> O(V)</p>
        </div>
      </div>

      {/* Middle Graph */}
      <div style={{ flex: 2, position: "relative", background: "#dbeafe" }}>
        <svg width="100%" height="100%">
          {/* Edges */}
          {Object.keys(graph).map(u =>
            graph[Number(u)].map(v => {
              if (Number(u) < v.to) {
                const posU = positions[Number(u)];
                const posV = positions[v.to];
                return <line key={`${u}-${v.to}`} x1={posU.x} y1={posU.y} x2={posV.x} y2={posV.y} stroke="#000" strokeWidth={2} />;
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

      {/* Right: Multi-language code */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>

        {/* JavaScript */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`function dijkstra(graph, start) {
  const distances = {};
  for (let node in graph) distances[node] = Infinity;
  distances[start] = 0;
  const visited = new Set();
  const pq = [{ node: start, dist: 0 }];

  while (pq.length > 0) {
    pq.sort((a,b) => a.dist - b.dist);
    const { node } = pq.shift();
    if (visited.has(node)) continue;
    visited.add(node);

    for (const neighbor of graph[node]) {
      const newDist = distances[node] + neighbor.weight;
      if (newDist < distances[neighbor.to]) distances[neighbor.to] = newDist;
    }
  }
  return distances;
}`}</pre>
        </div>

        {/* Python */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginTop:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`def dijkstra(graph, start):
    import heapq
    distances = {node: float('inf') for node in graph}
    distances[start] = 0
    visited = set()
    pq = [(0, start)]
    while pq:
        dist, node = heapq.heappop(pq)
        if node in visited:
            continue
        visited.add(node)
        for neighbor, weight in graph[node]:
            if distances[node] + weight < distances[neighbor]:
                distances[neighbor] = distances[node] + weight
                heapq.heappush(pq, (distances[neighbor], neighbor))
    return distances`}</pre>
        </div>

        {/* C */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginTop:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`void dijkstra(int graph[V][V], int start) {
    int dist[V];
    bool visited[V] = {false};
    for (int i=0;i<V;i++) dist[i]=INT_MAX;
    dist[start]=0;
    for (int count=0; count<V-1; count++) {
        int u = minDistance(dist, visited);
        visited[u]=true;
        for (int v=0; v<V; v++)
            if (!visited[v] && graph[u][v] && dist[u]+graph[u][v]<dist[v])
                dist[v]=dist[u]+graph[u][v];
    }
}`}</pre>
        </div>

        {/* Java */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginTop:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`void dijkstra(int[][] graph, int start) {
    int V = graph.length;
    int[] dist = new int[V];
    boolean[] visited = new boolean[V];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[start] = 0;

    for (int i=0; i<V-1; i++) {
        int u = minDistance(dist, visited);
        visited[u] = true;
        for (int v=0; v<V; v++)
            if (!visited[v] && graph[u][v]!=0 && dist[u]+graph[u][v]<dist[v])
                dist[v] = dist[u]+graph[u][v];
    }
}`}</pre>
        </div>
      </div>
    </div>
  );
};

export default DijkstraVisualizer;
