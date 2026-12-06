import { checkPass, ask, parseJson } from "./_anthropic.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!checkPass(req, res)) return;
  const { text, prompt, grammar } = req.body || {};
  if (!text || String(text).length > 600) return res.status(400).json({ error: "Write a sentence first." });
  const q = `You are a warm, precise Japanese tutor. The learner is around JLPT N4 and is practising: ${String(grammar || "").slice(0, 400)}.
Prompt they answered: "${String(prompt || "").slice(0, 300)}"
Their answer: "${String(text)}"
Reply with JSON only: {"ok": true if it is already natural and correct, "corrected": "natural corrected sentence with the same meaning, polite style (keep theirs if correct)", "kana": "full reading in hiragana", "english": "English translation", "notes": ["up to 3 short notes in English explaining each fix or a more natural alternative; [] if perfect"]}`;
  try {
    res.status(200).json(parseJson(await ask(q, 1200)));
  } catch (e) {
    res.status(e.status && e.status < 600 ? e.status : 500).json({ error: e.message || "Failed" });
  }
}
