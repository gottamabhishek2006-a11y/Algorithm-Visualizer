import React from "react";

type HeapNode = {
  value: number;
  index: number;
  left?: HeapNode;
  right?: HeapNode;
};

interface GraphTreeVisualizerProps {
  arr: number[];
}

export default function GraphTreeVisualizer({ arr }: GraphTreeVisualizerProps) {
  // Build binary tree from array
  function build(index: number): HeapNode | undefined {
    if (index >= arr.length) return undefined;

    return {
      value: arr[index],
      index,
      left: build(2 * index + 1),
      right: build(2 * index + 2),
    };
  }

  const root = build(0);

  // Recursive render function
  const renderNode = (node?: HeapNode) => {
    if (!node) return null;
    return (
      <div style={{ textAlign: "center", margin: "10px" }}>
        <div
          style={{
            display: "inline-block",
            padding: "10px",
            border: "2px solid #4CAF50",
            borderRadius: "50%",
            backgroundColor: "#f9fff9",
            fontWeight: "bold",
            minWidth: "40px",
          }}
        >
          {node.value}
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          {node.left && <div style={{ marginRight: "20px" }}>{renderNode(node.left)}</div>}
          {node.right && <div style={{ marginLeft: "20px" }}>{renderNode(node.right)}</div>}
        </div>
      </div>
    );
  };

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Heap / Binary Tree Visualization</h2>
      <div style={{ display: "flex", justifyContent: "center" }}>
        {renderNode(root)}
      </div>
    </div>
  );
}
