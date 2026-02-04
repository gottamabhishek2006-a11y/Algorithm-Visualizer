import React, { useState } from "react";

const pseudocode = [
  "insert(value, pos): create new node, adjust next pointers, maintain circularity",
  "delete(pos): remove node, adjust next pointers, maintain circularity",
  "traverse(): visit each node until back to head"
];

interface Step {
  list: number[];
  operation: string;
}

const codes = {
  javascript: `class Node {
  constructor(value) { this.value = value; this.next = null; }
}

class CircularLinkedList {
  constructor() { this.head = null; }

  insert(value, pos) {
    const node = new Node(value);
    if (!this.head) { node.next = node; this.head = node; return; }

    if (pos === 0) {
      let tail = this.head;
      while (tail.next !== this.head) tail = tail.next;
      node.next = this.head;
      tail.next = node;
      this.head = node;
      return;
    }

    let curr = this.head, i = 0;
    while (curr.next !== this.head && i < pos-1) { curr = curr.next; i++; }
    node.next = curr.next;
    curr.next = node;
  }

  delete(pos) {
    if (!this.head) return null;
    let curr = this.head;

    if (pos === 0) {
      if (curr.next === this.head) { this.head = null; return curr.value; }
      let tail = this.head;
      while (tail.next !== this.head) tail = tail.next;
      this.head = curr.next;
      tail.next = this.head;
      return curr.value;
    }

    let prev = null, i = 0;
    while (curr.next !== this.head && i < pos) { prev = curr; curr = curr.next; i++; }
    if (!prev) return null;
    prev.next = curr.next;
    return curr.value;
  }
}`,

  python: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class CircularLinkedList:
    def __init__(self):
        self.head = None

    def insert(self, value, pos):
        node = Node(value)
        if not self.head:
            node.next = node
            self.head = node
            return
        if pos == 0:
            tail = self.head
            while tail.next != self.head: tail = tail.next
            node.next = self.head
            tail.next = node
            self.head = node
            return
        curr = self.head
        i = 0
        while curr.next != self.head and i < pos-1: curr = curr.next; i += 1
        node.next = curr.next
        curr.next = node

    def delete(self, pos):
        if not self.head: return None
        curr = self.head
        if pos == 0:
            if curr.next == self.head: self.head = None; return curr.value
            tail = self.head
            while tail.next != self.head: tail = tail.next
            self.head = curr.next
            tail.next = self.head
            return curr.value
        prev = None; i=0
        while curr.next != self.head and i<pos: prev=curr; curr=curr.next; i+=1
        if not prev: return None
        prev.next = curr.next
        return curr.value`,

  c: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int value;
    struct Node* next;
} Node;

Node* head = NULL;

void insert(int value, int pos) {
    Node* node = (Node*)malloc(sizeof(Node));
    node->value=value; node->next=NULL;
    if(!head){ node->next=node; head=node; return; }
    if(pos==0){
        Node* tail=head;
        while(tail->next!=head) tail=tail->next;
        node->next=head;
        tail->next=node;
        head=node;
        return;
    }
    Node* curr=head;
    int i=0;
    while(curr->next!=head && i<pos-1){ curr=curr->next; i++; }
    node->next=curr->next;
    curr->next=node;
}

int deleteNode(int pos){
    if(!head) return -1;
    Node* curr=head;
    if(pos==0){
        if(curr->next==head){ head=NULL; int val=curr->value; free(curr); return val; }
        Node* tail=head;
        while(tail->next!=head) tail=tail->next;
        head=curr->next;
        tail->next=head;
        int val=curr->value; free(curr); return val;
    }
    Node* prev=NULL; int i=0;
    while(curr->next!=head && i<pos){ prev=curr; curr=curr->next; i++; }
    if(!prev) return -1;
    prev->next=curr->next;
    int val=curr->value; free(curr); return val;
}`,

  java: `class Node {
    int value;
    Node next;
    Node(int val){ value=val; next=null; }
}

class CircularLinkedList {
    Node head;

    public void insert(int value, int pos){
        Node node = new Node(value);
        if(head==null){ node.next=node; head=node; return; }
        if(pos==0){
            Node tail=head;
            while(tail.next!=head) tail=tail.next;
            node.next=head;
            tail.next=node;
            head=node;
            return;
        }
        Node curr=head; int i=0;
        while(curr.next!=head && i<pos-1){ curr=curr.next; i++; }
        node.next=curr.next;
        curr.next=node;
    }

    public int delete(int pos){
        if(head==null) return -1;
        Node curr=head;
        if(pos==0){
            if(curr.next==head){ head=null; return curr.value; }
            Node tail=head;
            while(tail.next!=head) tail=tail.next;
            head=curr.next;
            tail.next=head;
            return curr.value;
        }
        Node prev=null; int i=0;
        while(curr.next!=head && i<pos){ prev=curr; curr=curr.next; i++; }
        if(prev==null) return -1;
        prev.next=curr.next;
        return curr.value;
    }
}`
};

const CircularLinkedListVisualizer: React.FC = () => {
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
        <h2 style={{ color: "#b45309" }}>Circular Linked List Visualizer</h2>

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

        <p style={{ marginTop: "20px", fontWeight: "bold" }}>Current List: {list.join(" → ")} → Head</p>

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Insert at position:</b> O(n) — traverse to position</p>
          <p><b>Delete at position:</b> O(n) — traverse to position</p>
          <p><b>Traverse:</b> O(n)</p>
          <p><b>Space Complexity:</b> O(n)</p>
        </div>
      </div>

      {/* Middle Panel */}
      <div style={{ flex: 2, display: "flex", alignItems: "center", gap: "20px", padding: "20px", background: "#dbeafe", overflowX: "auto" }}>
        {list.map((val, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "60px", height: "60px", background: "#3b82f6", color: "white", display: "flex", justifyContent: "center", alignItems: "center", borderRadius: "6px" }}>{val}</div>
            <span style={{ fontWeight: "bold" }}>→</span>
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

export default CircularLinkedListVisualizer;
