# TTVBeastySC — Official Social Hub

A zero-build, dark neon gaming / esports creator social hub built with static **HTML, CSS, and vanilla JavaScript** for **TTVBeastySC** (Co-Founder of Living Gold RolePlay).

## Features

- **Creator Identity Hero**: Animated neon avatar ring, live status badge, Co-Founder of Living Gold RolePlay bio & tags, quick CTAs for Twitch & Beasty HQ Discord, and a 1-click **Copy Creator Code (`TTVBEASTYSC`)** bar with neon spark feedback.
- **Social Hub Bento Grid**: Featured cards for Twitch and YouTube plus Discord communities (`Beasty HQ` and Living Gold RolePlay), TikTok, X (Twitter), Instagram, Fortnite Creator Portal, and Music (`Zachary Marlow`).
- **Smart Twitch Live Stage**: Automatically embeds the live Twitch player and toggleable dark chat when served over `http://` or `https://` (and renders a polished Watch Live card when opened directly via `file://`).
- **Fortnite Creative Showcase**: Dedicated cards for Free-For-All, Box Fight Arenas, and Community Custom Lobbies, plus Support-A-Creator callout.
- **Music Spotlight & Stream Schedule**: Highlights `@ZacharyMarlowOfficial` with an animated neon equalizer alongside a customizable weekly stream lineup.

## Quick Start

1. **Open directly**: Double-click `index.html` to preview in any modern browser.
2. **Run locally (recommended for testing the live Twitch embed)**:
   ```bash
   python -m http.server 8080
   ```
   Or with Node:
   ```bash
   npx serve .
   ```
   Then open `http://localhost:8080`.

## Customizing Your Hub

All links, text, and schedule entries live in `config.js`:

- **Twitch channel**: Set `brand.twitchChannel` and the Twitch social URL in `config.js` to the channel name without `twitch.tv/`. The current channel is `ttvbeastysc`.
- **Avatar image**: Replace `assets/avatar.svg` or point `brand.avatar` to your own `.png` / `.jpg` / `.webp`.
- **Fortnite Island Codes**: Add any 12-digit code (e.g., `"1234-5678-9012"`) to `islandCode` in `config.js` to turn that map card button into a 1-click code copy button.
- **Business email & schedule**: Update `brand.businessEmail` and `schedule` in `config.js`.

## Hosting for Free

Upload the folder as-is (no build step required) to any static host:
- **GitHub Pages**
- **Netlify Drop** (`app.netlify.com/drop`)
- **Vercel** or **Cloudflare Pages**

---

© 2026 MooMooVoid. All rights reserved.
