# Empires of the Age

Age of Empires IV-style browser RTS with a Manor Lords-inspired village
layer: procedural island maps with a coast-to-coast river, villagers and
resources, fishing docks and warships (including fire, boarding and repair
ships), ages and landmarks, Sacred Sites and relics, seven civilizations
(including India, Japan and the Ottomans) with per-civilization heroes,
randomized characters, direct character control, trade carts and diplomacy,
stronger walls/gates and castle upgrades, minimisable HUD, Play Alone,
TPP zoom, and an AI opponent (Rusher/Boomer/Turtler/Balanced personalities,
up to Legendary difficulty).

Also included: save/load slots with autosave and export/import codes, a
2.5D isometric map editor with mirror fairness, share/import map codes and
a live 3D miniature preview, all seasons with weather and day/night,
120 FPS mode and heat saver, music and unit voice lines, smoother movement
animation, burgage plots with fenced gardens, field strips and curved dirt
paths, and visual upgrades across terrain, water, forests, buildings,
units, battle effects, destruction, sky/light, village life, road wear,
camera/photo mode and the painted minimap. Multiplayer uses 5-digit room
codes with mic voice chat (PeerJS/WebRTC). Landscape, fullscreen borderless.

Latest update: Manor Lords village visuals with procedural PBR materials,
weathering and distance LOD, plus a Graphics settings sheet (menu and HUD,
saved on device). Optional Life Mode (Off/Light/Full) — people are born,
grow up, form families, work jobs, age, retire and die — and all 16
village systems in 3 stages (Village core: supply chains, farming/livestock,
housing, taxes/treasury, logistics; People: health, education,
religion/festivals, crime/law, army life; World: disasters, wildlife,
dynamic trade, diplomacy, maintenance/decay, village politics), with a
Village overview sheet. Play Alone auto-selects Full life + All 16; normal
RTS defaults to Light + Stage 1. Animal/winter textures, HUD overlaps,
camera clipping and performance were fixed in the same update.

Play: https://romypeniel-lgtm.github.io/STRIKEPOINT/empires/

Hosted free on GitHub Pages (in the STRIKEPOINT repository, under `empires/`,
so STRIKEPOINT itself is untouched). Game code in `index.html`; libraries
stream separately from `assets/` (PeerJS, three.js) so the page itself stays
small and assets cache between visits. Real 3D models (KayKit/Quaternius
CC0, see CREDITS.txt) stream from `assets/models/` — buildings/trees as
self-contained .gltf, characters/animals/cannons as base64 .glb.b64 decoded
in the browser. The start button waits for them (progress shown, 48 models);
procedural models are only a fallback if a file fails to load.
