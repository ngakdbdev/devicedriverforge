import React from "react";
import { COLORS as C, EXAMPLE_PROMPTS } from "../utils/constants";
import RenderedOutput from "./RenderedOutput";

export default function OutputPanel({ generated, generating, onExampleClick, outputRef }) {
  return (
    <div style={{
      background: C.surface, borderRadius: 10, border: `1px solid ${C.border}`,
      display: "flex", flexDirection: "column", minHeight: 600,
    }}>
      {/* Header */}
      <div style={{
        padding: "12px 16px", borderBottom: `1px solid ${C.border}`,
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: "50%",
          background: generating ? C.accent : generated ? C.success : C.muted,
          boxShadow: generating ? `0 0 8px ${C.accent}` : "none",
          animation: generating ? "dfPulse 1s infinite" : "none",
        }} />
        <span style={{
          fontFamily: "'Share Tech Mono', monospace", fontSize: 12,
          color: C.textDim, letterSpacing: "0.08em",
        }}>
          {generating ? "GENERATING..." : generated ? "GENERATION COMPLETE" : "AWAITING INPUT"}
        </span>
        {generated && (
          <button
            onClick={() => navigator.clipboard.writeText(generated)}
            style={{
              marginLeft: "auto", fontSize: 11, padding: "3px 10px",
              borderRadius: 4, border: `1px solid ${C.border}`,
              background: "transparent", color: C.textDim, cursor: "pointer",
              fontFamily: "'Share Tech Mono', monospace",
            }}
          >
            copy all
          </button>
        )}
      </div>

      {/* Body */}
      <div
        ref={outputRef}
        style={{ flex: 1, padding: 20, overflowY: "auto", maxHeight: "calc(100vh - 200px)" }}
      >
        {/* Empty state */}
        {!generated && !generating && (
          <div style={{ textAlign: "center", paddingTop: 60 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⚡</div>
            <div style={{
              color: C.muted, fontSize: 14,
              fontFamily: "'Share Tech Mono', monospace", marginBottom: 8,
            }}>
              DRIVER FORGE READY
            </div>
            <div style={{ color: C.border, fontSize: 12, lineHeight: 1.8 }}>
              Provide inputs on the left, select your target<br />and outputs, then hit Generate.
            </div>
            <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 8 }}>
              {EXAMPLE_PROMPTS.map((p, i) => (
                <div
                  key={i}
                  onClick={() => onExampleClick(p)}
                  style={{
                    padding: "8px 12px", borderRadius: 6,
                    border: `1px solid ${C.border}`,
                    color: C.textDim, fontSize: 11, cursor: "pointer",
                    textAlign: "left", transition: "border-color 0.15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = C.accent + "66")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = C.border)}
                >
                  <span style={{ color: C.accent, marginRight: 8 }}>›</span>
                  {p.length > 85 ? p.slice(0, 85) + "…" : p}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Loading state */}
        {generating && !generated && (
          <div style={{ textAlign: "center", paddingTop: 80, color: C.textDim, fontSize: 13 }}>
            <div style={{
              fontFamily: "'Share Tech Mono', monospace",
              color: C.accent, marginBottom: 16,
            }}>
              ⚙ ANALYSING SPECIFICATION...
            </div>
            <div style={{ fontSize: 11, color: C.muted }}>
              Building register map · Generating HAL · Writing tests · Compiling docs
            </div>
          </div>
        )}

        {/* Streamed output */}
        {generated && <RenderedOutput markdown={generated} />}
      </div>
    </div>
  );
}
