import React, { useState, useEffect } from "react";

const pseudocode = [
  "POSTORDER(node):",
  "   if node is null:",
  "       return",
  "   POSTORDER(node.left)",
  "   POSTORDER(node.right)",
  "   visit(node)"
];

interface Step {
  visited: number[];
  current?: number;
  operation?: string;
}

interface TreeNode {
  id: number;
  left?: TreeNode;
  right?: TreeNode;
}

const PostorderTraversalVisualizer: React.FC = () => {
  const [nodeCount, setNodeCount] = useState(7);
  const [edgesInput, setEdgesInput] = useState("0-1L,0-2R,1-3L,1-4R,2-5L,2-6R");
  const [root, setRoot] = useState<TreeNode | null>(null);
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<number[]>([]);

  const buildTree = () => {
    const nodes: Record<number, TreeNode> = {};
    for (let i = 0; i < nodeCount; i++) nodes[i] = { id: i };
    const root = nodes[0];
    edgesInput.split(",").map(e => e.trim()).forEach(edge => {
      const [p, c] = edge.split("-");
      const parent = Number(p);
      const child = Number(c.slice(0, -1));
      const dir = c.slice(-1);
      if (dir === "L") nodes[parent].left = nodes[child];
      else nodes[parent].right = nodes[child];
    });
    setRoot(root);
  };

  const postorderSteps = (node: TreeNode | undefined | null, visited: number[], s: Step[]) => {
    if (!node) return;
    s.push({ visited: [...visited], current: node.id, operation: `Go left from ${node.id}` });
    postorderSteps(node.left, visited, s);
    s.push({ visited: [...visited], current: node.id, operation: `Go right from ${node.id}` });
    postorderSteps(node.right, visited, s);
    visited.push(node.id);
    s.push({ visited: [...visited], current: node.id, operation: `Visit node ${node.id}` });
  };

  const generateSteps = () => {
    buildTree();
    const s: Step[] = [];
    const visited: number[] = [];
    postorderSteps(root, visited, s);
    setSteps(s);
    setStep(0);
    setResult(visited);
  };

  const runTraversal = () => {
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

  const positions: Record<number, { x: number; y: number }> = {};
  const assignPositions = (node: TreeNode | undefined, depth: number, x: number, offset: number) => {
    if (!node) return;
    positions[node.id] = { x, y: depth * 100 + 50 };
    assignPositions(node.left, depth + 1, x - offset, offset / 2);
    assignPositions(node.right, depth + 1, x + offset, offset / 2);
  };
  if (root) assignPositions(root, 0, 400, 200);

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      {/* Left Panel */}
      <div style={{ flex: 1, padding: "20px", background: "#ecfccb", overflowY: "auto" }}>
        <h2 style={{ color: "#365314" }}>Postorder Traversal Visualizer</h2>
        <input type="number" value={nodeCount} onChange={e => setNodeCount(Number(e.target.value))} placeholder="Node Count" style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #84cc16" }} />
        <input type="text" value={edgesInput} onChange={e => setEdgesInput(e.target.value)} placeholder="Edges (parent-childDirection)" style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #84cc16" }} />
        <button onClick={runTraversal} style={{ width: "48%", padding: "10px", marginRight: "4%", borderRadius: "10px", border: "none", background: "#65a30d", color: "white", fontWeight: "bold" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "10px", borderRadius: "10px", border: "none", background: "#34d399", color: "white", fontWeight: "bold" }}>Next Step</button>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {pseudocode.map((line, i) => (
          <pre key={i} style={{ background: i === step % pseudocode.length ? "#d9f99d" : "transparent", padding: "2px 5px" }}>{line}</pre>
        ))}

        {result.length > 0 && <p style={{ marginTop: "20px", fontWeight: "bold" }}>Postorder Order: {result.join(" → ")}</p>}

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Time:</b> O(n)</p>
          <p><b>Space:</b> O(h) (h = height of tree)</p>
        </div>
      </div>

      {/* Middle Panel */}
      <div style={{ flex: 2, position: "relative", background: "#e0f2fe" }}>
        <svg width="100%" height="100%">
          {root && Object.keys(positions).map(u => {
            const node = Number(u);
            const posU = positions[node];
            const n = steps[step]?.current === node;
            const visited = steps[step]?.visited.includes(node) || false;
            return (
              <g key={u}>
                <circle cx={posU.x} cy={posU.y} r={25} fill={n ? "#f87171" : visited ? "#34d399" : "#3b82f6"} />
                <text x={posU.x} y={posU.y + 5} textAnchor="middle" fill="white" fontWeight="bold">{node}</text>
              </g>
            );
          })}

          {root && edgesInput.split(",").map(e => {
            const [p, c] = e.split("-");
            const parent = Number(p);
            const child = Number(c.slice(0, -1));
            const posP = positions[parent];
            const posC = positions[child];
            return <line key={`${parent}-${child}`} x1={posP.x} y1={posP.y} x2={posC.x} y2={posC.y} stroke="#000" strokeWidth={2} />;
          })}
        </svg>
        <div style={{ position: "absolute", bottom: "10px", width: "100%", textAlign: "center", fontWeight: "bold", fontSize: "16px", color: "#14532d" }}>
          {steps[step]?.operation || ""}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ flex: 1, padding: "20px", background: "#ecfccb", overflowY: "auto" }}>
        <h3>Code Implementations</h3>

        {/* JavaScript */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", marginBottom: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#84cc16" }}>JavaScript</h4>
          <pre>{`function postorder(node) {
  if (!node) return;
  postorder(node.left);
  postorder(node.right);
  console.log(node.val);
}`}</pre>
        </div>

        {/* Python */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", marginBottom: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#84cc16" }}>Python</h4>
          <pre>{`def postorder(node):
    if node is None:
        return
    postorder(node.left)
    postorder(node.right)
    print(node.val)`}</pre>
        </div>

        {/* C */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", marginBottom: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#84cc16" }}>C</h4>
          <pre>{`void postorder(struct Node* node) {
    if(node == NULL) return;
    postorder(node->left);
    postorder(node->right);
    printf("%d ", node->val);
}`}</pre>
        </div>

        {/* Java */}
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#84cc16" }}>Java</h4>
          <pre>{`void postorder(Node node) {
    if(node == null) return;
    postorder(node.left);
    postorder(node.right);
    System.out.print(node.val + " ");
}`}</pre>
        </div>
      </div>
    </div>
  );
};

export default PostorderTraversalVisualizer;
