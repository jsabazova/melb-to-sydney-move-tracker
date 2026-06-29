# CLAUDE.md — project context for Claude Code

## What this is
A static, single-page relocation/landlord-prep tracker. Pure HTML/CSS/JS, **no build
step, no package manager, no framework**. Do not add a bundler, React, or dependencies
unless explicitly asked — keep it openable as a bare `index.html`.

## File map
- `index.html` — markup only (header, telemetry cells, controls, empty `#board` + `#team-grid`).
- `styles.css` — all CSS. Design tokens are CSS variables in `:root` at the top
  (`--ground`, `--accent`, per-epic colours like `--ac`, `--syd`, etc.).
- `data.js` — **all content**: `EPICS`, `MONTHS`, `TICKETS`, `PARTIES`, `MOVE_TARGET`.
  These are plain globals loaded before `app.js`.
- `app.js` — rendering + interaction. Builds ticket/group HTML strings, handles the
  epic/month toggle, the critical-path and hide-done filters, the timeline rail,
  markdown export, and localStorage persistence (key `jay-relo-tracker-v1`).

## Data model
Ticket row in `TICKETS`: `[id, epic, title, month, prio, crit, time, note, who]`
- `epic`: key from `EPICS`
- `month`: one of `MONTHS` (`Jul`/`Aug`/`Sep`/`Oct`)
- `prio`: `High` | `Med` | `Low` | `Opt` | `Date`
- `crit`: boolean — counts toward "critical path left"
- `time`: boolean — renders the time-sensitive flag
- `who`: string contact, or `'—'` for none

Party row in `PARTIES`: `[name, role, statusClass, statusLabel]` where `statusClass`
is `confirmed` | `likely` | `open` | `bundled`.

## Common tasks
- **Add a ticket** → append a row to `TICKETS` in `data.js`. Nothing else needed.
- **Add an epic** → add to `EPICS`, add a matching `--<key>` colour var in `styles.css`.
- **Change the move date / countdown** → `MOVE_TARGET` in `data.js` and the rail range
  (`start`/`end`) in `buildRail()` in `app.js`.
- **Restyle** → edit the `:root` tokens in `styles.css` first; components read from them.

## Conventions
- HTML is built as strings in `app.js`; user-facing text is escaped via `esc()` — keep using it.
- Keep it accessible: checkboxes have aria-labels, focus-visible is styled, reduced-motion respected.
- No external runtime deps; Google Fonts is the only network resource.
