---
description: Workspace rules for Thanh'S LLM Arena (commit doc sync, OpenCode Go routing, and security invariants).
---

# Thanh'S LLM Arena — Workspace Rules

## 1. Keep Changelog & Prompt Blueprint Updated on Every Commit
Whenever you commit code, model, UI, or deployment changes to this repository:
1. Update `CHANGELOG.md` (Keep a Changelog format) with the version/date, commit summary, and user-visible changes.
2. Update `changeLog.txt` with the date, revision details, and changes, then copy it to `public/changeLog.txt`.
3. Update `promptUsed.html` whenever architecture, models, protocols, layout, or deployment steps change, then copy it to `public/promptUsed.html`.
4. Run `npm test` and `npm run build` before committing so `dist/` stays up to date for both Netlify Drop and GitHub auto-deploy.

## 2. OpenCode Model Endpoints & Failover
- When adding or updating OpenCode models in `src/server/config/models.ts`, use the **OpenCode Go** subscription endpoints first:
  - Chat Completions: `https://opencode.ai/inference/go/openai/v1/chat/completions`
  - Responses API: `https://opencode.ai/inference/go/openai/v1/responses`
  - Anthropic API: `https://opencode.ai/inference/go/anthropic/v1/messages`
- Do **not** default to `/inference/openai/v1/...` unless explicitly requested, as those endpoints bill against a separate credit balance (`HTTP 402` when empty).
- Always configure an OpenRouter fallback (and an OpenCode Go `glm-5.3-flash` secondary fallback where applicable).

## 3. Branding & Security Invariants
- Brand name must strictly be **"Thanh'S LLM Arena"**.
- Keep admin settings and `GET /api/providers/status` protected by the configured passkey (`thanh2099`).
- Never commit `.env`, `adminPass.txt`, or raw API keys to git.
