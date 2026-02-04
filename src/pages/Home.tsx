import React, { useMemo, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import Modal from "./Modal"; // Assuming Modal.tsx is in the same directory

interface Algorithm {
  id: string;
  name: string;
  category: string;
  timeComplexity: string;
  spaceComplexity: string;
  pseudocode: string[];
  js: string;
  python: string;
}

const PREDEFINED_ALGORITHMS = [
  // Sorting
  { id: "bubble-sort", name: "Bubble Sort", category: "Sorting" },
  { id: "selection-sort", name: "Selection Sort", category: "Sorting" },
  { id: "insertion-sort", name: "Insertion Sort", category: "Sorting" },
  { id: "quick-sort", name: "Quick Sort", category: "Sorting" },
  { id: "merge-sort", name: "Merge Sort", category: "Sorting" },
  { id: "heap-sort", name: "Heap Sort", category: "Sorting" },
  // Data Structures including heaps
  { id: "min-heap", name: "Min Heap", category: "Data Structures" },
  { id: "max-heap", name: "Max Heap", category: "Data Structures" },
  { id: "stack", name: "Stack", category: "Data Structures" },
  { id: "queue", name: "Queue", category: "Data Structures" },
  { id: "linked-list", name: "Linked List", category: "Data Structures" },
  { id: "doubly-linked-list", name: "Doubly Linked List", category: "Data Structures" },
  { id: "circular-linked-list", name: "Circular Linked List", category: "Data Structures" },
  { id: "graph-representation", name: "Graph Representation (Adjacency List/Matrix)", category: "Data Structures" },
  { id: "trie", name: "Trie (Prefix Tree)", category: "Data Structures" },
  // Searching
  { id: "binary-search", name: "Binary Search", category: "Searching" },
  { id: "linear-search", name: "Linear Search", category: "Searching" },
  // Graph Algorithms
  { id: "bfs", name: "BFS", category: "Graph" },
  { id: "dfs", name: "DFS", category: "Graph" },
  { id: "dijkstra", name: "Dijkstra's Algorithm", category: "Graph" },
  // Other Algorithms
  { id: "fibonacci-recursive", name: "Fibonacci (Recursive)", category: "Other" },
  { id: "factorial-iterative", name: "Factorial (Iterative)", category: "Other" },
  { id: "palindrome-check", name: "Palindrome Check", category: "Other" },
];

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAlgo, setEditingAlgo] = useState<Algorithm | null>(null);
  const [newAlgo, setNewAlgo] = useState<Omit<Algorithm, 'id' | 'category'>>({
    name: "",
    timeComplexity: "",
    spaceComplexity: "",
    pseudocode: ["", ""],
    js: "",
    python: "",
  });
  const [customAlgorithms, setCustomAlgorithms] = useState<Algorithm[]>([]);

  useEffect(() => {
    try {
      const storedAlgos = localStorage.getItem('customAlgorithms');
      if (storedAlgos) {
        setCustomAlgorithms(JSON.parse(storedAlgos));
      }
    } catch (e) {
      console.error("Failed to load custom algorithms from localStorage", e);
    }
  }, []);

  const allAlgorithms = useMemo(() => [...PREDEFINED_ALGORITHMS, ...customAlgorithms], [customAlgorithms]);

  const filteredAlgorithms = useMemo(() => {
    let result = allAlgorithms;
    if (activeCategory !== "all") {
      result = result.filter(algo => algo.category.toLowerCase() === activeCategory.toLowerCase());
    }
    if (searchTerm) {
      result = result.filter(algo =>
        algo.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return result;
  }, [searchTerm, activeCategory, allAlgorithms]);

  const categories = useMemo(() => [
    "All", "Sorting", "Searching", "Graph", "Tree", "Data Structures", "Other"
  ], []);

  const handleClearSearch = () => setSearchTerm("");
  const handleCategoryClick = (category: string) => {
    setActiveCategory(category.toLowerCase());
    handleClearSearch();
  };

  const handleCreateAlgorithm = () => {
    setEditingAlgo(null);
    setNewAlgo({
      name: "",
      timeComplexity: "",
      spaceComplexity: "",
      pseudocode: ["", ""],
      js: "",
      python: "",
    });
    setIsModalOpen(true);
  };

  const handleEditAlgorithm = (algo: Algorithm) => {
    setEditingAlgo(algo);
    setNewAlgo({
      name: algo.name,
      timeComplexity: algo.timeComplexity,
      spaceComplexity: algo.spaceComplexity,
      pseudocode: algo.pseudocode,
      js: algo.js,
      python: algo.python,
    });
    setIsModalOpen(true);
  };

  const handleDeleteAlgorithm = (id: string) => {
    if (window.confirm("Are you sure you want to delete this algorithm?")) {
      const updatedAlgos = customAlgorithms.filter(algo => algo.id !== id);
      setCustomAlgorithms(updatedAlgos);
      localStorage.setItem('customAlgorithms', JSON.stringify(updatedAlgos));
    }
  };

  const handleSaveAlgorithm = () => {
    if (!newAlgo.name || !newAlgo.js) {
      alert("Name and JavaScript code are required.");
      return;
    }
    const newId = newAlgo.name.toLowerCase().replace(/\s+/g, '-');
    const category = newAlgo.name.toLowerCase().includes('sort') ? 'Sorting' :
      newAlgo.name.toLowerCase().includes('search') ? 'Searching' :
      newAlgo.name.toLowerCase().includes('graph') ? 'Graph' :
      newAlgo.name.toLowerCase().includes('tree') ? 'Tree' :
      newAlgo.name.toLowerCase().includes('trie') || newAlgo.name.toLowerCase().includes('list') || newAlgo.name.toLowerCase().includes('stack') || newAlgo.name.toLowerCase().includes('queue') ? 'Data Structures' : 'Other';
    
    if (editingAlgo) {
      const updatedAlgos = customAlgorithms.map(algo => 
        algo.id === editingAlgo.id ? { ...newAlgo, id: editingAlgo.id, category } : algo
      );
      setCustomAlgorithms(updatedAlgos);
      localStorage.setItem('customAlgorithms', JSON.stringify(updatedAlgos));
    } else {
      const newCustomAlgo = { ...newAlgo, id: newId, category };
      const updatedAlgos = [...customAlgorithms, newCustomAlgo];
      setCustomAlgorithms(updatedAlgos);
      localStorage.setItem('customAlgorithms', JSON.stringify(updatedAlgos));
    }
    setIsModalOpen(false);
  };

  const isCustom = (algoId: string) => customAlgorithms.some(algo => algo.id === algoId);

  return (
    <div style={{ padding: "24px" }}>
      <header style={{ textAlign: "center", marginBottom: "32px" }}>
        <h1 style={{ fontSize: "2.5rem", color: "#333" }}>Algorithm Visualizer</h1>
        <p style={{ color: "#666" }}>Explore and understand common algorithms through interactive visualization.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '16px' }}>
          <input
            type="text"
            placeholder="Search algorithms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "50%",
              padding: "10px",
              fontSize: "1rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
          <button
            onClick={handleCreateAlgorithm}
            style={{
              padding: "10px 20px",
              fontSize: "1rem",
              borderRadius: "8px",
              border: "1px solid #3b82f6",
              background: "#3b82f6",
              color: "white",
              cursor: "pointer",
            }}
          >
            Create New Algorithm ✨
          </button>
        </div>
      </header>
      
      <nav style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "24px", flexWrap: 'wrap' }}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            style={{
              padding: "10px 20px",
              borderRadius: "20px",
              border: "1px solid #ddd",
              background: activeCategory === category.toLowerCase() ? "#3b82f6" : "#f0f4f8",
              color: activeCategory === category.toLowerCase() ? "#fff" : "#333",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
          >
            {category}
          </button>
        ))}
      </nav>

      <main style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
        {filteredAlgorithms.length > 0 ? (
          filteredAlgorithms.map((algo) => (
            <div
              key={algo.id}
              style={{
                textDecoration: "none",
                color: "inherit",
                border: "1px solid #eee",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                transition: "transform 0.2s, box-shadow 0.2s",
                background: "#fff",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.05)";
              }}
            >
              <Link to={`/visualize/${algo.id}`} style={{ textDecoration: 'none', color: 'inherit', width: '100%' }}>
                <h3 style={{ margin: "0 0 8px 0", color: "#333" }}>{algo.name}</h3>
                <p style={{ margin: "0", color: "#666", fontSize: "0.9rem" }}>{algo.category} Algorithm</p>
              </Link>
              {isCustom(algo.id) && (
                <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => handleEditAlgorithm(algo as Algorithm)}
                    style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid #f97316", background: "#f97316", color: "white", cursor: "pointer" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteAlgorithm(algo.id)}
                    style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid #ef4444", background: "#ef4444", color: "white", cursor: "pointer" }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div style={{ gridColumn: "1 / -1", textAlign: "center", color: "#888" }}>
            No algorithms found. Try a different search term.
          </div>
        )}
      </main>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>{editingAlgo ? "Edit Algorithm" : "Create New Algorithm"}</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <label>
            Name:
            <input type="text" value={newAlgo.name} onChange={(e) => setNewAlgo({ ...newAlgo, name: e.target.value })} />
          </label>
          <label>
            Time Complexity:
            <input type="text" value={newAlgo.timeComplexity} onChange={(e) => setNewAlgo({ ...newAlgo, timeComplexity: e.target.value })} />
          </label>
          <label>
            Space Complexity:
            <input type="text" value={newAlgo.spaceComplexity} onChange={(e) => setNewAlgo({ ...newAlgo, spaceComplexity: e.target.value })} />
          </label>
          <label>
            Pseudocode (comma-separated lines):
            <textarea value={newAlgo.pseudocode.join(', ')} onChange={(e) => setNewAlgo({ ...newAlgo, pseudocode: e.target.value.split(',').map(s => s.trim()) })} />
          </label>
          <label>
            JavaScript Code:
            <textarea value={newAlgo.js} onChange={(e) => setNewAlgo({ ...newAlgo, js: e.target.value })} rows={10} />
          </label>
          <label>
            Python Code:
            <textarea value={newAlgo.python} onChange={(e) => setNewAlgo({ ...newAlgo, python: e.target.value })} rows={10} />
          </label>
          <button onClick={handleSaveAlgorithm}>{editingAlgo ? "Save Changes" : "Save Algorithm"}</button>
        </div>
      </Modal>
    </div>
  );
}

export default Home;
