# CLAUDE.md

Password-protected, interactive campaign map for a private Warhammer 40k group: planets, sectors, factions, players, improvements and battles. Static page plus one Cloudflare Worker for auth and storage.

UI text, code comments, README and commit messages are in **German**; keep it that way.

## Layout

- `index.html`: the whole frontend (CSS, markup, vanilla JS in one script block)
- `data.js`: `window.DATA={map:…}`, public map settings only (image, `showLabels`, `sectorLabels`)
- `worker/worker.js`: Cloudflare Worker, backed by a KV namespace bound as `KV`
- `assets/`: map image and faction icons
- `README.md`: setup and maintenance guide for the owner (partly outdated, see below)

## Running and deploying

There is no build step, package manager, linter or test suite. Verify changes in a browser.

- Serve the folder with any static server. The page always needs a reachable Worker: there is no offline or read-only mode.
- `const API` in `index.html` points at the **production** Worker. A local page therefore shows live data, and "Speichern" or an image upload changes it for everyone. Don't save while testing. If the Worker's `ALLOWED_ORIGIN` is restricted, localhost is blocked by CORS.
- The README describes deploying the Worker by pasting `worker.js` into the Cloudflare dashboard; there is no wrangler config. Committing a Worker change does not deploy it, so tell the user when it must be redeployed.

## Data

All campaign data is one JSON document in KV under the key `data`. The browser loads it into the global `D`, admin edits mutate `D` in place, and `save()` PUTs the whole document. There is no merging or validation: the last save wins.

| Field | Shape |
|---|---|
| `map` | always overwritten by `data.js` on load |
| `factions[]` | `id, name, icon, color, vp` (Siegpunkte), `lp` (Logistikkrieg-Punkte, 0–60, missing = 0), optional `mercenary` / `leader` |
| `sectors[]` | `id, name, bonus` |
| `planets[]` | `id, name, sector, x, y` (percent of the image), `owner` (faction id or null), `strength` 0–3, `properties[]` `{title, text, struck?}`, `history[]` `{date, title, text, images[]}` |
| `players[]` | `id, name, faction, army`, booleans `field, mobile, rules, tgm` |
| `improvements[]` | `title, text, players[]` (player ids) |
| `phases[]` (newest first) | `name, note, attacks` `{factionId: n}`, `matches[]` |
| `matches[]` | `type` (`battle` / `undefended`), `planet` (id), `primary`, `a[]`, `b[]`, `winner` (faction id or null), `note` |

- Match sides `a`/`b` hold player ids **or** inline `{name, army, faction}` objects (guests and deleted players). Resolve them with `PP()`.
- Mercenary and leader factions cannot own planets. Use `CF()` for the factions that can.
- A neutral planet has `owner: null` and `strength: 0`; keep the two in sync (`setO`, `setS`).
- A match without a `winner` is open and gets a ⚔️ marker on its planet.
- `sectorLabels` in `data.js` is keyed by sector id and positions the clickable areas over names that are drawn into the map image. A new map image may require adjusting these and the planets' `x`/`y`. Planet positions live in KV and have no edit UI.
- Live data may predate a new field, so default it in `load()`, as is done for `improvements` and `phases`.

## Frontend

- Startup: `load()` → password gate if there is no valid token → fetch `/data` → `all()` renders everything.
- Each view has a render function that rebuilds its `innerHTML`: `map`, `legend`, `fac`, `imp`, `bat`, `sector`, `detail`. They branch on the global `admin` to show inputs instead of text. Change `D`, then call the affected renderers.
- Text inputs update `D` in `oninput` without re-rendering, because a re-render would drop focus. Structural changes do re-render.
- Inline handlers address data by array index (`D.players[3]`), so anything that reorders an array must re-render.
- Routing is by hash in `route()`: `#fraktionen`, `#verbesserungen`, `#schlachten`, `#impressum`, `#planet-<id>`, `#sektor-<id>`; anything else is the map.
- Main globals: `CP`/`CS` current planet/sector, `hl` highlighted faction, `v` pan/zoom, `vt` visitor token, `pw` admin password. Lookups: `F` faction, `S` sector name, `PI` player.

### Escaping

Values from `D` must go through a helper before entering HTML:

- `esc()` for text and **double-quoted** attributes (it does not escape single quotes)
- `jsq()` for strings inside inline handlers
- `url()` for image sources: allows only https or relative paths, and appends the visitor token to Worker images
- `col()` for colors, `num()` / `st()` / `lp()` for numbers

## Worker API

| Route | Access |
|---|---|
| `POST /view-login` (`X-View-Password`) → `{token}` | visitor or admin password |
| `GET /data`, `GET /img/<id>` | `X-View-Token` or `?t=`, or admin |
| `POST /auth`, `PUT /data`, `POST /img` → `{url}` | `X-Admin-Password` |

- `ADMIN_PASSWORD` and `GENERAL_PASSWORD` are read from Worker secrets, then from KV entries of the same name. Both are required.
- The visitor token is a hash of `GENERAL_PASSWORD`, so changing that password logs everyone out.
- New request headers or methods must be added to the CORS lists.
- Images are stored under `img:<uuid>`. Removing one from an entry does not delete it from KV.

## Privacy

Everything except the Worker's data is publicly served. Never commit player names, campaign data, backups or passwords, and keep `noindex` and `robots.txt` in place.

## Outdated parts of the README

- **Restoring a backup by replacing `data.js` does not work.** `load()` uses only `map` from that file, and deleting the KV entry `data` leaves the page stuck at the password gate. It would also publish the player data. Instead, set the KV entry `data` to the backup's plain JSON, without the comment lines, `window.DATA=` and the trailing `;`. The comment that `backup()` writes into the file repeats the wrong instruction.
- `data.js` no longer holds start data, and the page is not a viewer without the Worker.
- The map is `assets/Map.jpeg`, not `assets/map.webp`. Icons are changed in the admin UI, and planet positions are not in `data.js`.
