// LLMプロンプト評価ハーネス
// 依存なし・Ollama（無料ローカルLLM）で動く
//
// 使い方:
//   1. ollama serve  （別ターミナルで）
//   2. node evals/harness.mjs

const MODEL = "llama3.2";
const OLLAMA_URL = "http://localhost:11434/api/generate";

// ── テストケース定義 ──────────────────────────────────────
// prompt: LLMに投げる文字列
// assert: 出力を受け取り true/false を返す関数
const tests = [
  {
    name: "日本語で返す",
    prompt: "ポートフォリオサイトのキャッチコピーを1文で書いてください。",
    assert: (out) => /[ぁ-んァ-ン一-龥]/.test(out),
  },
  {
    name: "短すぎない（20字以上）",
    prompt: "ポートフォリオサイトのキャッチコピーを1文で書いてください。",
    assert: (out) => out.trim().length >= 20,
  },
  {
    name: "長すぎない（150字以内）",
    prompt: "ポートフォリオサイトのキャッチコピーを1文で書いてください。",
    assert: (out) => out.trim().length <= 150,
  },
  {
    name: "制作物紹介が日本語",
    prompt: `以下を50字以内で紹介してください。\nタイトル: タスク管理アプリ\n説明: ReactとTypeScriptで作ったTodoアプリ`,
    assert: (out) => /[ぁ-んァ-ン一-龥]/.test(out),
  },
];
// ─────────────────────────────────────────────────────────

async function callOllama(prompt) {
  const res = await fetch(OLLAMA_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: MODEL, prompt, stream: false }),
  });
  if (!res.ok) throw new Error(`Ollama error: ${res.status}`);
  const data = await res.json();
  return data.response?.trim() ?? "";
}

// 同じプロンプトを複数テストで使う場合はキャッシュ
const cache = new Map();
async function run(prompt) {
  if (!cache.has(prompt)) cache.set(prompt, await callOllama(prompt));
  return cache.get(prompt);
}

let passed = 0;
console.log(`\nModel: ${MODEL}  Tests: ${tests.length}\n${"─".repeat(40)}`);

for (const test of tests) {
  try {
    const output = await run(test.prompt);
    const ok = test.assert(output);
    if (ok) passed++;
    console.log(`${ok ? "✓" : "✗"}  ${test.name}`);
    if (!ok) {
      console.log(`   出力: "${output.slice(0, 80)}${output.length > 80 ? "…" : ""}"`);
    }
  } catch (e) {
    console.log(`!  ${test.name}  →  ${e.message}`);
  }
}

console.log(`${"─".repeat(40)}\n${passed}/${tests.length} passed\n`);
