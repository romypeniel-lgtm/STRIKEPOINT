# Empires of the Age

Age of Empires IV-style browser RTS: procedural random maps, villagers and
resources, ages and landmarks, Sacred Sites and relics, AI opponent, and
5-digit room-code multiplayer with mic voice chat (PeerJS/WebRTC).
Landscape, fullscreen borderless.

Play: https://romypeniel-lgtm.github.io/STRIKEPOINT/empires/

Hosted free on GitHub Pages (in the STRIKEPOINT repository, under `empires/`,
so STRIKEPOINT itself is untouched). Game code in `index.html`; libraries
stream separately from `assets/` (PeerJS, three.js) so the page itself stays
small and assets cache between visits. Real 3D models stream from
`assets/models/` when present; the game falls back to procedural models
until they are added.
