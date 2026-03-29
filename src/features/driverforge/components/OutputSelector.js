import React from "react";
import { COLORS as C, OUTPUT_TYPES } from "../utils/constants";

export default function OutputSelector({ outputs, toggleOutput }) {
  return (
    <div style={{ background: C.surface, borderRadius: 10, border: `1px solid ${C.border}`, padding: 16 }}>
      <div style={{
        fontSize: 11, color: C.muted, marginBottom: 12,
        fontFamily: "'Share Tech Mono', monospace", letterSpacing: "0.1em",
      }}>
        OUTPUT ARTIFACTS
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {OUTPUT_TYPES.map((out) => {
          const active = outputs.includes(out.id);
          return (
            <button
              key={out.id}
              onClick={() => toggleOutput(out.id)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "8px 12px", borderRadius: 6, cursor: "pointer",
                border: `1px solid ${active ? C.success + "66" : C.border}`,
                background: active ? `${C.success}0a` : "transparent",
                color: active ? C.success : C.textDim,
                textAlign: "left", transition: "all 0.15s",
              }}
            >
              <span style={{ fontSize: 14 }}>{out.icon}</span>
              <span style={{ fontSize: 13 }}>{out.label}</span>
              <span style={{ marginLeft: "auto", fontSize: 11, opacity: 0.7 }}>
                {active ? "✓ selected" : "click to add"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
