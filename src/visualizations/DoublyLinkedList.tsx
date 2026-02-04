import React, { useState } from "react";

const pseudocode = [
  "insert(value): create new node, add to end",
  "delete(value): remove node from end",
  "traverse(): visit each node"
];

interface Step {
  list: number[];
  operation: string;
}

const DoublyLinkedListVisualizer: React.FC = () => {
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
      {/* Left Panel */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Doubly Linked List Visualizer</h2>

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

        <p style={{ marginTop: "20px", fontWeight: "bold" }}>Current List: {list.join(" ⇄ ")}</p>

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Insert:</b> O(1) at end</p>
          <p><b>Delete:</b> O(1) at end</p>
          <p><b>Traverse:</b> O(n)</p>
          <p><b>Space:</b> O(n)</p>
        </div>
      </div>

      {/* Middle Panel */}
      <div style={{ flex: 2, display: "flex", alignItems: "center", gap: "20px", padding: "20px", background: "#dbeafe", overflowX: "auto" }}>
        {list.map((val, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "60px", height: "60px", background: "#3b82f6", color: "white", display: "flex", justifyContent: "center", alignItems: "center", borderRadius: "6px" }}>
              {val}
            </div>
            {i < list.length - 1 && <span style={{ fontWeight: "bold" }}>⇄</span>}
          </div>
        ))}
        <div style={{ fontWeight: "bold", color: "#78350f" }}>{steps[step]?.operation || ""}</div>
      </div>

      {/* Right Panel */}
      <div style={{ flex: 1, padding: "20px", background: "#0f172a", overflowY: "auto", color: "#fef3c7" }}>
        <h3>Code Implementations</h3>

        <div style={{ background: "#1e293b", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`class Node {
  constructor(value) { this.value = value; this.next = null; this.prev = null; }
}

class DoublyLinkedList {
  constructor() { this.head = null; }
  insert(value) {
    const node = new Node(value);
    if (!this.head) this.head = node;
    else {
      let curr = this.head;
      while(curr.next) curr = curr.next;
      curr.next = node;
      node.prev = curr;
    }
  }
  delete() {
    if (!this.head) return null;
    if (!this.head.next) { const val = this.head.value; this.head = null; return val; }
    let curr = this.head;
    while(curr.next.next) curr = curr.next;
    const val = curr.next.value;
    curr.next = null;
    return val;
  }
}`}</pre>
        </div>

        <div style={{ background: "#1e293b", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`class Node:
    def __init__(self, value):
        self.value = value
        self.next = None
        self.prev = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None

    def insert(self, value):
        node = Node(value)
        if not self.head: self.head = node; return
        curr = self.head
        while curr.next: curr = curr.next
        curr.next = node
        node.prev = curr

    def delete(self):
        if not self.head: return None
        if not self.head.next: val = self.head.value; self.head = None; return val
        curr = self.head
        while curr.next.next: curr = curr.next
        val = curr.next.value
        curr.next = None
        return val`}</pre>
        </div>

        <div style={{ background: "#1e293b", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`#include <stdio.h>
#include <stdlib.h>

struct Node {
  int value;
  struct Node* next;
  struct Node* prev;
};

struct DoublyLinkedList {
  struct Node* head;
};

struct Node* createNode(int value) {
  struct Node* node = (struct Node*)malloc(sizeof(struct Node));
  node->value = value;
  node->next = NULL;
  node->prev = NULL;
  return node;
}

void insert(struct DoublyLinkedList* list, int value) {
  struct Node* node = createNode(value);
  if (!list->head) list->head = node;
  else {
    struct Node* curr = list->head;
    while(curr->next) curr = curr->next;
    curr->next = node;
    node->prev = curr;
  }
}

int delete(struct DoublyLinkedList* list) {
  if (!list->head) return -1;
  if (!list->head->next) { int val = list->head->value; free(list->head); list->head = NULL; return val; }
  struct Node* curr = list->head;
  while(curr->next->next) curr = curr->next;
  int val = curr->next->value;
  free(curr->next);
  curr->next = NULL;
  return val;
}`}</pre>
        </div>

        <div style={{ background: "#1e293b", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`class Node {
  int value;
  Node next;
  Node prev;
  Node(int value) { this.value = value; this.next = null; this.prev = null; }
}

class DoublyLinkedList {
  Node head;
  void insert(int value) {
    Node node = new Node(value);
    if (head == null) head = node;
    else {
      Node curr = head;
      while(curr.next != null) curr = curr.next;
      curr.next = node;
      node.prev = curr;
    }
  }
  int delete() {
    if (head == null) return -1;
    if (head.next == null) { int val = head.value; head = null; return val; }
    Node curr = head;
    while(curr.next.next != null) curr = curr.next;
    int val = curr.next.value;
    curr.next = null;
    return val;
  }
}`}</pre>
        </div>
      </div>
    </div>
  );
};

export default DoublyLinkedListVisualizer;
