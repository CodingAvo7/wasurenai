# 忘れない Wasurenai

A wagashi-café study app for retaining Minna no Nihongo lessons: spaced-repetition review across all lessons, speaking drills, role-play of each 会話, personal sentences checked by Claude, and "Ask Matcha" for questions. New lessons are added by photographing the pages.

- `index.html`, `l31.js`, `img/`: the static app (progress is kept in the browser's local storage)
- `api/extract.js`: turns lesson photos into a lesson pack
- `api/check.js`: checks a sentence you wrote
- `api/ask.js`: the Ask Matcha chat

Vercel environment variables: `ANTHROPIC_API_KEY` (required for the AI features) and `APP_PASSCODE` (recommended; enter the same passcode in the app's Settings).

## Lessons and stories
Lessons 31–33 are built in (`l31.js`, `l32.js`, `l33.js`); graded stories are in `stories.js` (markup `{surface|reading|meaning}` makes a tappable word). Lessons imported from photos in the app are stored on the device only.

## Audio (ElevenLabs)
Same approach as Xiao Long Bao: every fixed Japanese line ships as an MP3 in `audio/`, named by an FNV-1a hash of the text, so sound plays even when an iPhone is on silent. Anything without a clip falls back to the device voice.

1. Add the repo secret `ELEVENLABS_API_KEY` (Settings → Secrets and variables → Actions).
2. Actions → **Make audio (ElevenLabs)** → Run workflow with a Japanese voice ID (optional second voice for the other speaker in each 会話; type `kaiwa` in "only" to voice just the dialogues).
3. The workflow commits the clips and updates the clip list in `index.html`. Only new lines are voiced on later runs.

`node tools/texts.mjs` lists every line (and how many characters still need voicing).
