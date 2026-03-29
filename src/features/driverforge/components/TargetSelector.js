import React from "react";
import { COLORS as C, TARGET_ENVS } from "../utils/constants";

export default function TargetSelector({ targetEnv, setTargetEnv }) {
  return (
    <div style={{ background: C.surface, borderRadius: 10, border: `1px solid ${C.border}`, padding: 16 }}>
      <div style={{
        fontSize: 11, color: C.muted, marginBottom: 12,
        fontFamily: "'Share Tech Mono', monospace", letterSpacing: "0.1em",
      }}>
        TARGET ENVIRONMENT
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {TARGET_ENVS.map((env) => {
          const active = targetEnv === env.id;
          return (
            <button
              key={env.id}
              onClick={() => setTargetEnv(env.id)}
              style={{
                padding: "10px 12px", borderRadius: 6, cursor: "pointer",
                border: `1px solid ${active ? C.accent : C.border}`,
                background: active ? `${C.accent}11` : "transparent",
                color: active ? C.accent : C.textDim,
                textAlign: "left", transition: "all 0.15s",
              }}
            >
              <div style={{ fontSize: 16, marginBottom: 3 }}>{env.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 600 }}>{env.label}</div>
              <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{env.desc}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
