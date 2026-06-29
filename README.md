# Balaclava → Sydney — Relocation Tracker

A single-page tracker for prepping my Balaclava apartment for rent and moving to Sydney.
No build step, no dependencies — plain HTML/CSS/JS. Ticks are saved in the browser
(`localStorage`).

## Run it

Just open `index.html` in a browser. Or serve it locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy (GitHub Pages)

1. Push to GitHub (see below).
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)`. Save.
4. Live at `https://<username>.github.io/balaclava-to-sydney-tracker/` in a minute or two.

## Files

| File | What it is |
|------|------------|
| `index.html` | Page structure + header/telemetry markup |
| `styles.css` | All styling and design tokens (CSS variables at top) |
| `data.js` | **The content** — tickets, parties, dates. Edit this most. |
| `app.js` | Rendering, filters, views, localStorage, markdown export |

## Editing tickets

All content lives in `data.js`. A ticket is one row in the `TICKETS` array:

```js
// [id, epic, title, month, prio, crit, time, note, who]
['MOV-9','MOV','Book end-of-lease clean','Oct','Med',false,false,'Bond-back clean for Balaclava.','Cleaner'],
```

- **epic** — one of the keys in `EPICS` (`AC`, `PR`, `PM`, `FIN`, `TAX`, `INS`, `SYD`, `MOV`, `TRIP`)
- **month** — `Jul` `Aug` `Sep` `Oct`
- **prio** — `High` `Med` `Low` `Opt` `Date`
- **crit** — `true` if it gates the October move (shows on the critical-path counter)
- **time** — `true` if it's time-sensitive (deadline / books out)
- **who** — contact/party, or `'—'` for none

Parties for the bottom panel live in the `PARTIES` array (status one of
`confirmed` / `likely` / `open` / `bundled`).

## Features

- Two views: **by epic** and **by month**
- Filters: critical-path-only, hide-done
- Live telemetry: % complete, items done, critical-path remaining, days-to-move
- Timeline rail with a marker at today's position
- **Copy as Markdown** to paste into Notion / issues / docs
- Persistent ticks per browser

## Notes

Tax and loan items are organising reminders, not financial advice — confirm specifics
with the broker and accountant.
