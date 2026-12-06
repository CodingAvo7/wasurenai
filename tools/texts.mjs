// Builds tools/audio-texts.json: every fixed Japanese line the app can play, as [text, voice].
// voice "b" = second speaker in a 会話 (uses VOICE_ID_B if set). Run: node tools/texts.mjs
import fs from 'node:fs';
const window = {};
for (const f of ['l31.js', 'l32.js', 'l33.js', ...fs.readdirSync('.').filter(f => /^l\d+\.js$/.test(f) && !['l31.js','l32.js','l33.js'].includes(f)), 'stories.js'])
  if (fs.existsSync(f)) new Function('window', fs.readFileSync(f, 'utf8'))(window);
// Must match sayText() in index.html.
const sayText = t => String(t || '').replace(/\{([^|}]+)\|[^}]*\}/g, '$1').replace(/\[[^\]]*\]/g, '').replace(/[～〜]/g, '').replace(/[\s　]+/g, '').trim();
const fnv = t => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(t)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
const out = new Map();
const add = (t, v = 'a') => { t = sayText(t); if (!t || /[A-Za-z]/.test(t) || out.has(t)) return; out.set(t, v); };
const packs = Object.keys(window).filter(k => /^L\d+$/.test(k)).map(k => window[k]);
for (const p of packs) {
  const roles = (p.kaiwa && p.kaiwa.roles) || [];
  (p.kaiwa ? p.kaiwa.lines : []).forEach(l => add(l[1], roles.indexOf(l[0]) === 1 ? 'b' : 'a'));
  (p.grammar || []).forEach(g => (g.ex || []).forEach(e => add(e[0])));
  (p.vocab || []).forEach(v => add(v[1]));
  (p.conj || []).forEach(c => add(c[2]));
  (p.speak || []).forEach(s => { add(s[1]); add(s[3]); });
  (p.cloze || []).forEach(z => add(z[1] + z[2] + z[3]));
  (p.mix || []).forEach(m => { add(m[0]); add(m[2]); });
  (p.prompts || []).forEach(q => add(q[0]));
}
for (const s of window.STORIES || []) {
  s.lines.forEach(l => { add(l[0]); (l[0].match(/\{[^}]+\}/g) || []).forEach(w => add(w.slice(1, -1).split('|')[1])); });
  (s.qs || []).forEach(q => { add(q[0]); add(q[1]); (q[0].match(/\{[^}]+\}/g) || []).forEach(w => add(w.slice(1, -1).split('|')[1])); });
}
const list = [...out].map(([t, v]) => [t, v]);
fs.writeFileSync('tools/audio-texts.json', JSON.stringify(list));
const missing = list.filter(([t]) => !fs.existsSync('audio/' + fnv(t) + '.mp3'));
console.log(`${list.length} lines, ${missing.length} need voicing (${missing.map(x => x[0]).join('').length} characters)`);
