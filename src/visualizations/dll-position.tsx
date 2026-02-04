import React, { useState } from "react";

const pseudocode = [
  "insert(value, pos): create new node, adjust prev & next pointers",
  "delete(pos): remove node, adjust prev & next pointers",
  "traverse(): visit each node"
];

interface Step {
  list: number[];
  operation: string;
}

const codes = {
  javascript: `class Node {
  constructor(value) { this.value = value; this.prev = null; this.next = null; }
}

class DoublyLinkedList {
  constructor() { this.head = null; }

  insert(value, pos) {
    const node = new Node(value);
    if (pos === 0) {
      node.next = this.head;
      if (this.head) this.head.prev = node;
      this.head = node;
      return;
    }
    let curr = this.head, i = 0;
    while (curr && i < pos) { curr = curr.next; i++; }
    const prev = curr ? curr.prev : null;
    if (prev) prev.next = node;
    node.prev = prev;
    node.next = curr;
    if (curr) curr.prev = node;
  }

  delete(pos) {
    if (!this.head) return null;
    let curr = this.head, i = 0;
    if (pos === 0) {
      this.head = this.head.next;
      if (this.head) this.head.prev = null;
      return curr.value;
    }
    while (curr && i < pos) { curr = curr.next; i++; }
    if (!curr) return null;
    if (curr.prev) curr.prev.next = curr.next;
    if (curr.next) curr.next.prev = curr.prev;
    return curr.value;
  }
}`,

  python: `class Node:
    def __init__(self, value):
        self.value = value
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None

    def insert(self, value, pos):
        node = Node(value)
        if pos == 0:
            node.next = self.head
            if self.head: self.head.prev = node
            self.head = node
            return
        curr = self.head
        i = 0
        while curr and i < pos: curr = curr.next; i += 1
        prev = curr.prev if curr else None
        if prev: prev.next = node
        node.prev = prev
        node.next = curr
        if curr: curr.prev = node

    def delete(self, pos):
        if not self.head: return None
        curr = self.head
        if pos == 0:
            self.head = self.head.next
            if self.head: self.head.prev = None
            return curr.value
        i = 0
        while curr and i < pos: curr = curr.next; i += 1
        if not curr: return None
        if curr.prev: curr.prev.next = curr.next
        if curr.next: curr.next.prev = curr.prev
        return curr.value`,

  c: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int value;
    struct Node* prev;
    struct Node* next;
} Node;

Node* head = NULL;

void insert(int value, int pos) {
    Node* node = (Node*)malloc(sizeof(Node));
    node->value = value; node->prev = NULL; node->next = NULL;
    if (pos == 0) {
        node->next = head;
        if(head) head->prev = node;
        head = node;
        return;
    }
    Node* curr = head;
    int i = 0;
    while(curr && i < pos){ curr = curr->next; i++; }
    Node* prev = curr ? curr->prev : NULL;
    if(prev) prev->next = node;
    node->prev = prev;
    node->next = curr;
    if(curr) curr->prev = node;
}

int deleteNode(int pos) {
    if(!head) return -1;
    Node* curr = head;
    if(pos == 0){ head = head->next; if(head) head->prev = NULL; int val = curr->value; free(curr); return val; }
    int i=0;
    while(curr && i<pos){ curr=curr->next; i++; }
    if(!curr) return -1;
    if(curr->prev) curr->prev->next = curr->next;
    if(curr->next) curr->next->prev = curr->prev;
    int val = curr->value; free(curr); return val;
}`,

  java: `class Node {
    int value;
    Node prev, next;
    Node(int val) { value=val; prev=null; next=null; }
}

class DoublyLinkedList {
    Node head;
    public void insert(int value, int pos) {
        Node node = new Node(value);
        if(pos==0){ node.next=head; if(head!=null) head.prev=node; head=node; return; }
        Node curr=head; int i=0;
        while(curr!=null && i<pos){ curr=curr.next; i++; }
        Node prev = (curr!=null)?curr.prev:null;
        if(prev!=null) prev.next=node;
        node.prev=prev; node.next=curr;
        if(curr!=null) curr.prev=node;
    }

    public int delete(int pos){
        if(head==null) return -1;
        Node curr=head; int i=0;
        if(pos==0){ head=head.next; if(head!=null) head.prev=null; return curr.value; }
        while(curr!=null && i<pos){ curr=curr.next; i++; }
        if(curr==null) return -1;
        if(curr.prev!=null) curr.prev.next=curr.next;
        if(curr.next!=null) curr.next.prev=curr.prev;
        return curr.value;
    }
}`
};

const DoublyLinkedListVisualizer: React.FC = () => {
  const [input, setInput] = useState("");
  const [pos, setPos] = useState("");
  const [list, setList] = useState<number[]>([]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);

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
    setSteps([...steps, { list: newList, operation: `Insert ${num} at pos ${position}` }]);
    setStep(steps.length);
    setInput(""); setPos("");
  };

  const deleteNode = () => {
    const position = parseInt(pos);
    if (isNaN(position) || position < 0 || position >= list.length) {
      alert("Invalid position!");
      return;
    }
    const newList = [...list];
    const removed = newList.splice(position, 1)[0];
    setList(newList);
    setSteps([...steps, { list: newList, operation: `Delete ${removed} from pos ${position}` }]);
    setStep(steps.length);
    setPos("");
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

        <p style={{ marginTop: "20px", fontWeight: "bold" }}>Current List: {list.join(" ⇄ ")}</p>

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Insert at position:</b> O(n) — traverse to position</p>
          <p><b>Delete at position:</b> O(n) — traverse to position</p>
          <p><b>Traverse:</b> O(n)</p>
          <p><b>Space Complexity:</b> O(n) — one node per element</p>
        </div>
      </div>

      {/* Middle Panel */}
      <div style={{ flex: 2, display: "flex", alignItems: "center", gap: "20px", padding: "20px", background: "#dbeafe", overflowX: "auto" }}>
        {list.map((val, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "60px", height: "60px", background: "#3b82f6", color: "white", display: "flex", justifyContent: "center", alignItems: "center", borderRadius: "6px" }}>{val}</div>
            {i < list.length - 1 && <span style={{ fontWeight: "bold" }}>⇄</span>}
          </div>
        ))}
        <div style={{ fontWeight: "bold", color: "#78350f" }}>{steps[step]?.operation || ""}</div>
      </div>

      {/* Right Panel */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>
        {Object.entries(codes).map(([lang, code]) => (
          <div key={lang} style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom: "15px" }}>
            <h4 style={{ color: "#fbbf24", textTransform: "capitalize" }}>{lang}</h4>
            <pre>{code}</pre>
          </div>
        ))}
      </div>

    </div>
  );
};

export default DoublyLinkedListVisualizer;
