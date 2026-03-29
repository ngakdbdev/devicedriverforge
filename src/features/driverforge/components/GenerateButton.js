import React from "react";
import { COLORS as C } from "../utils/constants";

export default function GenerateButton({ onClick, generating, hasInput, progress }) {
  const canGenerate = hasInput && !generating;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <button
        onClick={onClick}
        disabled={!canGenerate}
        style={{
          padding: "14px 24px", borderRadius: 8,
          cursor: canGenerate ? "pointer" : "not-allowed",
          background: generating
            ? C.muted
            : canGenerate
            ? `linear-gradient(135deg, ${C.accent}, #0088aa)`
            : C.border,
          border: "none",
          color: generating || !canGenerate ? "#666" : "#000",
          fontSize: 14, fontWeight: 700, letterSpacing: "0.08em",
          fontFamily: "'Share Tech Mono', monospace",
          transition: "all 0.2s",
          boxShadow: canGenerate ? `0 0 24px ${C.accent}44` : "none",
        }}
      >
        {generating ? "⚙ GENERATING DRIVER PACKAGE..." : "⚡ GENERATE DRIVER PACKAGE"}
      </button>

      {(generating || progress === 100) && (
        <div style={{ background: C.border, borderRadius: 4, height: 4, overflow: "hidden" }}>
          <div style={{
            height: "100%", borderRadius: 4,
            background: progress === 100
              ? C.success
              : `linear-gradient(90deg, ${C.accent}, ${C.accent2})`,
            width: `${progress}%`,
            transition: "width 0.3s ease",
          }} />
        </div>
      )}
    </div>
  );
}
