import React, { useState } from "react";
import { COLORS as C } from "../utils/constants";

export default function CodeBlock({ code, lang }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ position: "relative", marginBottom: 16 }}>
      {/* Header bar */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "#0d1117", borderRadius: "6px 6px 0 0",
        padding: "4px 12px", borderBottom: `1px solid ${C.border}`,
      }}>
        <span style={{ color: C.textDim, fontSize: 11, fontFamily: "monospace" }}>{lang}</span>
        <button
          onClick={handleCopy}
          style={{
            background: "none", border: `1px solid ${C.border}`, borderRadius: 4,
            color: copied ? C.success : C.textDim, cursor: "pointer",
            fontSize: 11, padding: "2px 8px", fontFamily: "monospace",
          }}
        >
          {copied ? "✓ copied" : "copy"}
        </button>
      </div>

      {/* Code */}
      <pre style={{
        background: "#0d1117", margin: 0, padding: "14px 16px",
        borderRadius: "0 0 6px 6px", overflow: "auto", maxHeight: 420,
        fontSize: 12, lineHeight: 1.6, color: "#abb2bf",
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        border: `1px solid ${C.border}`, borderTop: "none",
        whiteSpace: "pre-wrap", wordBreak: "break-word",
      }}>
        {code}
      </pre>
    </div>
  );
}
