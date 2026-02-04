import React, { useState } from "react";

interface AVLNode {
  id: number;
  left?: AVLNode;
  right?: AVLNode;
  height: number;
}

interface Step {
  visited: number[];
  current?: number;
  operation?: string;
  pseudoLine?: number;
}

const pseudocode = [
  "INSERT(node, key):",
  "  if node is null: return new node",
  "  if key < node.id: node.left = INSERT(node.left, key)",
  "  else if key > node.id: node.right = INSERT(node.right, key)",
  "  update node.height",
  "  balance = height(node.left) - height(node.right)",
  "  if balance > 1 and key < node.left.id: rightRotate(node)",
  "  if balance < -1 and key > node.right.id: leftRotate(node)",
  "  if balance > 1 and key > node.left.id: leftRotate(node.left) -> rightRotate(node)",
  "  if balance < -1 and key < node.right.id: rightRotate(node.right) -> leftRotate(node)",
  "  return node",
  "",
  "DELETE(node, key):",
  "  if node is null: return null",
  "  if key < node.id: node.left = DELETE(node.left, key)",
  "  else if key > node.id: node.right = DELETE(node.right, key)",
  "  else:",
  "     if node has <=1 child: replace node",
  "     else: replace node with inorder successor",
  "  update node.height",
  "  balance = height(node.left) - height(node.right)",
  "  rotate if needed",
  "  return node",
];

