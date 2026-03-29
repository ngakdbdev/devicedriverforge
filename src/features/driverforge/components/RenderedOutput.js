import React from "react";
import { COLORS as C } from "../utils/constants";
import CodeBlock from "./CodeBlock";

export default function RenderedOutput({ markdown }) {
  if (!markdown) return null;

  const sections = [];
  const parts = markdown.split(/(```[\s\S]*?```)/g);

  parts.forEach((part, i) => {
    if (part.startsWith("```")) {
      const firstLine = part.split("\n")[0].slice(3).trim();
      const code = part.split("\n").slice(1).join("\n").replace(/```$/, "").trim();
      sections.push(<CodeBlock key={i} code={code} lang={firstLine || "c"} />);
    } else {
      const rendered = part.split("\n").map((line, j) => {
        if (line.startsWith("### ")) return (
          <h3 key={j} style={{
            color: C.accent, fontFamily: "'Share Tech Mono', monospace",
            fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase",
            marginTop: 28, marginBottom: 10,
            borderBottom: `1px solid ${C.border}`, paddingBottom: 6,
          }}>{line.slice(4)}</h3>
        );
        if (line.startsWith("## ")) return (
          <h2 key={j} style={{
            color: C.text, fontFamily: "'Share Tech Mono', monospace",
            fontSize: 16, marginTop: 32, marginBottom: 12,
          }}>{line.slice(3)}</h2>
        );
        if (line.startsWith("- ")) return (
          <div key={j} style={{ display: "flex", gap: 8, marginBottom: 4 }}>
            <span style={{ color: C.accent2, minWidth: 12 }}>›</span>
            <span style={{ color: C.textDim, fontSize: 13 }}>{line.slice(2)}</span>
          </div>
        );
        if (line.trim() === "") return <div key={j} style={{ height: 8 }} />;
        return (
          <p key={j} style={{ color: C.textDim, fontSize: 13, margin: "3px 0", lineHeight: 1.7 }}>
            {line}
          </p>
        );
      });
      sections.push(<div key={i}>{rendered}</div>);
    }
  });

  return <div>{sections}</div>;
}
