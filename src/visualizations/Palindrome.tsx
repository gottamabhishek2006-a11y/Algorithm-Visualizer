import React, { useState, useEffect } from "react";

const palindromePseudocode = [
  "isPalindrome(s):",
  "   left = 0",
  "   right = len(s) - 1",
  "   while left < right:",
  "       if s[left] != s[right]: return False",
  "       left += 1",
  "       right -= 1",
  "   return True"
];

interface PalindromeStep {
  left: number;
  right: number;
  operation: string;
}

const PalindromeVisualizer: React.FC = () => {
  const [input, setInput] = useState("radar");
  const [steps, setSteps] = useState<PalindromeStep[]>([]);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);

  const generateSteps = () => {
    const s = input.trim();
    const seq: PalindromeStep[] = [];
    let left = 0;
    let right = s.length - 1;
    let isPal = true;

    while (left < right) {
      seq.push({ left, right, operation: `Compare s[${left}]='${s[left]}' & s[${right}]='${s[right]}'` });
      if (s[left] !== s[right]) {
        isPal = false;
        seq.push({ left, right, operation: `Mismatch! s[${left}] != s[${right}]` });
        break;
      }
      left++;
      right--;
    }
    seq.push({ left, right, operation: isPal ? "Palindrome confirmed" : "Not a palindrome" });
    setSteps(seq);
    setStep(0);
    setResult(isPal);
  };

  const runPalindrome = () => {
    generateSteps();
    setRunning(true);
  };

  const nextStep = () => {
    if (steps.length === 0) generateSteps();
    setStep(prev => Math.min(prev + 1, steps.length - 1));
  };

  useEffect(() => {
    if (!running || steps.length === 0) return;
    const interval = setInterval(() => {
      setStep(prev => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(interval);
        setRunning(false);
        return prev;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [running, steps]);

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Segoe UI" }}>
      {/* Left */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h2 style={{ color: "#b45309" }}>Palindrome Visualizer</h2>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter string"
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #fbbf24" }}
        />
        <button onClick={runPalindrome} style={{ width: "48%", padding: "10px", marginRight: "4%", background: "#f59e0b", color: "white", borderRadius: "8px" }}>Run</button>
        <button onClick={nextStep} style={{ width: "48%", padding: "10px", background: "#34d399", color: "white", borderRadius: "8px" }}>Next Step</button>

        <h3 style={{ marginTop: "20px" }}>Pseudocode</h3>
        {palindromePseudocode.map((line, i) => (
          <pre key={i} style={{ background: i === step % palindromePseudocode.length ? "#fde68a" : "transparent", padding: "2px 5px" }}>
            {i + 1}: {line}
          </pre>
        ))}

        {result !== null && <p style={{ marginTop: "20px", fontWeight: "bold" }}>Result: {result ? "Palindrome" : "Not a Palindrome"}</p>}

        <div style={{ marginTop: "20px" }}>
          <h3>Complexities</h3>
          <p><b>Time:</b> O(n)</p>
          <p><b>Space:</b> O(1)</p>
        </div>
      </div>

      {/* Middle */}
      <div style={{ flex: 2, display: "flex", justifyContent: "center", alignItems: "center", background: "#dbeafe", flexDirection: "column", padding: "10px" }}>
        <div style={{ fontSize: "20px", fontWeight: "bold", color: "#78350f" }}>
          {steps[step]?.operation || ""}
        </div>
        <div style={{ marginTop: "20px", display: "flex", gap: "10px", justifyContent: "center" }}>
          {input.split("").map((ch, idx) => {
            const left = steps[step]?.left;
            const right = steps[step]?.right;
            const isHighlight = idx === left || idx === right;
            return (
              <div
                key={idx}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "8px",
                  background: isHighlight ? "#f87171" : "#3b82f6",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold"
                }}
              >
                {ch}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right */}
      <div style={{ flex: 1, padding: "20px", background: "#fef3c7", overflowY: "auto" }}>
        <h3>Code Implementations</h3>
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>JavaScript</h4>
          <pre>{`function isPalindrome(s) {
  let left = 0, right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}`}</pre>
        </div>
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>Python</h4>
          <pre>{`def is_palindrome(s):
    left = 0
    right = len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True`}</pre>
        </div>
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace", marginBottom:"10px" }}>
          <h4 style={{ color: "#fbbf24" }}>C</h4>
          <pre>{`int isPalindrome(char s[], int n) {
    int left = 0, right = n-1;
    while (left < right) {
        if (s[left] != s[right]) return 0;
        left++;
        right--;
    }
    return 1;
}`}</pre>
        </div>
        <div style={{ background: "#1e293b", color: "#fef3c7", padding: "12px", borderRadius: "10px", fontFamily: "'Courier New', monospace" }}>
          <h4 style={{ color: "#fbbf24" }}>Java</h4>
          <pre>{`boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) return false;
        left++;
        right--;
    }
    return true;
}`}</pre>
        </div>
      </div>
    </div>
  );
};

export default PalindromeVisualizer;
