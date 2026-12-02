/** Offline localization contracts: the real provider boundary, UI, and machine keys. */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { createFauxCore, fauxAssistantMessage, fauxText, type TranscriptContext } from "@earendil-works/pi-ai";
import { renderToStaticMarkup } from "react-dom/server";
import type { PiEngine } from "../src/agent/models.ts";
import { AbortTurnBody } from "../components/abort-turn-dialog.tsx";
import { FACTORY_SETTINGS } from "../src/core/settings.ts";
import { deepgramListenUrl, isDictationLanguage } from "../src/core/dictation.ts";

const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "lh-pt-br-"));
const previous = { LH_DATA_DIR: process.env.LH_DATA_DIR, LH_AUTH_FILE: process.env.LH_AUTH_FILE };
process.env.LH_DATA_DIR = path.join(temporary, "data");
process.env.LH_AUTH_FILE = path.join(temporary, "auth.json");
fs.writeFileSync(process.env.LH_AUTH_FILE, "{}");
after(() => {
  for (const [key, value] of Object.entries(previous)) {
    if (value === undefined) delete process.env[key]; else process.env[key] = value;
  }
  fs.rmSync(temporary, { recursive: true, force: true });
});
const { createTeacherAgent, createPracticeAgent } = await import("../src/agent/teacher-agent.ts");
const { runSubagent } = await import("../src/agent/subagents/pi-run.ts");
const { streamSideAnswer } = await import("../src/agent/side-chat.ts");
function fixture() {
  const core = createFauxCore({ tokenSize: { min: 64, max: 64 } });
  core.setResponses([fauxAssistantMessage([fauxText("Resposta de teste.")])]);
  const requests: TranscriptContext[] = [];
  const engine: PiEngine = {
    model: core.getModel(),
    streamFn: (model, context, options) => {
      requests.push(structuredClone(context));
      return core.streamSimple(model, context, options);
    },
  };
  return { engine, requests };
}
for (const kind of ["teacher", "practice", "background", "side"] as const) {
  test(`pt-BR reaches the real ${kind} provider request without translating tool keys`, async () => {
    const { engine, requests } = fixture();
    if (kind === "teacher") await createTeacherAgent(undefined, { engine }).prompt("Teste offline.");
    if (kind === "practice") await createPracticeAgent({ chatId: "test", chatStore: { getChat: () => null } }, { engine, tools: {} }).prompt("Teste offline.");
    if (kind === "background") await runSubagent([], { engine, systemPrompt: "Keep JSON identifiers unchanged.", messages: [{ role: "user", content: "Teste offline.", timestamp: Date.now() }] });
    if (kind === "side") await streamSideAnswer({ engine, instructions: "Answer the side question.", turns: [{ role: "user", text: "Teste offline." }] });
    assert.ok(requests.length > 0);
    for (const request of requests) {
      assert.match(request.messages.filter(m => m.role === "system").map(m => typeof m.content === "string" ? m.content : m.content.map(p => p.text).join("\n")).join("\n"), /português do Brasil/);
      assert.match(request.messages.filter(m => m.role === "system").map(m => typeof m.content === "string" ? m.content : m.content.map(p => p.text).join("\n")).join("\n"), /chaves JSON/);
    }
    if (kind === "teacher") assert.ok(requests[0]!.messages.some(m => m.role === "system" && m.toolsAdded?.some(tool => tool.name === "quiz")));
  });
}

test("Portuguese abort copy preserves the destructive action and technical test IDs", () => {
  for (const mode of ["turn", "question", "problem"] as const) {
    const html = renderToStaticMarkup(<AbortTurnBody mode={mode} onClose={() => {}} onConfirm={() => {}} />);
    assert.match(html, /Cancelar/);
    assert.match(html, /abort-turn-confirm/);
    assert.match(html, /destructive/);
    assert.doesNotMatch(html, /Abort this turn|Dismiss this question|Discard this problem/);
  }
});

test("dictation defaults to Brazilian Portuguese and preserves Deepgram's language protocol", () => {
  assert.equal(FACTORY_SETTINGS.dictation.language, "pt-BR");
  assert.equal(isDictationLanguage("pt-BR"), true);
  const url = new URL(deepgramListenUrl(FACTORY_SETTINGS.dictation.language));
  assert.equal(url.searchParams.get("language"), "pt-BR");
  assert.equal(url.searchParams.get("model"), "nova-3");
});
