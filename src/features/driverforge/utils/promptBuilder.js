import { TARGET_ENVS, OUTPUT_TYPES } from "./constants";

/**
 * Builds the full generation prompt from user inputs.
 * @param {Object} req
 * @param {string} req.nlRequirements
 * @param {string} req.hwSpecText
 * @param {string} req.svdContent
 * @param {string} req.regMap
 * @param {string} req.targetEnv  - one of TARGET_ENVS ids
 * @param {string[]} req.outputs  - array of OUTPUT_TYPES ids
 * @returns {string}
 */
export function buildPrompt({ nlRequirements, hwSpecText, svdContent, regMap, targetEnv, outputs }) {
  const envLabel = TARGET_ENVS.find((e) => e.id === targetEnv)?.label || targetEnv;
  const outputLabels = outputs
    .map((o) => OUTPUT_TYPES.find((x) => x.id === o)?.label)
    .filter(Boolean)
    .join(", ");

  return `You are an expert embedded systems engineer specialising in device driver development.

## Task
Generate a complete, production-quality device driver package based on the inputs below.

## Inputs Provided
${nlRequirements ? `### Natural Language Requirements\n${nlRequirements}\n` : ""}
${hwSpecText     ? `### Hardware Specification / Datasheet Excerpts\n${hwSpecText}\n` : ""}
${svdContent     ? `### SVD / IP-XACT Content\n${svdContent}\n` : ""}
${regMap         ? `### Register Map\n${regMap}\n` : ""}

## Target Environment
${envLabel}

## Required Outputs: ${outputLabels}

## Instructions
Produce ONLY the following sections, clearly delimited with markdown headers:

${outputs.includes("hal") ? `### HAL INTERFACE (hal_driver.h)
A clean C header defining the canonical HAL ops struct, typedefs, error codes, and config struct. Include doxygen comments.

` : ""}${outputs.includes("driver") ? `### DRIVER IMPLEMENTATION (driver.c / driver.h)
Full C implementation. Include:
- Register access macros from the spec
- Init / deinit lifecycle
- Read / write / ioctl ops
- Interrupt / DMA support if applicable
- ${targetEnv === "linux"   ? "file_operations struct, module_init/exit, copy_to/from_user" : ""}
- ${targetEnv === "rtos"    ? "Mutex/semaphore guards, task-safe wrappers" : ""}
- ${targetEnv === "autosar" ? "AUTOSAR naming convention, Det error reporting, Dem fault memory" : ""}
- ${targetEnv === "bare"    ? "Direct register MMIO, volatile-correct, no dynamic alloc" : ""}
Inline comments explaining every non-trivial step.

` : ""}${outputs.includes("tests") ? `### UNIT TESTS (test_driver.c)
Using Unity or CppUTest framework:
- Mock hardware register layer
- Test init success / failure paths
- Test read / write correctness with expected register state
- Test error injection (NACK, timeout, bus error)
- Test concurrent access if RTOS target
At least 8 distinct test cases.

` : ""}${outputs.includes("cert") ? `### COMPLIANCE DOCUMENTATION
Structured markdown covering:
- Traceability matrix (requirement → implementation → test)
- ${targetEnv === "autosar" ? "AUTOSAR SWS reference mapping, MISRA-C 2012 deviation list" : ""}
- ${targetEnv === "linux"   ? "Linux kernel coding style compliance notes, GPL-2.0 license header" : ""}
- Static analysis configuration (PC-lint / Polyspace / cppcheck rules)
- Code coverage targets and measurement approach
- Known limitations and assumptions

` : ""}Begin generation now. Be thorough, correct, and production-ready.`;
}

/**
 * Streams the driver generation via the Anthropic API.
 */
export async function streamDriverGeneration(prompt, onChunk, onDone, onError) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        stream: true,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `HTTP ${res.status}`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop();
      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const data = line.slice(6).trim();
          if (data === "[DONE]") continue;
          try {
            const parsed = JSON.parse(data);
            const text = parsed?.delta?.text || parsed?.content_block?.text || "";
            if (text) onChunk(text);
          } catch (_) {}
        }
      }
    }
    onDone();
  } catch (err) {
    onError(err.message);
  }
}