const AVLVisualizer: React.FC = () => {
  const [root, setRoot] = useState<AVLNode | undefined>(undefined);
  const [values, setValues] = useState<number[]>([30, 20, 40, 10, 25, 35, 50]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<number[]>([]);
  const [deleteValue, setDeleteValue] = useState<number | "">("");

  const height = (node?: AVLNode) => node ? node.height : 0;
  const getBalance = (node?: AVLNode) => node ? height(node.left) - height(node.right) : 0;

  const rightRotate = (y: AVLNode): AVLNode => {
    const x = y.left!;
    const T2 = x.right;
    x.right = y;
    y.left = T2;
    y.height = Math.max(height(y.left), height(y.right)) + 1;
    x.height = Math.max(height(x.left), height(x.right)) + 1;
    return x;
  };

  const leftRotate = (x: AVLNode): AVLNode => {
    const y = x.right!;
    const T2 = y.left;
    y.left = x;
    x.right = T2;
    x.height = Math.max(height(x.left), height(x.right)) + 1;
    y.height = Math.max(height(y.left), height(y.right)) + 1;
    return y;
  };

  const insertNode = (node: AVLNode | undefined, key: number, s: Step[], visited: number[]): AVLNode => {
    let pseudoLine = 0;
    if (!node) {
      visited.push(key);
      s.push({ visited: [...visited], current: key, operation: `Insert ${key}`, pseudoLine: 1 });
      return { id: key, height: 1 };
    }
    if (key < node.id) { pseudoLine = 2; node.left = insertNode(node.left, key, s, visited); }
    else if (key > node.id) { pseudoLine = 3; node.right = insertNode(node.right, key, s, visited); }
    else return node;

    node.height = 1 + Math.max(height(node.left), height(node.right));
    const balance = getBalance(node);

    if (balance > 1 && key < node.left!.id) { pseudoLine = 6; return rightRotate(node); }
    if (balance < -1 && key > node.right!.id) { pseudoLine = 7; return leftRotate(node); }
    if (balance > 1 && key > node.left!.id) { pseudoLine = 8; node.left = leftRotate(node.left!); return rightRotate(node); }
    if (balance < -1 && key < node.right!.id) { pseudoLine = 9; node.right = rightRotate(node.right!); return leftRotate(node); }

    s.push({ visited: [...visited], current: node.id, operation: `Balance node ${node.id}`, pseudoLine });
    return node;
  };

  const minValueNode = (node: AVLNode): AVLNode => {
    let current = node;
    while (current.left) current = current.left;
    return current;
  };

  const deleteNode = (node: AVLNode | undefined, key: number, s: Step[], visited: number[]): AVLNode | undefined => {
    let pseudoLine = 12;
    if (!node) return undefined;
    if (key < node.id) { pseudoLine = 13; node.left = deleteNode(node.left, key, s, visited); }
    else if (key > node.id) { pseudoLine = 14; node.right = deleteNode(node.right, key, s, visited); }
    else {
      pseudoLine = 16;
      s.push({ visited: [...visited], current: node.id, operation: `Delete node ${node.id}`, pseudoLine });
      if (!node.left || !node.right) return node.left || node.right;
      const temp = minValueNode(node.right!);
      node.id = temp.id;
      node.right = deleteNode(node.right, temp.id, s, visited);
    }

    node.height = 1 + Math.max(height(node.left), height(node.right));
    const balance = getBalance(node);

    if (balance > 1 && getBalance(node.left) >= 0) return rightRotate(node);
    if (balance < -1 && getBalance(node.right) <= 0) return leftRotate(node);
    if (balance > 1 && getBalance(node.left) < 0) { node.left = leftRotate(node.left!); return rightRotate(node); }
    if (balance < -1 && getBalance(node.right) > 0) { node.right = rightRotate(node.right!); return leftRotate(node); }

    return node;
  };

  const inorderSteps = (node: AVLNode | undefined, visited: number[], s: Step[]) => {
    if (!node) return;
    s.push({ visited: [...visited], current: node.id, operation: `Go left from ${node.id}`, pseudoLine: 0 });
    inorderSteps(node.left, visited, s);
    visited.push(node.id);
    s.push({ visited: [...visited], current: node.id, operation: `Visit node ${node.id}`, pseudoLine: 0 });
    s.push({ visited: [...visited], current: node.id, operation: `Go right from ${node.id}`, pseudoLine: 0 });
    inorderSteps(node.right, visited, s);
  };

  const buildAVLTree = () => {
    const s: Step[] = [];
    const visited: number[] = [];
    let r: AVLNode | undefined = undefined;
    for (let val of values) r = insertNode(r, val, s, visited);
    setRoot(r);
    const visitSteps: Step[] = [];
    inorderSteps(r, [], visitSteps);
    setSteps([...s, ...visitSteps]);
    setStep(0);
    setResult(visited);
  };

  const runTraversal = () => buildAVLTree();
  const nextStep = () => setStep(prev => Math.min(prev + 1, steps.length - 1));

  const handleDelete = () => {
    if (deleteValue === "") return;
    const s: Step[] = [];
    const visited: number[] = [];
    const newRoot = deleteNode(root, Number(deleteValue), s, visited);
    setRoot(newRoot);
    const visitSteps: Step[] = [];
    inorderSteps(newRoot, [], visitSteps);
    setSteps([...s, ...visitSteps]);
    setStep(0);
    setResult(visited);
    setDeleteValue("");
  };

  // Assign positions for visualization
  const positions: Record<number, { x: number; y: number }> = {};
  const assignPositions = (node: AVLNode | undefined, depth: number, x: number, offset: number) => {
    if (!node) return;
    positions[node.id] = { x, y: depth * 100 + 50 };
    assignPositions(node.left, depth + 1, x - offset, offset / 2);
    assignPositions(node.right, depth + 1, x + offset, offset / 2);
  };
  if (root) assignPositions(root, 0, 400, 200);

  const findNode = (node: AVLNode | undefined, id: number): AVLNode | undefined => {
    if (!node) return undefined;
    if (node.id === id) return node;
    return findNode(node.left, id) || findNode(node.right, id);
  };

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      {/* Left Panel */}
      <div style={{ flex: 1, padding: "20px", background: "#ecfccb", overflowY: "auto" }}>
        <h2 style={{ color: "#365314" }}>AVL Tree Visualizer</h2>
        <input
          type="text"
          value={values.join(",")}
          onChange={e => setValues(e.target.value.split(",").map(Number))}
          placeholder="Node Values"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #84cc16" }}
        />
        <input
          type="number"
          value={deleteValue}
          onChange={e => setDeleteValue(e.target.value === "" ? "" : Number(e.target.value))}
          placeholder="Value to Delete"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "10px", border: "2px solid #f87171" }}
        />
        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <button onClick={runTraversal} style={{ flex: 1, padding: "10px", borderRadius: "10px", border: "none", background: "#65a30d", color: "white", fontWeight: "bold" }}>Run</button>
          <button onClick={nextStep} style={{ flex: 1, padding: "10px", borderRadius: "10px", border: "none", background: "#34d399", color: "white", fontWeight: "bold" }}>Next Step</button>
          <button onClick={handleDelete} style={{ flex: 1, padding: "10px", borderRadius: "10px", border: "none", background: "#ef4444", color: "white", fontWeight: "bold" }}>Delete Node</button>
        </div>

        <h3>Pseudocode</h3>
        {pseudocode.map((line, i) => (
          <pre key={i} style={{ background: steps[step]?.pseudoLine === i ? "#d9f99d" : "transparent", margin: 0, padding: "2px 5px" }}>{line}</pre>
        ))}

        {result.length > 0 && <p style={{ marginTop: "20px", fontWeight: "bold" }}>Traversal Order: {result.join(" → ")}</p>}

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Time:</b> O(n log n)</p>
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

          {root && Object.keys(positions).map(u => {
            const node = findNode(root, Number(u));
            if (!node) return null;
            const edges: Array<[number, number]> = [];
            if (node.left) edges.push([node.left.id, node.id]);
            if (node.right) edges.push([node.right.id, node.id]);
            return edges.map(([child, parent]) => {
              const posP = positions[parent];
              const posC = positions[child];
              return <line key={`${parent}-${child}`} x1={posP.x} y1={posP.y} x2={posC.x} y2={posC.y} stroke="#000" strokeWidth={2} />;
            });
          })}
        </svg>
        <div style={{ position: "absolute", bottom: "10px", width: "100%", textAlign: "center", fontWeight: "bold", fontSize: "16px", color: "#14532d" }}>
          {steps[step]?.operation || ""}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ flex: 1, padding: "20px", background: "#ecfccb", overflowY: "auto" }}>
        <h3>Code Implementations</h3>

        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", marginBottom: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#84cc16" }}>JavaScript</h4>
          <pre>{`function insertAVL(node, key) {
  if(!node) return {id: key, height:1};
  if(key < node.id) node.left = insertAVL(node.left, key);
  else if(key > node.id) node.right = insertAVL(node.right, key);
  node.height = 1 + Math.max(height(node.left), height(node.right));
  // balancing logic
  return node;
}
function deleteAVL(node, key) {
  if(!node) return null;
  if(key < node.id) node.left = deleteAVL(node.left, key);
  else if(key > node.id) node.right = deleteAVL(node.right, key);
  // balancing logic
  return node;
}`}</pre>
        </div>

        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#84cc16" }}>Python</h4>
          <pre>{`def insertAVL(node, key):
    if not node: return Node(key)
    if key < node.id: node.left = insertAVL(node.left, key)
    elif key > node.id: node.right = insertAVL(node.right, key)
    # update height & balance
    return node

def deleteAVL(node, key):
    if not node: return None
    if key < node.id: node.left = deleteAVL(node.left, key)
    elif key > node.id: node.right = deleteAVL(node.right, key)
    # update height & balance
    return node`}</pre>
        </div>

        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#84cc16" }}>C</h4>
          <pre>{`struct Node* insertAVL(struct Node* node, int key) {
    if(node == NULL) return newNode(key);
    if(key < node->id) node->left = insertAVL(node->left, key);
    else if(key > node->id) node->right = insertAVL(node->right, key);
    // update height & balance
    return node;
}
struct Node* deleteAVL(struct Node* node, int key) {
    if(node == NULL) return NULL;
    if(key < node->id) node->left = deleteAVL(node->left, key);
    else if(key > node->id) node->right = deleteAVL(node->right, key);
    // update height & balance
    return node;
}`}</pre>
        </div>

        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#84cc16" }}>Java</h4>
          <pre>{`Node insertAVL(Node node, int key) {
    if(node == null) return new Node(key);
    if(key < node.id) node.left = insertAVL(node.left, key);
    else if(key > node.id) node.right = insertAVL(node.right, key);
    // update height & balance
    return node;
}
Node deleteAVL(Node node, int key) {
    if(node == null) return null;
    if(key < node.id) node.left = deleteAVL(node.left, key);
    else if(key > node.id) node.right = deleteAVL(node.right, key);
    // update height & balance
    return node;
}`}</pre>
        </div>

      </div>
    </div>
  );
};

export default AVLVisualizer; 