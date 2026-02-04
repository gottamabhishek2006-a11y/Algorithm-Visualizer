import React, { useState } from "react";

// Pseudocode for Trie
const pseudocode = [
  "insert(word): traverse trie, add nodes",
  "search(word): traverse trie, check end",
  "delete(word): remove nodes if needed"
];

interface Step {
  trie: any;
  operation: string;
  word?: string;
  found?: boolean;
}

// Trie Node Class
class TrieNode {
  children: Record<string, TrieNode>;
  endOfWord: boolean;

  constructor() {
    this.children = {};
    this.endOfWord = false;
  }
}

// Main Visualizer Component
const TrieVisualizer: React.FC = () => {
  const [input, setInput] = useState("");
  const [trie] = useState(new TrieNode());
  const [steps, setSteps] = useState<Step[]>([]);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState("");

  // Helper functions
  const insertWord = (word: string) => {
    let node = trie;
    for (let ch of word) {
      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch];
    }
    node.endOfWord = true;
    const newStep = { trie: structuredClone(trie), operation: "Insert", word };
    setSteps([...steps, newStep]);
    setStep(steps.length);
    setResult(`Inserted "${word}"`);
  };

  const searchWord = (word: string) => {
    let node = trie;
    for (let ch of word) {
      if (!node.children[ch]) {
        setResult(`"${word}" Not Found`);
        const newStep = { trie: structuredClone(trie), operation: "Search", word, found: false };
        setSteps([...steps, newStep]);
        setStep(steps.length);
        return;
      }
      node = node.children[ch];
    }
    setResult(node.endOfWord ? `"${word}" Found` : `"${word}" Not Found`);
    const newStep = { trie: structuredClone(trie), operation: "Search", word, found: node.endOfWord };
    setSteps([...steps, newStep]);
    setStep(steps.length);
  };

  const deleteWord = (word: string) => {
    const deleteRecursively = (node: TrieNode, word: string, depth: number): boolean => {
      if (depth === word.length) {
        if (!node.endOfWord) return false;
        node.endOfWord = false;
        return Object.keys(node.children).length === 0;
      }
      const ch = word[depth];
      if (!node.children[ch]) return false;
      const shouldDelete = deleteRecursively(node.children[ch], word, depth + 1);
      if (shouldDelete) delete node.children[ch];
      return Object.keys(node.children).length === 0 && !node.endOfWord;
    };

    deleteRecursively(trie, word, 0);
    const newStep = { trie: structuredClone(trie), operation: "Delete", word };
    setSteps([...steps, newStep]);
    setStep(steps.length);
    setResult(`Deleted "${word}"`);
  };

  const nextStep = () => {
    setStep(prev => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 0));
  };

  // Recursive render function
  const renderTrie = (node: TrieNode, path: string = "") => {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {Object.entries(node.children).map(([ch, child]) => (
          <div key={path + ch} style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "10px" }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: child.endOfWord ? "#3b82f6" : "#60a5fa",
              color: "white",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: "bold"
            }}>
              {ch}
            </div>
            {renderTrie(child, path + ch)}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      
      {/* Left Panel: Controls & Pseudocode */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Trie Visualizer</h2>

        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter word"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }}
        />
        <button onClick={() => insertWord(input)} style={{ width: "30%", padding: "10px", marginRight: "3%", background: "#f59e0b", color: "white", borderRadius: "8px" }}>Insert</button>
        <button onClick={() => searchWord(input)} style={{ width: "30%", padding: "10px", marginRight: "3%", background: "#3b82f6", color: "white", borderRadius: "8px" }}>Search</button>
        <button onClick={() => deleteWord(input)} style={{ width: "30%", padding: "10px", background: "#ef4444", color: "white", borderRadius: "8px" }}>Delete</button>
        
        <div style={{ marginTop: "10px" }}>
          <button onClick={prevStep} style={{ marginRight: "5px" }}>Prev Step</button>
          <button onClick={nextStep}>Next Step</button>
        </div>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {pseudocode.map((line, i) => (
          <pre key={i} style={{ background: steps[step]?.operation.toLowerCase().includes(line.split(":")[0]) ? "#fde68a" : "transparent", padding: "2px 5px" }}>
            {i + 1}: {line}
          </pre>
        ))}

        <h3 style={{ marginTop: "20px" }}>Result</h3>
        <p style={{ fontWeight: "bold", color: "#78350f" }}>{result}</p>

        <h3>Complexities</h3>
        <p><b>Insert:</b> O(L)</p>
        <p><b>Search:</b> O(L)</p>
        <p><b>Delete:</b> O(L)</p>
        <p><b>Space:</b> O(ALPHABET_SIZE * L * N)</p>
      </div>

      {/* Middle Panel: Visualization */}
      <div style={{
        flex: 2,
        padding: "20px",
        background: "#dbeafe",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "auto",
        flexDirection: "column",
      }}>
        {renderTrie(steps[step]?.trie || trie)}
      </div>

      {/* Right Panel: Code Implementations */}
      <div style={{ flex: 1, padding: "20px", background: "#1e293b", overflowY: "auto", color: "#fef3c7", fontFamily: "'Courier New', monospace" }}>
        <h3 style={{ color: "#fbbf24" }}>Code Implementations</h3>

        <div style={{ background: "#0f172a", borderRadius: "10px", padding: "12px", marginBottom: "10px" }}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`class TrieNode {
  constructor() { this.children = {}; this.endOfWord = false; }
}

class Trie {
  constructor() { this.root = new TrieNode(); }
  insert(word) { /* ... */ }
  search(word) { /* ... */ }
  delete(word) { /* ... */ }
}`}</pre>
        </div>

        <div style={{ background: "#0f172a", borderRadius: "10px", padding: "12px", marginBottom: "10px" }}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`class TrieNode:
    def __init__(self):
        self.children = {}
        self.endOfWord = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    def insert(self, word): pass
    def search(self, word): pass
    def delete(self, word): pass`}</pre>
        </div>

        <div style={{ background: "#0f172a", borderRadius: "10px", padding: "12px", marginBottom: "10px" }}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`struct TrieNode { struct TrieNode* children[26]; bool endOfWord; };
struct Trie { struct TrieNode* root; };
// Insert, search, delete functions ...`}</pre>
        </div>

        <div style={{ background: "#0f172a", borderRadius: "10px", padding: "12px" }}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`class TrieNode { TrieNode[] children = new TrieNode[26]; boolean endOfWord; }
class Trie { TrieNode root = new TrieNode();
  void insert(String word) {}
  boolean search(String word) {}
  void delete(String word) {}
}`}</pre>
        </div>
      </div>
    </div>
  );
};

export default TrieVisualizer;
