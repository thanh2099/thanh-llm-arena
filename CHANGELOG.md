# Changelog

All notable changes to **Thanh'S LLM Arena** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.8.0] - 2026-12-30

### Added
- **GPT-6 Luna (`4454a13`, `c0eae83`):** Added `gpt-6-luna` via OpenCode Go Responses API (`https://opencode.ai/inference/go/openai/v1/responses`) with new `openai-responses` streaming adapter and `parseOpenAIResponsesSSEData` parser supporting `response.output_text.delta` and reasoning summary deltas, plus automatic failover to OpenRouter (`openai/gpt-6-luna`) and OpenCode Go (`glm-5.3-flash`).
- **Gemini 4 Argon (`c0eae83`):** Added `gemini-4-argon` via OpenCode Go Chat Completions API (`https://opencode.ai/inference/go/openai/v1/chat/completions`) with automatic failover to OpenRouter (`google/gemini-4-argon`) and OpenCode Go (`glm-5.3-flash`).
- **Balance Failover Formatting (`4454a13`):** Added clean `402 BALANCE_EMPTY` failover reason formatting in `src/server/routes/chat.ts`.
- **Workspace Rules (`AGENTS.md`):** Added persistent workspace rules enforcing automatic `CHANGELOG.md`, `changeLog.txt`, and `promptUsed.html` sync on every commit, OpenCode Go endpoint defaults, and security invariants.

---

## [1.7.0] - 2026-11-20

### Added
- **Image Generation (`bd2d8cb`):** Added **Gemini 3.1 Image Gen** (`gemini-image`) backed by OpenRouter's `google/gemini-3.1-flash-lite-image` with automatic failover to `google/gemini-3.1-flash-image` and `google/gemini-2.5-flash-image`.
- **Auto Image-Prompt Routing (`bd2d8cb`):** Added `isImageGenerationPrompt()` so image creation prompts automatically route to `gemini-image` (while keeping HTML/CSS/SVG/code prompts on coding models).
- **Inline Image Preview, Download & Export (`bd2d8cb`):** Generated images render inline with `[DOWNLOAD .JPG]` and `[OPEN]` buttons, embed in `.html` exports, and use a `localStorage` quota guard to prevent storage overflow.

---

## [1.6.0] - 2026-11-14

### Added
- **Kimi K3 & Gemini 4 Hydrogen (`39424c0`, `eecef92`):** Added `kimi-k3` (`moonshotai/kimi-k3`) and `gemini-4-hydrogen` (`google/gemini-4-hydrogen`) via OpenRouter with thinking trace support.
- **Plain Text & HTML Export (`bd944e0`):** Added `[COPY]`, `[SAVE .TXT]`, and `[SAVE .HTML]` export for single turns and full threads including reasoning traces (`src/client/lib/exporter.ts`).

### Fixed
- **Multimodal Image Attachments (`231b3d5`):** Fixed image attachment serialization across Anthropic, OpenAI, and Gemini vision routes and auto-rerouting of non-vision models.
- **Cloudflare Pages/Workers Compatibility (`bf3ed4b`):** Removed Netlify-only `public/_redirects` in favor of `netlify.toml` + runtime `apiConfig.ts`.

---

## [1.5.0] - 2026-10-26

### Added
- **24/7 Render Self-Keep-Alive (`20b5a2f`):** Automatically pings `RENDER_EXTERNAL_URL/api/health` every 12 minutes so free-tier Render containers stay warm 24/7.
- **Browser Preconnect & Page-Load Warmup (`9579134`):** Added `<link rel="preconnect">` and `<link rel="dns-prefetch">` in `index.html`, a `<1ms` `GET /api/health` route, and automatic background warmup pings on page mount + every 4 minutes while the tab is open.
- **10-Minute Endpoint Circuit Breaker (`9579134`, `20b5a2f`):** Tracks failing or timed-out upstream endpoints in memory for 10 minutes so subsequent messages skip unhealthy primaries with `0ms` wasted wait.

### Changed
- **Faster First-Token Failover (`20b5a2f`):** Tightened default first-token timeout from `6.0s` to `2.8s`.
- **Smart Router & Model Targets (`9579134`):** Updated `space-bunny` primary target to `minimax-m3.1-flash-free` (replacing deprecated ID), routed general `Auto` prompts directly to `glm-5.3-flash` (`~680ms` TTFT), and added OpenCode Go secondary fallbacks across models.
- **Debounced Thread Storage (`9579134`):** Debounced `localStorage` thread writes to `400ms` during active streaming to prevent main-thread UI stalls.

---

