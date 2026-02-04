import React from "react";
import { useParams } from "react-router-dom";

// Sorting
import BubbleSort from "../visualizations/BubbleSort";
import SelectionSort from "../visualizations/SelectionSort";
import InsertionSort from "../visualizations/InsertionSort";
import QuickSort from "../visualizations/QuickSort";
import MergeSort from "../visualizations/MergeSort";
import HeapSort from "../visualizations/HeapSort";

// Searching
import LinearSearch from "../visualizations/LinearSearch";
import BinarySearch from "../visualizations/BinarySearch";

// Graph
import BFS from "../visualizations/BFS";
import DFS from "../visualizations/DFS";
import Dijkstra from "../visualizations/Dijkstra";
import GraphRepresentation from "../visualizations/graphrepresentation"; // fixed case

// Math/Other
import Fibonacci from "../visualizations/Fibonacci";
import Factorial from "../visualizations/Factorial";
import Palindrome from "../visualizations/Palindrome";

// Data Structures
import Stack from "../visualizations/Stack";
import Queue from "../visualizations/Queue";
import LinkedList from "../visualizations/LinkedList";
import DoublyLinkedList from "../visualizations/DoublyLinkedList";
import CircularLinkedList from "../visualizations/CircularLinkedList";
import Trie from "../visualizations/Trie";
import MinHeap from "../visualizations/MinHeap";
import MaxHeap from "../visualizations/MaxHeap";

const Visualize: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const renderAlgo = () => {
    switch (id) {
      // Sorting
      case "bubble-sort": return <BubbleSort />;
      case "selection-sort": return <SelectionSort />;
      case "insertion-sort": return <InsertionSort />;
      case "quick-sort": return <QuickSort />;
      case "merge-sort": return <MergeSort />;
      case "heap-sort": return <HeapSort />;

      // Searching
      case "linear-search": return <LinearSearch />;
      case "binary-search": return <BinarySearch />;

      // Graph
      case "bfs": return <BFS />;
      case "dfs": return <DFS />;
      case "dijkstra": return <Dijkstra />;
      case "graph-representation": return <GraphRepresentation />; // new route

      // Math/Other
      case "fibonacci-recursive": return <Fibonacci />;
      case "factorial-iterative": return <Factorial />;
      case "palindrome-check": return <Palindrome />;

      // Data Structures
      case "stack": return <Stack />;
      case "queue": return <Queue />;
      case "linked-list": return <LinkedList />;
      case "doubly-linked-list": return <DoublyLinkedList />;
      case "circular-linked-list": return <CircularLinkedList />;
      case "trie": return <Trie />;
      case "min-heap": return <MinHeap />;
      case "max-heap": return <MaxHeap />;

      default:
        return (
          <div style={{ padding: "20px", fontSize: "18px" }}>
            Algorithm not found 🚫
          </div>
        );
    }
  };

  return <div style={{ display: "flex", height: "100vh" }}>{renderAlgo()}</div>;
};

export default Visualize;
