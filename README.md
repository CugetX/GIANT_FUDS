# SURREAL FUDS // Magic Candy Machine Studio (V5.9)

Interactive 60FPS modular 3D-rig NFT studio and deterministic 1,111-supply collection forge for **SURREAL FUDS** (GIANT FUDS), built with Pure Native 32-bit RGBA artwork, live perspective-warped chest monitor portals, volumetric VFX auras, and bespoke 1/1 specials.

- **Live Studio**: https://surreal-fuds-candy-machine.vercel.app
- **Collection Supply**: `1,111` zero-duplicate ERC-721 tokens + `★ 1/1 SPECIALS` (`H01 Carol from HR`)

---

## Trait Roster (`352` Verified Runtime Assets — 100% 60FPS Motion Coverage)

| Category | Count | Highlights |
| --- | ---: | --- |
| **Exotic 4-Part Skins** (`S01`–`S20`) | 20 | Classic Mint, Obsidian Matte, Liquid Gold, Carrara Kintsugi, Volcanic Magma, Delft Porcelain, Chrome, Radioactive Jelly, Ice/Cardboard, Stained Glass/Newsprint, Gummy/Rust, Knitted Wool/TV Static, Panic Candle, Aquarium of Doubt (live swimming fish), Neon Tattoo Latex (flickering neon), Melting Verdigris Clocks, Receipt Ghost, Storm Cloud Cotton (live lightning), Swiss Cheese Conspiracy, Panic Wall (anti-gravity red paint) |
| **Eyes** (`E00`–`E23`) | 24 | 3D expressive eyes, Leica lenses, CRT monitors, Cabal lasers, Sherwood monocle, Lip Gaze, Zipper Peek, Square Pupil (`SELL` terminal), Drowning Window, Saturn Ring Eyes, Triple Reptile, Panic Sprinters, Spore Lids, Pitchfork Mob, Tear City Snow Globes, Sunny Side Panic, Stitched Wide Open |
| **Mouths** (`M00`–`M21`) | 22 | Snaggletooth, Deadpan, 24K Gold Grill, Stogie Grin, Zipper, Copium Mask, Cabal Wax Seal, Diamond Grill, HOOD Ticker, Fallout Tunnel, Atomic Disco Mouth, Mutant Eye Teeth Maw, Toxic Tape Ocean, Fly Swarm Eye Mouth, Mutant Hand Escalator, Hazard Megaphone Pile, Out-of-Hope Void, Rotten Birthday Balloon, Quarantine Letterbox, Radioactive Curtain Clam, Putrid Pacifier |
| **Outfits** (`O00`–`O10`) | 11 | Open-monitor tailored outfits preserving the recessed 22° chest screen |
| **Shoulderpads** (`SP00`–`SP08`) | 9 | Separate `armR` / `armL` shoulder rigs synced to arm swing |
| **Headgear** (`T00`–`T19`) | 20 | Perspective-fitted 22° headgear including Brain Jar, Tin-Foil `-99% FUD`, Sherwood Archer Hood, Cabal Pyramid, Halt Siren, Liquidation Guillotine (`LONG 100x`), Nuclear Cooling Tower Crown, Surreal Melt-Candle Chandelier, Cabal Radar Satellite Dish, Biohazard Terrarium Dome, Dumpster Fire Crown, Paper-Hands Origami Boat (`MARGIN CALL`), Toxic Slime Halo & Flies |
| **Back Relics** (`K00`–`K12`) | 13 | Cyber-Baroque Plasma Katana, Brass Astrolabe, Sherwood Longbow, Cabal Puppeteer, Green Candle Jetpack, Cipher Halo, Biohazard Containment Tank Pack, Surreal Clockwork Metronome Gears, Torn 1929 Ticker-Tape Wings, Cabal Neon Laser Rail-Cannons |
| **Volumetric VFX Auras** (`A00`–`A10`) | 11 | Supernova Solar Corona, Tesla Storm, Sherwood Emerald Dragon-Fire, Interstellar Black-Hole, Baroque Cathedral Halo, Biolum Nebula, Magma Corona, Diamond Prism, Cabal 24K Eclipse, Mythic Cosmic Singularity |
| **Live Chest Portals** (`P01`–`P14`) | 14 | Perspective-warped real-time animated chest CRT shaders (Magritte Clouds, Rising Teardrops, FUD Candles, Matrix Rain, Robinhood Chain 4663 Halt, Cabal Alpha Chat, etc.) |
| **Collage Backdrops** (`BG00`–`BG25`) | 26 | Mixed-media fine-art × retro-computing collages + studio gallery backdrops |
| **★ 1/1 Specials** (`H01`) | 1 | **Carol from HR** — 4-part RGBA rig with 60FPS continuous C² soft-body physics & hot `"NO."` mug coffee steam (`?hero=H01`) |

---

## Repository Structure

```text
.
├── index.html                   # Candy Machine Studio UI
├── styles.css                   # Studio theme & layout
├── app.js                       # Trait selector, DNA minting, 1/1 hero mode, PNG/WebM/JSON export
├── motion-engine.js             # 60FPS 4-part skeletal rig, chest CRT projection & per-trait VFX engine
├── traits_manifest.json         # Master trait metadata, rarity weights & rig coordinates
├── traits_manifest.js           # Browser-ready manifest bundle
├── vercel.json                  # Immutable cache headers for /traits/*
├── serve.py                     # Local multi-threaded static HTTP server
├── start_candy_machine.bat      # Windows quick-launch helper
├── forge_1111_collection.py     # Deterministic 1,111 NFT metadata + 1024x1024 PNG batch renderer
├── traits/v3/                   # 352 verified 32-bit RGBA runtime assets & thumbnails
└── collection_build/
    ├── _collection_1111_index.json       # Master 1,111-token supply index & rarity breakdown
    ├── SURREAL_FUDS_1111_SHOWCASE_24.png # 24-mint museum showcase contact sheet
    ├── metadata/                         # 0001.json .. 1111.json (ERC-721 / OpenSea metadata)
    └── images/                           # 24 forged 1024x1024 Hero Showcase PNGs
```

---

## Quick Start

### Run the Candy Machine Studio Locally
```bash
python serve.py
```
Then open `http://127.0.0.1:8787/` (or double-click `start_candy_machine.bat` on Windows).

### Deploy Directly to Vercel / Static Hosting
The repository root is self-contained and ready for zero-config static deployment (`index.html` + `vercel.json` + `traits/v3/`).

### Re-Forge the 1,111 Collection
Requires Python 3 with `pillow`, `numpy`, and `opencv-python`:
```bash
# Forge all 1,111 ERC-721 metadata JSONs + 24 Showcase Hero PNGs
python forge_1111_collection.py --seed FUD-1929

# Batch-render all 1,111 full-resolution 1024x1024 PNGs
python forge_1111_collection.py --seed FUD-1929 --render-all
```
