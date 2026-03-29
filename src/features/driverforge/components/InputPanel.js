import React from "react";
import { COLORS as C, INPUT_TABS, EXAMPLE_PROMPTS } from "../utils/constants";

export default function InputPanel({ inputs, setInputs, activeTab, setActiveTab }) {
  const { nlReq, hwSpec, svdContent, regMap } = inputs;

  const update = (field) => (e) => setInputs((prev) => ({ ...prev, [field]: e.target.value }));

  const textareaStyle = (hasContent, color = C.accent) => ({
    width: "100%", minHeight: 150, background: C.bg,
    border: `1px solid ${hasContent ? color + "44" : C.border}`,
    borderRadius: 6, padding: 12, color: C.text, fontSize: 13,
    fontFamily: "'JetBrains Mono', monospace", resize: "vertical",
    outline: "none", lineHeight: 1.6, boxSizing: "border-box",
    transition: "border-color 0.2s",
  });

  return (
    <div style={{ background: C.surface, borderRadius: 10, border: `1px solid ${C.border}`, overflow: "hidden" }}>
      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: `1px solid ${C.border}` }}>
        {INPUT_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1, padding: "10px 6px", border: "none", cursor: "pointer",
              background: activeTab === tab.id ? C.bg : "transparent",
              color: activeTab === tab.id ? C.accent : C.muted,
              fontSize: 11, fontFamily: "'Share Tech Mono', monospace",
              letterSpacing: "0.04em", transition: "all 0.15s",
              borderBottom: activeTab === tab.id ? `2px solid ${C.accent}` : "2px solid transparent",
            }}
          >
            <div style={{ fontSize: 14, marginBottom: 2 }}>{tab.icon}</div>
            {tab.label}
          </button>
        ))}
      </div>

      <div style={{ padding: 16 }}>
        {/* Natural Language */}
        {activeTab === "nl" && (
          <div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 8, fontFamily: "'Share Tech Mono', monospace" }}>
              DESCRIBE THE DEVICE AND REQUIREMENTS IN PLAIN ENGLISH
            </div>
            <textarea
              value={nlReq}
              onChange={update("nlReq")}
              placeholder={EXAMPLE_PROMPTS[0]}
              style={textareaStyle(!!nlReq)}
            />
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
              {EXAMPLE_PROMPTS.slice(0, 3).map((p, i) => (
                <button
                  key={i}
                  onClick={() => setInputs((prev) => ({ ...prev, nlReq: p }))}
                  style={{
                    fontSize: 10, padding: "3px 8px", borderRadius: 4,
                    border: `1px solid ${C.border}`, background: "transparent",
                    color: C.textDim, cursor: "pointer",
                    fontFamily: "'Share Tech Mono', monospace",
                  }}
                >
                  example {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* HW Spec */}
        {activeTab === "hw" && (
          <div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 8, fontFamily: "'Share Tech Mono', monospace" }}>
              PASTE DATASHEET TEXT, TIMING DIAGRAMS DESCRIPTION, OR PROTOCOL SPEC
            </div>
            <textarea
              value={hwSpec}
              onChange={update("hwSpec")}
              placeholder={"Paste relevant sections from your datasheet:\n\n• Electrical characteristics\n• Communication protocol description\n• Register descriptions\n• Timing requirements\n• Power management modes"}
              style={textareaStyle(!!hwSpec, C.accent2)}
            />
          </div>
        )}

        {/* SVD / IP-XACT */}
        {activeTab === "svd" && (
          <div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 8, fontFamily: "'Share Tech Mono', monospace" }}>
              PASTE CMSIS SVD XML OR IP-XACT CONTENT
            </div>
            <textarea
              value={svdContent}
              onChange={update("svdContent")}
              placeholder={`<peripheral>\n  <name>SPI1</name>\n  <baseAddress>0x40013000</baseAddress>\n  <registers>\n    <register>\n      <name>CR1</name>\n      <addressOffset>0x00</addressOffset>\n    </register>\n  </registers>\n</peripheral>`}
              style={{ ...textareaStyle(!!svdContent, C.success), color: "#98c379" }}
            />
          </div>
        )}

        {/* Register Map */}
        {activeTab === "regmap" && (
          <div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 8, fontFamily: "'Share Tech Mono', monospace" }}>
              DEFINE REGISTER MAP (CSV, TABLE, OR STRUCTURED TEXT)
            </div>
            <textarea
              value={regMap}
              onChange={update("regMap")}
              placeholder={"Name       | Offset | Width | Access | Reset  | Description\n-----------|--------|-------|--------|--------|------------------\nCTRL_REG   | 0x00   | 32    | R/W    | 0x0000 | Control register\nSTATUS_REG | 0x04   | 32    | RO     | 0x0001 | Status flags\nDATA_TX    | 0x08   | 32    | R/W    | 0x0000 | TX data buffer\nDATA_RX    | 0x0C   | 32    | RO     | 0x0000 | RX data buffer"}
              style={{ ...textareaStyle(!!regMap, C.warn), color: C.warn }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