## [1.4.0] - 2026-10-18

### Added
- **Mobile Off-Canvas Navigation:** Implemented responsive slide-out navigation drawer with smooth backdrop blur for viewports $\le$ 768px (Android and iOS).
- **Mobile Hamburger Button:** Added dedicated `☰` trigger in the top company banner to open and close sidebar history on phone screens.
- **Dynamic Viewport Height (`100dvh`):** Added dynamic viewport units to prevent Android/Chrome address bar shifts and ensure the bottom composer is always pinned to the screen.

### Fixed
- **Markdown List Indentation:** Fixed an issue where ordered list numbers (e.g. `10.`) clipped outside the container by adding `28px` list padding, `7px` item separation, and `18px` divider margins.
- **Message Card Breathing Room:** Increased chat card padding to `18px 24px` for comfortable readability across mobile and desktop displays.
- **Mobile Layout Squeezing:** Fixed mobile layout collapse where the desktop sidebar previously occupied 65% of small screens; sidebar now defaults to closed on mobile.

---

## [1.3.0] - 2026-10-18

### Added
- **Dual-Cloud Production Deployment:**
  - **Render Web Service:** Hosted Express streaming backend on Render (`https://thanh-llm-arena.onrender.com`) bound to `0.0.0.0` with wildcard CORS support.
  - **Netlify CDN Frontend:** Distributed Vite production bundle with automated GitHub continuous deployment.
- **Direct & Proxy Dual-Routing:** Configured client-side runtime API discovery (`apiConfig.ts`) combined with `netlify.toml` and `public/_redirects` proxying (`/api/*` $\to$ Render backend).
- **Automated Deploy Script:** Added `"start": "tsx src/server/index.ts"` to `package.json` for one-click cloud runtime starts.

### Fixed
- **HTTP 404 on Chat Stream:** Resolved relative path routing errors on static CDN hosts by resolving `apiConfig` to the live backend URL in production.

---

## [1.2.0] - 2026-10-18

### Added
- **Fixed Top Company Banner:** Mounted persistent enterprise header banner at the very top middle of the main screen (`.workspace-main`), visible across both hero landing and chat threads.
- **Enterprise Brand Assets:** Integrated generated high-resolution banner graphics and monogram icon for **"Thanh'S LLM Arena"**.
- **Header Telemetry & Security Lock:** Surfaced live arena indicators (`● LIVE ARENA`), network matrix (`OPENCODE · GEMINI · OPENROUTER`), model status (`6 ACTIVE + AUTO`), and direct access to admin settings.

### Changed
- **Streamlined Landing Layout:** Removed redundant inner hero banner graphic to let the fixed top company banner act as the primary visual anchor.

---

## [1.1.0] - 2026-10-18

### Added
- **Password Protection (`thanh2099`):** Protected Settings modal and backend provider status endpoint behind admin passkey `thanh2099`.
- **Session Authentication:** Added `sessionStorage` caching (`thanh_admin_auth_v1`) with instant lock toggle in sidebar and header.
- **Widescreen Workspace Layout:** Expanded maximum chat thread and composer width to `min(94vw, 1500px)` for high-density modern monitors.
- **Keyboard Shortcut:** Added <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> shortcut to open the authenticated Settings modal.

### Changed
- **Prose & Editor Typography:** Tuned font sizes to compact 13px/13.5px body copy with tabular monospace telemetry badges.

---

## [1.0.0] - 2026-10-17

### Added
- **Initial Release:** Complete Arena.ai + Antigravity Direct Chat clone.
- **7 Model Catalog:** Support for `auto`, `beam-free`, `deepseek-v4.1-flash`, `glm-5.3-flash`, `space-bunny`, `gemini-3.8-flash`, and `qwen3.8-flash`.
- **Tri-Provider Streaming Proxy:** Real-time Server-Sent Events (SSE) streaming supporting OpenAI (`reasoning_content`), Anthropic (`thinking_delta`), and Gemini (`thought: true`) protocols.
- **Zero-Drop Failover Engine:** Automatic cascading failover across OpenCode Go, Google Gemini, and OpenRouter upon HTTP 401, 429, 500, or stream timeout.
- **Technical Broadsheet Dark Theme:** Editorial dark aesthetic using `#09090b` canvas, hairline borders (`#27272a`), `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono`.
- **Antigravity Multi-Row Composer:** Attachment strip (images + files), model selector dropdown, routing override pills, and stop button.
- **Interactive Features:** Collapsible reasoning trace drawer (`▸ THINKING TRACE`), copyable syntax-highlighted code blocks, localStorage thread history with rename/delete.
