# 忘れない Wasurenai

A wagashi-café study app for retaining Minna no Nihongo lessons: spaced-repetition review across all lessons, speaking drills, role-play of each 会話, personal sentences checked by Claude, and "Ask Matcha" for questions. New lessons are added by photographing the pages.

- `index.html`, `l31.js`, `img/`: the static app (progress is kept in the browser's local storage)
- `api/extract.js`: turns lesson photos into a lesson pack
- `api/check.js`: checks a sentence you wrote
- `api/ask.js`: the Ask Matcha chat

Vercel environment variables: `ANTHROPIC_API_KEY` (required for the AI features) and `APP_PASSCODE` (recommended; enter the same passcode in the app's Settings).
