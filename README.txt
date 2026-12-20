INVILOVE — DIGITAL INVITATION DESIGNER
=======================================

WHAT THIS VERSION DOES
- Removes checkout, cart, Safepay and all payment endpoints.
- Lets a client select an occasion, theme, card quantity and envelope style.
- Shows a live invitation preview while the client edits the details.
- Creates a ZIP package containing a standalone interactive invitation page, individual card HTML copies, JSON details and a README.
- Adds Bridal Shower as a dedicated occasion with a Blushing Bride theme.
- Adds My Gallery with browser-local save, reopen, download and remove actions, plus a JSON backup export. Gallery data stays on this device/browser unless backed up.
- Creates a shareable invitation URL. The recipient sees a full-screen envelope, opens it, then pulls the golden cord to unfold and reveal the invitation.
- Uses the supplied db.mp4 as a muted, looping hero background video.
- Adds a pull-cord interaction on the homepage and rectangular gold-glow buttons.
- Provides Groq AI invitation wording through a server-side API. The Groq key is never placed in browser JavaScript.

PROJECT FILES
- index.html / style.css / script.js: website and invitation designer.
- assets/db.mp4: supplied background clip.
- functions/api/generate.js: Cloudflare Pages Function for Groq AI.
- functions/api/health.js: safe health check (does not reveal the key).
- server.js: local Node/Express server with the same Groq API route.
- .env.example: local environment variable template.

LOCAL TEST (WINDOWS + VS CODE)
1. Install Node.js 18 or newer: https://nodejs.org/
2. Extract the ZIP and open this folder in VS Code.
3. Open Terminal > New Terminal.
4. Run: npm install
5. Copy .env.example and name the copy .env.
6. Put your Groq key after GROQ_API_KEY= in .env (local testing only).
7. Run: npm start
8. Open http://localhost:3000
9. Test the AI writing button, create an invitation, select quantity/envelope, download the ZIP, and open one invitation HTML file in a browser.

CLOUDFLARE DEPLOYMENT (Workers, deploy command: npx wrangler deploy)
wrangler.jsonc + worker.js serve the static site and /api/generate, /api/health. .assetsignore keeps server files private.
1. Push the project root to GitHub (index.html, wrangler.jsonc, worker.js, .assetsignore must sit in the repo root).
2. Cloudflare: Workers & Pages > your project > Settings > Build: Build command empty, Deploy command "npx wrangler deploy". The "name" in wrangler.jsonc (invilove4) must equal the project name.
3. Settings > Variables and Secrets (runtime, NOT Build variables): add secret GROQ_API_KEY (optional GROQ_MODEL).
4. Test https://YOUR-SITE/api/health -> {"ok":true,"service":"InviLove","aiConfigured":true}

IMPORTANT
- Do not upload .env or real API keys to GitHub.
- The browser only calls /api/generate. The secret is read by the server-side Pages Function.
- If the Cloudflare variable has a different name, either rename it to GROQ_API_KEY in Cloudflare or change the function to match the existing variable name.
- The ZIP download is a digital deliverable. It does not create printed cards or physical envelope delivery.
- Shareable invitation links work on the deployed website domain. For a local test, the link works only while the local server is running.
- This build uses HTML/CSS/JS invitation pages. For reliable sharing, deploy the updated site first, then generate links from the live domain.

GITHUB
Target repository: https://github.com/syedakamal308-githup/invilove1
Commit/push these project files to the repository root. Keep .env private.
