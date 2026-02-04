// src/pages/Base.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

type Algorithm = {
  id: string;
  name: string;
  description: string;
  js?: string;
  pseudocode?: string[];
  timeComplexity?: string;
  spaceComplexity?: string;
  custom?: boolean;
};

export default function BasePage() {
  const navigate = useNavigate();
  const [algorithms, setAlgorithms] = useState<Algorithm[]>([
    {
      id: "bubble-sort",
      name: "Bubble Sort",
      description: "Simple comparison-based sorting algorithm.",
      js: "",
      pseudocode: ["for i = 0 .. n-2", "  for j = 0 .. n-i-2", "    if a[j] > a[j+1]: swap", "return a"],
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      custom: false
    },
    {
      id: "selection-sort",
      name: "Selection Sort",
      description: "Selects minimum element and places at correct position.",
      custom: false
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newAlgo, setNewAlgo] = useState<Partial<Algorithm>>({});

  const handleSave = () => {
    if (!newAlgo.name || !newAlgo.description) {
      alert("Please fill all required fields");
      return;
    }
    const id = newAlgo.name.toLowerCase().replace(/\s+/g, "-");
    const algo: Algorithm = {
      id,
      name: newAlgo.name!,
      description: newAlgo.description!,
      js: newAlgo.js,
      pseudocode: newAlgo.pseudocode,
      timeComplexity: newAlgo.timeComplexity,
      spaceComplexity: newAlgo.spaceComplexity,
      custom: true
    };
    setAlgorithms(prev => [...prev, algo]);
    setNewAlgo({});
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setAlgorithms(prev => prev.filter(a => a.id !== id));
  };

  const handleEdit = (algo: Algorithm) => {
    setNewAlgo(algo);
    setShowModal(true);
  };

  return (
    <div style={{padding:24, minHeight:"100vh", background:"#f5f5f5", fontFamily:"Arial, sans-serif"}}>
      <h1 style={{textAlign:"center", marginBottom:24, color:"#333"}}>Get Started</h1>
      <div style={{textAlign:"center", marginBottom:20}}>
        <button
          onClick={()=>setShowModal(true)}
          style={{
            padding:"8px 16px",
            borderRadius:6,
            border:"none",
            background:"#3b82f6",
            color:"#fff",
            cursor:"pointer",
            boxShadow:"0 2px 6px rgba(0,0,0,0.15)"
          }}
        >
          Create Algorithm
        </button>
      </div>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(280px,1fr))",
        gap:20
      }}>
        {algorithms.map(algo => (
          <div key={algo.id} style={{
            background:"#fff",
            borderRadius:12,
            padding:16,
            boxShadow:"0 6px 20px rgba(0,0,0,0.08)",
            display:"flex",
            flexDirection:"column",
            justifyContent:"space-between",
            transition:"transform 0.2s, box-shadow 0.2s",
            cursor:"pointer"
          }}
          onMouseEnter={e => {
            const target = e.currentTarget;
            target.style.transform = "translateY(-6px)";
            target.style.boxShadow = "0 10px 30px rgba(0,0,0,0.12)";
          }}
          onMouseLeave={e => {
            const target = e.currentTarget;
            target.style.transform = "translateY(0)";
            target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)";
          }}
          >
            <h2 style={{margin:0, color:"#1e40af"}}>{algo.name}</h2>
            <p style={{color:"#555", flex:1, marginTop:8}}>{algo.description}</p>
            <div style={{display:"flex", justifyContent:"space-between", marginTop:12}}>
              <button
                onClick={e => { e.stopPropagation(); navigate(`/visualize/${algo.id}`); }}
                style={{
                  padding:"6px 12px",
                  borderRadius:6,
                  border:"none",
                  background:"#10b981",
                  color:"#fff",
                  cursor:"pointer",
                  boxShadow:"0 2px 6px rgba(0,0,0,0.15)"
                }}
              >Visualize</button>
              {algo.custom && (
                <div>
                  <button
                    onClick={e => { e.stopPropagation(); handleEdit(algo); }}
                    style={{marginRight:6, padding:"4px 8px", borderRadius:6, border:"none", background:"#facc15", color:"#111", cursor:"pointer"}}>Edit</button>
                  <button
                    onClick={e => { e.stopPropagation(); handleDelete(algo.id); }}
                    style={{padding:"4px 8px", borderRadius:6, border:"none", background:"#ef4444", color:"#fff", cursor:"pointer"}}>Delete</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Create/Edit Algorithm */}
      {showModal && (
        <div style={{
          position:"fixed", top:0, left:0, width:"100%", height:"100%",
          background:"rgba(0,0,0,0.5)", display:"flex", justifyContent:"center", alignItems:"center",
          zIndex:1000
        }}>
          <div style={{background:"#fff", padding:24, borderRadius:12, width:"400px", maxHeight:"90vh", overflowY:"auto"}}>
            <h2>{newAlgo.id ? "Edit Algorithm" : "Create Algorithm"}</h2>
            <div style={{marginTop:12, display:"flex", flexDirection:"column", gap:8}}>
              <input placeholder="Name" value={newAlgo.name || ""} onChange={e=>setNewAlgo({...newAlgo, name:e.target.value})} style={{padding:6, borderRadius:6, border:"1px solid #ccc"}}/>
              <input placeholder="Description" value={newAlgo.description || ""} onChange={e=>setNewAlgo({...newAlgo, description:e.target.value})} style={{padding:6, borderRadius:6, border:"1px solid #ccc"}}/>
              <input placeholder="Time Complexity" value={newAlgo.timeComplexity || ""} onChange={e=>setNewAlgo({...newAlgo, timeComplexity:e.target.value})} style={{padding:6, borderRadius:6, border:"1px solid #ccc"}}/>
              <input placeholder="Space Complexity" value={newAlgo.spaceComplexity || ""} onChange={e=>setNewAlgo({...newAlgo, spaceComplexity:e.target.value})} style={{padding:6, borderRadius:6, border:"1px solid #ccc"}}/>
              <textarea placeholder="JavaScript Code" value={newAlgo.js || ""} onChange={e=>setNewAlgo({...newAlgo, js:e.target.value})} style={{padding:6, borderRadius:6, border:"1px solid #ccc", minHeight:"100px"}}/>
            </div>
            <div style={{marginTop:16, display:"flex", justifyContent:"flex-end", gap:8}}>
              <button onClick={()=>setShowModal(false)} style={{padding:"6px 12px", borderRadius:6, border:"none", background:"#ccc", cursor:"pointer"}}>Cancel</button>
              <button onClick={handleSave} style={{padding:"6px 12px", borderRadius:6, border:"none", background:"#3b82f6", color:"#fff", cursor:"pointer"}}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
