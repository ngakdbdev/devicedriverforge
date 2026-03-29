export const ANTHROPIC_MODEL = "claude-sonnet-4-20250514";

export const COLORS = {
  bg:      "#0a0d12",
  surface: "#111620",
  border:  "#1e2736",
  accent:  "#00e5ff",
  accent2: "#ff6b35",
  success: "#00ff9d",
  warn:    "#ffd166",
  muted:   "#4a5568",
  text:    "#e2e8f0",
  textDim: "#8899aa",
};

export const TARGET_ENVS = [
  { id: "bare",    label: "Bare-metal",        icon: "⚙️",  desc: "No OS, direct hardware" },
  { id: "rtos",    label: "FreeRTOS / Zephyr",  icon: "🔄", desc: "RTOS task-safe drivers" },
  { id: "linux",   label: "Linux Kernel",       icon: "🐧",  desc: "Kernel module / char-dev" },
  { id: "autosar", label: "AUTOSAR MCAL",       icon: "🚗",  desc: "Automotive grade, ASIL-B/D" },
];

export const OUTPUT_TYPES = [
  { id: "driver", label: "C/C++ Driver Source",       icon: "📄" },
  { id: "tests",  label: "Auto-generated Unit Tests",  icon: "🧪" },
  { id: "hal",    label: "HAL Interface Layer",        icon: "🔌" },
  { id: "cert",   label: "Compliance Documentation",   icon: "📋" },
];

export const INPUT_TABS = [
  { id: "nl",     label: "Requirements",  icon: "📝" },
  { id: "hw",     label: "HW Spec / PDF", icon: "📎" },
  { id: "svd",    label: "SVD / IP-XACT", icon: "🗂"  },
  { id: "regmap", label: "Register Map",  icon: "🗃"  },
];

export const EXAMPLE_PROMPTS = [
  "Generate an I²C driver for the BME280 temperature/humidity sensor on STM32F4, supporting DMA transfers and power management",
  "Create a SPI NOR flash driver (W25Q128) for bare-metal ARM Cortex-M3 with wear levelling support",
  "Linux kernel driver for a custom PCIe FPGA card with DMA ring buffer and interrupt coalescing",
  "AUTOSAR MCAL CAN driver for TJA1043 transceiver on AURIX TC397, ASIL-B compliant",
  "Satellite SpaceWire (ECSS-E-ST-50-12C) link-layer driver for GR712RC with radiation-tolerant patterns",
];
