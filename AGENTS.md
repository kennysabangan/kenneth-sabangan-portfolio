<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## UI and UX work

Read the relevant files in `.claude/skills/` before any UI or UX change:

- `enterprise-ui-anti-ai-slop`: the visual system and banned patterns. It wins if another skill disagrees.
- `ui-ux-screen-map-audit`: how to map, capture and audit every screen. Update `docs/SCREEN_MAP.md` when screens change.
- `impeccable`, `antislop-ui`, `shadcn`: upstream craft references. Only the listed reference files are vendored, not their CLIs or scripts.

Project rules:

- Light mode only. Real photos and real screenshots only. No horizontal scroll at 1280x800 or 390x844.
- The public name is always Kenneth Sabangan. The only public email is hello@scalesolving.com.
- Never link a private GitHub repository. `PublicRepo` in `config/site.ts` lists the only repositories the site may link to.
- `npm run lint` and `npm run build` must pass before a PR.
