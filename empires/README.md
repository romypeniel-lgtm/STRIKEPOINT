# Empires of the Age

Age of Empires IV-style browser RTS: procedural random maps, villagers and
resources, ages and landmarks, Sacred Sites and relics, AI opponent (Rusher/Boomer/Turtler/Balanced personalities, up to
Legendary difficulty), cinematic sky/ambient graphics, and 5-digit room-code multiplayer with mic voice chat (PeerJS/WebRTC).
Landscape, fullscreen borderless.

Play: https://romypeniel-lgtm.github.io/STRIKEPOINT/empires/

Hosted free on GitHub Pages (in the STRIKEPOINT repository, under `empires/`,
so STRIKEPOINT itself is untouched). Game code in `index.html`; libraries
stream separately from `assets/` (PeerJS, three.js) so the page itself stays
small and assets cache between visits. Real 3D models (KayKit/Quaternius CC0, see CREDITS.txt) stream from
`assets/models/` — buildings/trees as self-contained .gltf, characters/
animals/cannons as base64 .glb.b64 decoded in the browser. The start
button waits for them (progress shown); procedural models are only a
fallback if a file fails to load.
