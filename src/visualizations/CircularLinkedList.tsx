import React, { useState } from "react";

const pseudocode = [
  "insert(value): create new node, add to end, point last node to head",
  "delete(value): find node, remove from list, update last node to head",
  "traverse(): visit each node"
];

interface Step {
  list: number[];
  operation: string;
}

const CircularLinkedListVisualizer: React.FC = () => {
  const [input, setInput] = useState("");
  const [list, setList] = useState<number[]>([]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);

  const insertNode = () => {
    const num = parseInt(input);
    if (!isNaN(num)) {
      const newList = [...list, num];
      setList(newList);
      const newStep = { list: newList, operation: `Insert ${num}` };
      setSteps([...steps, newStep]);
      setStep(steps.length);
      setInput("");
    }
  };

  const deleteNode = () => {
    if (list.length === 0) return;
    const newList = [...list];
    const removed = newList.pop()!;
    setList(newList);
    const newStep = { list: newList, operation: `Delete ${removed}` };
    setSteps([...steps, newStep]);
    setStep(steps.length);
  };

  const nextStep = () => {
    setStep(prev => Math.min(prev + 1, steps.length - 1));
    setList(steps[Math.min(step + 1, steps.length - 1)]?.list || list);
  };

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      
      {/* Left: Controls & Pseudocode */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Circular Linked List Visualizer</h2>

        <input
          type="number"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter node value"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }}
        />

        <button onClick={insertNode} style={{ width: "48%", padding: "10px", marginRight: "4%", background: "#f59e0b", color: "white", borderRadius: "8px" }}>Insert</button>
        <button onClick={deleteNode} style={{ width: "48%", padding: "10px", background: "#ef4444", color: "white", borderRadius: "8px" }}>Delete</button>
        <button onClick={nextStep} style={{ width: "100%", padding: "10px", marginTop: "10px", background: "#34d399", color: "white", borderRadius: "8px" }}>Next Step</button>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {pseudocode.map((line, i) => (
          <pre key={i} style={{ background: steps[step]?.operation.toLowerCase().includes(line.split(":")[0]) ? "#fde68a" : "transparent", padding: "2px 5px" }}>
            {i + 1}: {line}
          </pre>
        ))}

        <p style={{ marginTop: "20px", fontWeight: "bold" }}>Current List: {list.join(" → ")}{list.length > 1 ? " → Head" : ""}</p>

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Insert:</b> O(1) at end</p>
          <p><b>Delete:</b> O(1) at end</p>
          <p><b>Traverse:</b> O(n)</p>
          <p><b>Space:</b> O(n)</p>
        </div>
      </div>

      {/* Middle: Visualization */}
      <div style={{ flex: 2, display: "flex", alignItems: "center", gap: "20px", padding: "20px", background: "#dbeafe", overflowX: "auto", position: "relative" }}>
        {list.map((val, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "5px", position: "relative" }}>
            <div style={{ width: "60px", height: "60px", background: "#3b82f6", color: "white", display: "flex", justifyContent: "center", alignItems: "center", borderRadius: "6px" }}>
              {val}
            </div>
            {i < list.length - 1 && <span style={{ fontWeight: "bold" }}>→</span>}
          </div>
        ))}

        {/* Arrow from last to first */}
        {list.length > 1 && (
          <svg style={{ position: "absolute", top: 30, left: 20, width: "100%", height: "100%" }}>
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
              </marker>
            </defs>
            <line
              x1={60 * (list.length)} // approximate last node center
              y1={30}
              x2={30} // approximate first node center
              y2={30}
              stroke="#ef4444"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
          </svg>
        )}

        <div style={{ fontWeight: "bold", color: "#78350f", marginLeft: "10px" }}>{steps[step]?.operation || ""}</div>
      </div>

      {/* Right: Code Blocks */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>

        {["JavaScript", "Python", "C", "Java"].map((lang) => (
          <div key={lang} style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
            <h4 style={{ color: "#fbbf24" }}>{lang}</h4>
            <pre>
              {lang === "JavaScript" && `class Node {
  constructor(value) { this.value = value; this.next = null; }
}

class CircularLinkedList {
  constructor() { this.head = null; }
  insert(value) {
    const node = new Node(value);
    if (!this.head) { this.head = node; node.next = this.head; }
    else {
      let curr = this.head;
      while(curr.next !== this.head) curr = curr.next;
      curr.next = node;
      node.next = this.head;
    }
  }
  delete() {
    if (!this.head) return null;
    if (this.head.next === this.head) { const val = this.head.value; this.head = null; return val; }
    let curr = this.head;
    while(curr.next.next !== this.head) curr = curr.next;
    const val = curr.next.value;
    curr.next = this.head;
    return val;
  }
}`}
              {lang === "Python" && `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class CircularLinkedList:
    def __init__(self):
        self.head = None

    def insert(self, value):
        node = Node(value)
        if not self.head: 
            self.head = node
            node.next = self.head
            return
        curr = self.head
        while curr.next != self.head: curr = curr.next
        curr.next = node
        node.next = self.head

    def delete(self):
        if not self.head: return None
        if self.head.next == self.head:
            val = self.head.value
            self.head = None
            return val
        curr = self.head
        while curr.next.next != self.head: curr = curr.next
        val = curr.next.value
        curr.next = self.head
        return val`}
              {lang === "C" && `#include <stdio.h>
#include <stdlib.h>

struct Node {
  int value;
  struct Node* next;
};

struct CircularLinkedList {
  struct Node* head;
};

struct Node* createNode(int value) {
  struct Node* node = (struct Node*)malloc(sizeof(struct Node));
  node->value = value;
  node->next = NULL;
  return node;
}

void insert(struct CircularLinkedList* list, int value) {
  struct Node* node = createNode(value);
  if (!list->head) { list->head = node; node->next = list->head; return; }
  struct Node* curr = list->head;
  while(curr->next != list->head) curr = curr->next;
  curr->next = node;
  node->next = list->head;
}

int delete(struct CircularLinkedList* list) {
  if (!list->head) return -1;
  if (list->head->next == list->head) { int val = list->head->value; free(list->head); list->head = NULL; return val; }
  struct Node* curr = list->head;
  while(curr->next->next != list->head) curr = curr->next;
  int val = curr->next->value;
  free(curr->next);
  curr->next = list->head;
  return val;
}`}
              {lang === "Java" && `class Node {
  int value;
  Node next;
  Node(int value) { this.value = value; this.next = null; }
}

class CircularLinkedList {
  Node head;
  void insert(int value) {
    Node node = new Node(value);
    if (head == null) { head = node; node.next = head; return; }
    Node curr = head;
    while(curr.next != head) curr = curr.next;
    curr.next = node;
    node.next = head;
  }
  int delete() {
    if (head == null) return -1;
    if (head.next == head) { int val = head.value; head = null; return val; }
    Node curr = head;
    while(curr.next.next != head) curr = curr.next;
    int val = curr.next.value;
    curr.next = head;
    return val;
  }
}`}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CircularLinkedListVisualizer;
