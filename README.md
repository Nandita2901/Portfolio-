# Nandita Nair, design portfolio

Static site with a Three.js daylight city behind the page, plus one Vercel serverless function for Dot, the chat bot.

- `index.html`: the page (layout, styles, 3D city)
- `content.js`: all editable text, projects and links
- `art.js`: project card drawings
- `dc-lite.js`: small rendering runtime
- `api/ask.js`: Dot's chat (needs `ANTHROPIC_API_KEY` set in Vercel project settings, never in code)

Deploy: import this repo in Vercel. No build step needed.
