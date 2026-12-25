# Nandita Nair, design portfolio

Static "explore the city" site: you sink through the clouds into an animated city video, then click pins to open each section. Plus one Vercel serverless function for Dot, the chat bot.

- `index.html`: the page (layout, styles, city, loading screen, case study pages)
- `content.js`: all editable text, projects and links
- `art.js`: project card drawings
- `proto/`: the Lesson Planner case study page and its working prototype
- `img/`, `video/`: images and the city video
- `dc-lite.js`: small rendering runtime
- `api/ask.js`: Dot's chat, plus the live Lesson Planner prototype (`mode: "planner"`, prompt in `api/_planner-prompt.js`, generated from `proto/planner-prompt.js`) (needs `ANTHROPIC_API_KEY` set in Vercel project settings, never in code)

Deploy: import this repo in Vercel. No build step needed.
