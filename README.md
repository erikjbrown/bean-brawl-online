# Bean Brawl Online

An original browser-based online versus falling-bean puzzle game. It uses original presentation and does not include Sega characters, artwork, code, or music.

## Run locally
1. Install Node.js 18 or newer.
2. Run `npm install`, then `npm start`.
3. Open http://localhost:3000.

## Deploy
Deploy this folder to a Node.js host supporting persistent WebSocket connections. Set the start command to `npm start`. Both players open the same HTTPS URL and enter the same room code.

This starter keeps rooms in memory. For a public production service, add rate limiting, reconnect handling, server-authoritative game simulation, and persistent matchmaking.

## Controls
- Left / Right arrows: move
- Down arrow: soft drop
- Z / X: rotate
- Space: hard drop
- Touch controls are available on mobile
