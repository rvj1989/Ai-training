# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install && npm start` (or `npm run dev`, identical) serves the site at http://localhost:3000 (`PORT` env var overrides). Requires Node >= 20.
- There is no build step, linter or test suite configured.
- Health check: `GET /healthz`. Raw content as JSON: `GET /api/profile`.

## Architecture

A single-file Express app (`server.js`) that server-renders one portfolio page.

- **Content** lives only in `data/profile.json` (name, summary, links, stats, experience, skills, education). To change copy, edit the JSON; `server.js` requires it once at startup, so restart the server after edits.
- **Rendering**: `render()` in `server.js` builds the whole HTML page as a template string on each `GET /`. All interpolated values go through the `esc()` helper; keep using it for any new field. Section structure (nav, hero, stats, experience, skills, education, contact) is hard-coded there, so adding a new profile field means touching both the JSON and `render()`.
- **Styling**: `public/styles.css`, served statically with a 1h cache. Palette is split-complementary: navy `#0B1F3A` (~60%), teal `#0E8F83` (~30%), amber `#F2A541` (~10% accent). Fonts are Fraunces (headings) and Inter (body), loaded from Google Fonts in the `<head>`. The `theme-color` meta in `render()` duplicates the navy value.
- **Deployment**: `server.js` exports the Express `app` and only calls `listen` when run directly (`require.main === module`), so Vercel can use it as a serverless entry. `vercel.json` is just the schema stub. Deployed to Vercel as `jagadeesan-portfolio` (live at https://jagadeesan-portfolio-one.vercel.app) via file upload; Git integration is not linked.

## Notes

- The resume phone number is intentionally omitted from the public site; don't add it to `profile.json`.
- Develop on the branch assigned to the session (currently `claude/project-thread-72gxvb`); `main` did not exist when the repo was set up.
