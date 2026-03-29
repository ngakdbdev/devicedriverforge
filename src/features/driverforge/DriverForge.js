import React, { useState, useRef, useEffect, useCallback } from "react";
import { COLORS as C } from "./utils/constants";
import { buildPrompt, streamDriverGeneration } from "./utils/promptBuilder";
import InputPanel from "./components/InputPanel";
import TargetSelector from "./components/TargetSelector";
import OutputSelector from "./components/OutputSelector";
import GenerateButton from "./components/GenerateButton";
import OutputPanel from "./components/OutputPanel";

export default function DriverForge() {
  // ── Input state ──────────────────────────────────────────────────────────
  const [inputs, setInputs] = useState({ nlReq: "", hwSpec: "", svdContent: "", regMap: "" });
  const [activeTab, setActiveTab]   = useState("nl");
  const [targetEnv, setTargetEnv]   = useState("bare");
  const [outputs, setOutputs]       = useState(["driver", "hal", "tests"]);

  // ── Generation state ─────────────────────────────────────────────────────
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated]   = useState("");
  const [error, setError]           = useState("");
  const [progress, setProgress]     = useState(0);

  const outputRef  = useRef(null);
  const intervalRef = useRef(null);

  // ── Progress bar animation ───────────────────────────────────────────────
  useEffect(() => {
    if (generating) {
      setProgress(0);
      intervalRef.current = setInterval(() => {
        setProgress((p) => Math.min(p + Math.random() * 3, 92));
      }, 200);
    } else {
      clearInterval(intervalRef.current);
      if (generated) setProgress(100);
    }
    return () => clearInterval(intervalRef.current);
  }, [generating, generated]);

  // ── Auto-scroll while streaming ──────────────────────────────────────────
  useEffect(() => {
    if (outputRef.current && generating) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [generated, generating]);

  // ── Helpers ──────────────────────────────────────────────────────────────
  const toggleOutput = useCallback((id) => {
    setOutputs((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }, []);

  const hasInput = Object.values(inputs).some((v) => v.trim());

  // ── Generate ─────────────────────────────────────────────────────────────
  const generate = async () => {
    if (!hasInput) {
      setError("Please provide at least one input (requirements, hardware spec, SVD, or register map).");
      return;
    }
    if (outputs.length === 0) {
      setError("Select at least one output type.");
      return;
    }
    setError("");
    setGenerated("");
    setGenerating(true);

    const prompt = buildPrompt({
      nlRequirements: inputs.nlReq,
      hwSpecText:     inputs.hwSpec,
      svdContent:     inputs.svdContent,
      regMap:         inputs.regMap,
      targetEnv,
      outputs,
    });

    await streamDriverGeneration(
      prompt,
      (chunk) => setGenerated((prev) => prev + chunk),
      ()      => setGenerating(false),
      (msg)   => { setError(msg); setGenerating(false); },
    );
  };

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: "100vh",
      background: C.bg,
      color: C.text,
      fontFamily: "'IBM Plex Sans', sans-serif",
      backgroundImage: `
        radial-gradient(ellipse at 20% 0%,   #001a2c 0%, transparent 50%),
        radial-gradient(ellipse at 80% 100%, #1a0a00 0%, transparent 50%)
      `,
    }}>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=IBM+Plex+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />

      {/* ── Header ── */}
      <header style={{
        borderBottom: `1px solid ${C.border}`,
        background: "rgba(10,13,18,0.9)",
        backdropFilter: "blur(12px)",
        position: "sticky", top: 0, zIndex: 100,
        padding: "0 32px",
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          display: "flex", alignItems: "center", height: 60, gap: 16,
        }}>
          {/* Logo */}
          <div style={{
            width: 32, height: 32, borderRadius: 6,
            background: `linear-gradient(135deg, ${C.accent}, #0088aa)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, flexShrink: 0,
          }}>⚡</div>

          <div>
            <div style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 15, color: C.accent, letterSpacing: "0.08em",
            }}>
              DRIVERFORGE
            </div>
            <div style={{ fontSize: 10, color: C.muted, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              AI Device Driver Generation Platform
            </div>
          </div>

          <div style={{ flex: 1 }} />

          {/* Domain tags */}
          {["Household IoT", "Industrial", "Automotive", "Satellite"].map((tag) => (
            <span key={tag} style={{
              fontSize: 10, padding: "3px 8px", borderRadius: 3,
              border: `1px solid ${C.border}`, color: C.muted,
              fontFamily: "'Share Tech Mono', monospace", letterSpacing: "0.05em",
            }}>
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* ── Main layout ── */}
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "32px",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "start",
      }}>

        {/* LEFT: Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <InputPanel
            inputs={inputs}
            setInputs={setInputs}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
          <TargetSelector targetEnv={targetEnv} setTargetEnv={setTargetEnv} />
          <OutputSelector outputs={outputs} toggleOutput={toggleOutput} />

          {error && (
            <div style={{
              background: "#2d1515", border: "1px solid #ff4444",
              borderRadius: 8, padding: "10px 14px",
              color: "#ff8888", fontSize: 13,
            }}>
              ⚠ {error}
            </div>
          )}

          <GenerateButton
            onClick={generate}
            generating={generating}
            hasInput={hasInput}
            progress={progress}
          />
        </div>

        {/* RIGHT: Output */}
        <OutputPanel
          generated={generated}
          generating={generating}
          outputRef={outputRef}
          onExampleClick={(p) => { setInputs((prev) => ({ ...prev, nlReq: p })); setActiveTab("nl"); }}
        />
      </div>

      <style>{`
        @keyframes dfPulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: ${C.bg}; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
        textarea::placeholder { color: #2a3a4a !important; }
      `}</style>
    </div>
  );
}
