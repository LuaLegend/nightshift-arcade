# NightShift Arcade — Version 2

A static, responsive browser-game discovery and launch website. Built for GitHub Pages or another static host; no build step, package manager, backend, or paid service is required.

## Files

- `index.html` — home page and catalogue
- `play.html` — internal game information / launch page
- `styles.css` — responsive Steam-inspired dark interface
- `games.js` — catalogue data and official game destinations
- `app.js` — search, genre filters, sorting, saved games
- `player.js` — internal game detail and official launch flow
- `COPYRIGHT.md` — ownership boundary and third-party attribution notes

## Publish

1. Extract this ZIP.
2. Open your NightShift Arcade GitHub repository.
3. Replace the old site files with the contents of this folder. Keep the folder contents at the repository root, not nested inside another folder.
4. Commit the changes.
5. Wait for your hosting provider to finish deploying, then refresh the site. If your host caches assets, use a hard refresh or wait for its cache to expire.

This is a static site. GitHub Pages can host it from a public repository on GitHub Free. If you need the source repository to remain private, use a static host that supports private Git integrations.

## Add a game

Add one object to `window.NIGHTSHIFT_GAMES` in `games.js` with these fields:

- `id`, `title`, `genre` (array), `studio`, `description`, `tags`
- `symbol` and `cover` (CSS gradient used for the card artwork)
- `mode`, `url` (official playable page), `source` (creator/source page), `license`
- `featured` (true/false)

The game card opens `play.html?id=<id>`. The play page then launches the official game URL in a new tab. This avoids pretending that a third-party game is locally hosted or forcing it into an iframe that the developer may block.

## Important game hosting note

The current catalogue links to real games hosted by their creators or established hosts. It does not bundle their source code or assets. The play page is an internal NightShift game page. 2048 is configured to run in an embedded frame, with an official-site fallback; other titles launch at the destination listed in `games.js`. This is intentional: some browser games rely on their own servers, authentication, anti-cheat, WebGL setup, or frame restrictions.

Before self-hosting any third-party game, check the exact repository licence and any separate asset, music, font, or trademark terms. Retain all notices and comply with copyleft requirements where applicable.

## Browser support

Modern Chrome, Edge, Firefox and Safari. Some games require WebGL/WebAssembly or a keyboard and mouse. A few third-party games may not be optimised for phones.

## Test

Run the dependency-free catalogue tests with `npm test`. The test command requires Node.js 18 or newer.
