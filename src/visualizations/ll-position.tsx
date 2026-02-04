import React, { useState } from "react";

const pseudocode = [
  "insert(value, pos): create new node, insert at position",
  "delete(pos): remove node at position",
  "traverse(): visit each node"
];

interface Step {
  list: number[];
  operation: string;
}

const codes = {
  javascript: `class Node {
  constructor(value) { this.value = value; this.next = null; }
}

class LinkedList {
  constructor() { this.head = null; }

  insert(value, pos) {
    const node = new Node(value);
    if (pos === 0) { node.next = this.head; this.head = node; return; }
    let curr = this.head, prev = null, i = 0;
    while(curr && i < pos) { prev = curr; curr = curr.next; i++; }
    prev.next = node;
    node.next = curr;
  }

  delete(pos) {
    if (!this.head) return null;
    if (pos === 0) { let val = this.head.value; this.head = this.head.next; return val; }
    let curr = this.head, prev = null, i = 0;
    while(curr && i < pos) { prev = curr; curr = curr.next; i++; }
    if (!curr) return null;
    prev.next = curr.next;
    return curr.value;
  }
}`,
  python: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def insert(self, value, pos):
        node = Node(value)
        if pos == 0:
            node.next = self.head
            self.head = node
            return
        curr = self.head
        prev = None
        i = 0
        while curr and i < pos:
            prev = curr
            curr = curr.next
            i += 1
        prev.next = node
        node.next = curr

    def delete(self, pos):
        if not self.head:
            return None
        if pos == 0:
            val = self.head.value
            self.head = self.head.next
            return val
        curr = self.head
        prev = None
        i = 0
        while curr and i < pos:
            prev = curr
            curr = curr.next
            i += 1
        if not curr:
            return None
        prev.next = curr.next
        return curr.value`,
  cpp: `struct Node {
    int value;
    Node* next;
    Node(int val) : value(val), next(nullptr) {}
};

class LinkedList {
    Node* head;
public:
    LinkedList() : head(nullptr) {}

    void insert(int value, int pos) {
        Node* node = new Node(value);
        if(pos == 0) { node->next = head; head = node; return; }
        Node* curr = head;
        Node* prev = nullptr;
        int i = 0;
        while(curr && i < pos) { prev = curr; curr = curr->next; i++; }
        prev->next = node;
        node->next = curr;
    }

    int deleteNode(int pos) {
        if(!head) return -1;
        if(pos == 0) { int val = head->value; head = head->next; return val; }
        Node* curr = head;
        Node* prev = nullptr;
        int i = 0;
        while(curr && i < pos) { prev = curr; curr = curr->next; i++; }
        if(!curr) return -1;
        prev->next = curr->next;
        return curr->value;
    }
};`
};

const LinkedListVisualizer: React.FC = () => {
  const [input, setInput] = useState("");
  const [pos, setPos] = useState("");
  const [list, setList] = useState<number[]>([]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);

  // Insert node at specific position
  const insertNode = () => {
    const num = parseInt(input);
    const position = parseInt(pos);
    if (isNaN(num) || isNaN(position) || position < 0 || position > list.length) {
      alert("Invalid value or position!");
      return;
    }
    const newList = [...list];
    newList.splice(position, 0, num);
    setList(newList);
    const newStep = { list: newList, operation: `Insert ${num} at pos ${position}` };
    setSteps([...steps, newStep]);
    setStep(steps.length);
    setInput("");
    setPos("");
  };

  // Delete node at specific position
  const deleteNode = () => {
    const position = parseInt(pos);
    if (isNaN(position) || position < 0 || position >= list.length) {
      alert("Invalid position!");
      return;
    }
    const newList = [...list];
    const removed = newList.splice(position, 1)[0];
    setList(newList);
    const newStep = { list: newList, operation: `Delete ${removed} from pos ${position}` };
    setSteps([...steps, newStep]);
    setStep(steps.length);
    setPos("");
  };

  const nextStep = () => {
    setStep(prev => Math.min(prev + 1, steps.length - 1));
    setList(steps[Math.min(step + 1, steps.length - 1)]?.list || list);
  };

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      {/* Left: Controls & Pseudocode */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Linked List Visualizer</h2>
        <input type="number" value={input} onChange={e => setInput(e.target.value)} placeholder="Enter node value" style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }} />
        <input type="number" value={pos} onChange={e => setPos(e.target.value)} placeholder="Enter position" style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }} />
        <button onClick={insertNode} style={{ width: "48%", padding: "10px", marginRight: "4%", background: "#f59e0b", color: "white", borderRadius: "8px" }}>Insert</button>
        <button onClick={deleteNode} style={{ width: "48%", padding: "10px", background: "#ef4444", color: "white", borderRadius: "8px" }}>Delete</button>
        <button onClick={nextStep} style={{ width: "100%", padding: "10px", marginTop: "10px", background: "#34d399", color: "white", borderRadius: "8px" }}>Next Step</button>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {pseudocode.map((line, i) => (
          <pre key={i} style={{ background: steps[step]?.operation.toLowerCase().includes(line.split(":")[0]) ? "#fde68a" : "transparent", padding: "2px 5px" }}>
            {i + 1}: {line}
          </pre>
        ))}

        <p style={{ marginTop: "20px", fontWeight: "bold" }}>Current List: {list.join(" → ")}</p>

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Insert at pos:</b> O(n)</p>
          <p><b>Delete at pos:</b> O(n)</p>
          <p><b>Traverse:</b> O(n)</p>
          <p><b>Space:</b> O(n)</p>
        </div>
      </div>

      {/* Middle: Linked List Visualization */}
      <div style={{ flex: 2, display: "flex", alignItems: "center", gap: "20px", padding: "20px", background: "#dbeafe", overflowX: "auto" }}>
        {list.map((val, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "60px", height: "60px", background: "#3b82f6", color: "white", display: "flex", justifyContent: "center", alignItems: "center", borderRadius: "6px" }}>{val}</div>
            {i < list.length - 1 && <span style={{ fontWeight: "bold" }}>→</span>}
          </div>
        ))}
        <div style={{ fontWeight: "bold", color: "#78350f" }}>{steps[step]?.operation || ""}</div>
      </div>

      {/* Right: Code Implementations */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>
        {Object.entries(codes).map(([lang, code]) => (
          <div key={lang} style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"15px" }}>
            <h4 style={{ color: "#fbbf24", textTransform:"capitalize" }}>{lang}</h4>
            <pre>{code}</pre>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LinkedListVisualizer;
