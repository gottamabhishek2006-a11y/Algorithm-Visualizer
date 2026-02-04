import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <div className="landing-container">
      <header className="landing-header">
        <h1 className="landing-title">AlgoFlow</h1>
        <p className="landing-subtitle">
          Visualize algorithms. Understand logic. Master data structures.
        </p>
      </header>
      <main className="landing-main">
        <div className="cube-container">
          <div className="cube">
            <div className="face front">SORT</div>
            <div className="face back">GRAPH</div>
            <div className="face right">SEARCH</div>
            <div className="face left">TREE</div>
            <div className="face top">STACK</div>
            <div className="face bottom">QUEUE</div>
          </div>
        </div>
        <Link to="/home" className="get-started-button">
          Get Started
        </Link>
      </main>
      <footer className="landing-footer">
        <p>Made with curiosity and a passion for learning.</p>
      </footer>
    </div>
  );
}