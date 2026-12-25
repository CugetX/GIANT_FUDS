/**
 * SURREAL FUDS — Real-Time 60FPS 2.5D Hierarchical Puppet & Mixed-Media Compositor
 *
 * Hierarchical Skeletal Rig (Parent -> Child Kinematics):
 *   ROOT (Waist Pivot @ 520, 1035)
 *     └── TORSO (+ Locked Live Animated Chest Portal P01-P06)
 *           ├── RIGHT ARM  (Back Layer, Ball-Joint @ 766, 518 — counter-phase swing behind pec)
 *           ├── LEFT ARM   (Front Layer, Ball-Joint @ 250, 520 — overlapping swing + dynamic torso shadow)
 *           └── HEAD       (Delayed Secondary-Motion Bob, Tilt & Dynamic Collar Contact Shadow @ 546, 495)
 */

window.PORTAL_MODES = [
  { id: "P01", name: "Magritte Clouds & Grid", rarity: "Common" },
  { id: "P02", name: "Rising $TEARDROPS", rarity: "Rare" },
  { id: "P03", name: "Live FUD Candles", rarity: "Rare" },
  { id: "P04", name: "ASCII Matrix Rain", rarity: "Epic" },
  { id: "P05", name: "CRT Signal & Bars", rarity: "Epic" },
  { id: "P06", name: "Hypno Op-Art Spiral", rarity: "Legendary" },
  { id: "P07", name: "FUD -99.9% Crash Ticker", rarity: "Rare" },
  { id: "P08", name: "Baroque Sun × VHS Static", rarity: "Epic" },
  { id: "P09", name: "Liquid Mercury Lava Lamp", rarity: "Epic" },
  { id: "P10", name: "Eclipse All-Seeing Eye", rarity: "Legendary" },
  { id: "P11", name: "BUY DISABLED // Robinhood Halt", rarity: "Legendary" },
  { id: "P12", name: "Cabal Secret Alpha Chat", rarity: "Epic" },
  { id: "P13", name: "Chain 4663 RWA × Meme Feed", rarity: "Epic" },
  { id: "P14", name: "WEN AIRDROP Rug-Pull Chart", rarity: "Rare" },
];

window.BACKDROP_MODES = [
  { id: "BG22", name: "Sherwood 4663 Circuit × Ruins", rarity: "Legendary", collage: true, computer: true },
  { id: "BG23", name: "Cabal Vault × Redacted Alpha", rarity: "Legendary", collage: true, computer: true },
  { id: "BG24", name: "BUY DISABLED × Baroque Storm", rarity: "Epic", collage: true, computer: true },
  { id: "BG25", name: "God-Candle Spire × Cellarius", rarity: "Epic", collage: true, computer: true },
  { id: "BG16", name: "1-Bit Hokusai × Win95 FUD", rarity: "Legendary", collage: true, computer: true },
  { id: "BG17", name: "ASCII Bosch × Bloomberg FUD", rarity: "Legendary", collage: true, computer: true },
  { id: "BG18", name: "BSOD Panic × Bayer Roman Bust", rarity: "Epic", collage: true, computer: true },
  { id: "BG19", name: "Amber ASCII Cellarius × BIOS", rarity: "Epic", collage: true, computer: true },
  { id: "BG20", name: "1-Bit Mac OS × Turner Fire", rarity: "Epic", collage: true, computer: true },
  { id: "BG21", name: "CGA Bayer Turner × ASCII Rain", rarity: "Legendary", collage: true, computer: true },
  { id: "BG08", name: "Cellarius 1660 × Pixel-Sort", rarity: "Epic", collage: true },
  { id: "BG09", name: "Turner 1835 × Bruegel Tear", rarity: "Legendary", collage: true },
  { id: "BG10", name: "Hokusai Wave × Acid Riso", rarity: "Legendary", collage: true },
  { id: "BG11", name: "Bosch 1500 × VHS Datamosh", rarity: "Epic", collage: true },
  { id: "BG12", name: "Piranesi × Roman Bust Dada", rarity: "Epic", collage: true },
  { id: "BG13", name: "Ruisdael Sky × Gold Glitch", rarity: "Rare", collage: true },
  { id: "BG14", name: "Hiroshige Rain × Cyber Noir", rarity: "Epic", collage: true },
  { id: "BG15", name: "Editorial Dada × Fog Zine", rarity: "Rare", collage: true },
  { id: "BG00", name: "Studio Olive Charcoal", rarity: "Common" },
  { id: "BG01", name: "Obsidian Gallery", rarity: "Common" },
  { id: "BG02", name: "Swiss Editorial Cream", rarity: "Common" },
  { id: "BG03", name: "Y2K Ultramarine Block", rarity: "Rare" },
  { id: "BG04", name: "Live ASCII Terminal", rarity: "Rare" },
  { id: "BG05", name: "Acid #CCFF00 Zine", rarity: "Rare" },
  { id: "BG06", name: "CRT Scanline Void", rarity: "Rare" },
  { id: "BG07", name: "Toxic Pop-Lime Grail", rarity: "Epic" },
];

window.IDLE_MODES = [
  { id: "BREATH", label: "BREATH × ZERO-G", period: 4.0, desc: "Canonical 4.0s deep asymmetric chest breath + outward buff arm flare & subtle Zero-G head hover" },
  { id: "LEVITATE", label: "CABAL LEVITATE", period: 4.0, desc: "Mystical full-body Cabal levitation off the ground with figure-8 sway & buoyant arms" },
  { id: "PUMP", label: "HYPE PUMP 120BPM", period: 2.0, desc: "High-energy 120 BPM bull-run rhythmic pump bounce + hyped swinging arms" },
  { id: "FIGHTER", label: "FIGHTER IDLE", period: 1.0, desc: "Punchy arcade ready-stance bounce + active pumping arms & head nod" },
  { id: "FLOAT", label: "ZERO-G FLOAT", period: 4.0, desc: "Surreal weightless levitation + wide drifting arms & hovering head" },
  { id: "DADA", label: "DADA 12FPS", period: 2.0, desc: "Tactile 12fps stop-motion cut-out collage puppet animation" },
  { id: "STATIC", label: "POSE LOCK", period: 4.0, desc: "Freeze body & head rig (portal motion still live)" },
];

class SurrealMotionEngine {
  constructor() {
    this.size = 1024;

    // Offscreen 6fps stop-motion grain tile
    this.grainCanvas = document.createElement("canvas");
    this.grainCanvas.width = 256;
    this.grainCanvas.height = 256;
    this.grainCtx = this.grainCanvas.getContext("2d");
    this.lastGrainTick = -1;

    // Half-res (512x512) offscreen shadow & silhouette buffers -> 4x faster locked 60fps!
    this.shSize = 512;
    this.shadowCanvas = document.createElement("canvas");
    this.shadowCanvas.width = this.shSize;
    this.shadowCanvas.height = this.shSize;
    this.shadowCtx = this.shadowCanvas.getContext("2d");

    this.maskCanvas = document.createElement("canvas");
    this.maskCanvas.width = this.shSize;
    this.maskCanvas.height = this.shSize;
    this.maskCtx = this.maskCanvas.getContext("2d");

    // Offscreen 256x256 flat CRT display canvas -> projectively warped into true 3D chest/head perspective at 60fps!
    this.portalSize = 256;
    this.portalCanvas = document.createElement("canvas");
    this.portalCanvas.width = this.portalSize;
    this.portalCanvas.height = this.portalSize;
    this.portalCtx = this.portalCanvas.getContext("2d");

    // Offscreen 1024x1024 reusable head FX composite buffer (zero per-frame allocation at 60fps!)
    this.headFxCanvas = document.createElement("canvas");
    this.headFxCanvas.width = this.size;
    this.headFxCanvas.height = this.size;
    this.headFxCtx = this.headFxCanvas.getContext("2d");

    // Offscreen 60fps 3D Eye & Panoramic Visor VFX render targets (projectively warped into true 24-deg 3D sockets!)
    this.eyeTexCanvas = document.createElement("canvas");
    this.eyeTexCanvas.width = 256;
    this.eyeTexCanvas.height = 256;
    this.eyeTexCtx = this.eyeTexCanvas.getContext("2d");

    this.visorTexCanvas = document.createElement("canvas");
    this.visorTexCanvas.width = 512;
    this.visorTexCanvas.height = 160;
    this.visorTexCtx = this.visorTexCanvas.getContext("2d");

    // Full-res reusable Hero Composite + half-res Rim-Light / Silhouette Shadow buffers (zero per-frame alloc!)
    this.heroCanvas = document.createElement("canvas");
    this.heroCanvas.width = this.size;
    this.heroCanvas.height = this.size;
    this.heroCtx = this.heroCanvas.getContext("2d");

    this.rimCanvas = document.createElement("canvas");
    this.rimCanvas.width = this.shSize;
    this.rimCanvas.height = this.shSize;
    this.rimCtx = this.rimCanvas.getContext("2d");

    // Pre-seeded deterministic seeds for trait-specific bubbles, smoke, embers & bokeh motes
    this.vfxSeeds = Array.from({ length: 32 }, (_, i) => ({
      u: ((i * 37 + 13) % 100) / 100,
      v: ((i * 61 + 29) % 100) / 100,
      r: 0.45 + ((i * 19) % 10) * 0.11,
      spd: 0.55 + ((i * 23) % 10) * 0.12,
      ph: i * 1.37,
    }));

    // Half-res reusable volumetric bloom & Bayer 4x4 dithering VFX buffers (zero per-frame allocation!)
    this.bloomCanvas = document.createElement("canvas");
    this.bloomCanvas.width = 256;
    this.bloomCanvas.height = 256;
    this.bloomCtx = this.bloomCanvas.getContext("2d");

    this.ditherCanvas = document.createElement("canvas");
    this.ditherCanvas.width = 512;
    this.ditherCanvas.height = 512;
    this.ditherCtx = this.ditherCanvas.getContext("2d", { willReadFrequently: true });
    this.bayer4 = [
       0,  8,  2, 10,
      12,  4, 14,  6,
       3, 11,  1,  9,
      15,  7, 13,  5,
    ];

    this.fxParticles = Array.from({ length: 40 }, (_, i) => ({
      x: ((i * 73) % 960) + 32,
      y: ((i * 137) % 980) + 20,
      spd: 42 + (i % 7) * 18,
      sz: 4 + (i % 5) * 3.2,
      phase: i * 0.91,
      drift: ((i % 9) - 4) * 9,
      kind: i % 4,
    }));

    // Pre-seed deterministic clouds & teardrops
    this.clouds = [
      { x: 0.12, y: 0.25, s: 1.05, spd: 0.055 },
      { x: 0.62, y: 0.16, s: 0.82, spd: 0.038 },
      { x: 0.45, y: 0.40, s: 1.22, spd: 0.072 },
      { x: 0.88, y: 0.34, s: 0.90, spd: 0.048 },
    ];
    this.teardrops = Array.from({ length: 12 }, (_, i) => ({
      x: ((i * 37) % 90 + 5) / 100,
      y: ((i * 53) % 100) / 100,
      r: 0.042 + (i % 3) * 0.016,
      spd: 0.12 + (i % 4) * 0.045,
      phase: i * 1.1,
    }));
  }

  refreshGrain() {
    const w = 256, h = 256;
    const img = this.grainCtx.createImageData(w, h);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = (Math.random() * 255) | 0;
      d[i] = d[i + 1] = d[i + 2] = v;
      d[i + 3] = 15;
    }
    this.grainCtx.putImageData(img, 0, 0);
  }

  drawBackdrop(ctx, bgId, t, bgImg = null) {
    const S = this.size;
    if (bgImg) {
      ctx.drawImage(bgImg, 0, 0, S, S);
      // SUBTLE MUSEUM GALLERY ATMOSPHERE & CINEMATIC 60FPS LIGHTING OVER REAL MASTERPIECES
      ctx.save();
      if (bgId === "BG08" || bgId === "BG13") {
        // Cellarius 1660 / Ruisdael Sky: breathing warm cathedral spotlight shimmer!
        ctx.globalCompositeOperation = "lighter";
        const p = 0.08 + 0.05 * Math.sin(t * 1.9);
        const rg = ctx.createRadialGradient(512, 430, 50, 512, 430, 480);
        rg.addColorStop(0, `rgba(255, 224, 128, ${p.toFixed(3)})`);
        rg.addColorStop(1, "rgba(255, 190, 70, 0)");
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, S, S);
      } else if (bgId === "BG09") {
        // Turner 1835 Burning Parliament: flickering molten orange/gold fire glow over water!
        ctx.globalCompositeOperation = "lighter";
        const f = 0.10 + 0.06 * Math.sin(t * 4.2) + 0.03 * Math.cos(t * 7.1);
        const fg = ctx.createRadialGradient(540, 390, 30, 540, 390, 440);
        fg.addColorStop(0, `rgba(255, 130, 32, ${f.toFixed(3)})`);
        fg.addColorStop(1, "rgba(255, 50, 10, 0)");
        ctx.fillStyle = fg;
        ctx.fillRect(0, 0, S, S);
      } else if (bgId === "BG11" || bgId === "BG14") {
        // Bosch 1500 VHS / Hiroshige Cyber Noir: rolling translucent analog VHS sync band!
        const scanY = (t * 145) % (S + 80) - 40;
        const g = ctx.createLinearGradient(0, scanY - 22, 0, scanY + 22);
        g.addColorStop(0, "rgba(0, 240, 255, 0)");
        g.addColorStop(0.5, "rgba(0, 240, 255, 0.14)");
        g.addColorStop(1, "rgba(255, 0, 128, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, scanY - 22, S, 44);
      } else if (bgId === "BG16" || bgId === "BG17" || bgId === "BG18" || bgId === "BG19" || bgId === "BG20" || bgId === "BG21") {
        // LIVE 60FPS RETRO COMPUTER / TERMINAL ANIMATION OVERLAYS!
        const scanY = (t * 175) % (S + 64) - 32;
        const sg = ctx.createLinearGradient(0, scanY - 18, 0, scanY + 18);
        sg.addColorStop(0, "rgba(0, 240, 255, 0)");
        sg.addColorStop(0.5, bgId === "BG19" ? "rgba(255, 176, 32, 0.14)" : "rgba(204, 255, 0, 0.12)");
        sg.addColorStop(1, "rgba(255, 0, 90, 0)");
        ctx.fillStyle = sg;
        ctx.fillRect(0, scanY - 18, S, 36);
        if (Math.floor(t * 2.5) % 2 === 0 && (bgId === "BG17" || bgId === "BG19")) {
          ctx.fillStyle = bgId === "BG19" ? "#ffaa22" : "#ccff00";
          ctx.fillRect(bgId === "BG19" ? 614 : 986, bgId === "BG19" ? 968 : 10, 11, 18);
        }
      } else if (bgId === "BG10" || bgId === "BG12" || bgId === "BG15") {
        // Hokusai Riso / Piranesi Dada / Editorial Fog: crisp gallery highlight breath!
        ctx.globalCompositeOperation = "lighter";
        const p = 0.05 + 0.03 * Math.sin(t * 2.0);
        const cg = ctx.createRadialGradient(512, 420, 60, 512, 420, 440);
        cg.addColorStop(0, `rgba(200, 240, 255, ${p.toFixed(3)})`);
        cg.addColorStop(1, "rgba(200, 240, 255, 0)");
        ctx.fillStyle = cg;
        ctx.fillRect(0, 0, S, S);
      }
      ctx.restore();
      return;
    }
    if (bgId === "BG00") {
      const grad = ctx.createRadialGradient(S * 0.5, S * 0.43, S * 0.04, S * 0.5, S * 0.43, S * 0.74);
      grad.addColorStop(0, "#363e2e");
      grad.addColorStop(1, "#1c2018");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, S, S);
    } else if (bgId === "BG01") {
      ctx.fillStyle = "#121318";
      ctx.fillRect(0, 0, S, S);
      ctx.strokeStyle = "rgba(255,255,255,0.03)";
      ctx.lineWidth = 1;
      for (let i = 0; i < S; i += 64) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, S); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(S, i); ctx.stroke();
      }
    } else if (bgId === "BG02") {
      ctx.fillStyle = "#efeae0";
      ctx.fillRect(0, 0, S, S);
      ctx.strokeStyle = "rgba(180,210,0,0.42)";
      ctx.lineWidth = 2;
      for (let i = 64; i < S; i += 96) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, S); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(S, i); ctx.stroke();
      }
      ctx.strokeStyle = "#15161c";
      ctx.lineWidth = 2;
      [[48, 48], [S - 48, 48], [48, S - 48], [S - 48, S - 48]].forEach(([cx, cy]) => {
        ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 18, cy); ctx.lineTo(cx + 18, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy - 18); ctx.lineTo(cx, cy + 18); ctx.stroke();
      });
    } else if (bgId === "BG03") {
      ctx.fillStyle = "#002bff";
      ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = "#f4f2ec";
      ctx.fillRect(S * 0.68, 0, S * 0.32, S * 0.42);
      ctx.fillRect(0, S * 0.72, S * 0.25, S * 0.28);
      const sq = 16;
      const offsetY = Math.floor((t * 24) % (sq * 2));
      for (let y = -sq * 2; y < S + sq * 2; y += sq) {
        for (let col = 0; col < 3; col++) {
          ctx.fillStyle = (((y / sq) + col) & 1) === 0 ? "#00f0ff" : "#0b0c10";
          ctx.fillRect(col * sq, y + offsetY, sq, sq);
        }
      }
    } else if (bgId === "BG04") {
      ctx.fillStyle = "#080a0e";
      ctx.fillRect(0, 0, S, S);
      ctx.font = "bold 18px Consolas, monospace";
      const chars = "01//FUD::[::]*#%@";
      const step = Math.floor(t * 4);
      for (let row = 0; row < 38; row++) {
        let line = "";
        for (let col = 0; col < 58; col++) {
          const idx = (row * 7 + col * 3 + step) % chars.length;
          line += chars[idx];
        }
        ctx.fillStyle = row % 5 === 0 ? "rgba(204,255,0,0.30)" : "rgba(0,140,255,0.20)";
        ctx.fillText(line, 18, 28 + row * 27);
      }
    } else if (bgId === "BG05") {
      ctx.fillStyle = "#ccff00";
      ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = "rgba(12,13,18,0.10)";
      for (let y = 0; y < S; y += 12) {
        for (let x = (y % 24 === 0 ? 0 : 6); x < S; x += 12) {
          ctx.fillRect(x, y, 3, 3);
        }
      }
      ctx.strokeStyle = "#111216";
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, S - 48, S - 48);
    } else if (bgId === "BG07") {
      // Vibrant pop-art Acid-Lime Grail backdrop (maximizes silhouette-breaking contrast!)
      const g = ctx.createRadialGradient(S * 0.5, S * 0.45, 90, S * 0.5, S * 0.5, S * 0.72);
      g.addColorStop(0, "#9aff4d");
      g.addColorStop(0.65, "#7ef532");
      g.addColorStop(1, "#5bd61c");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, S, S);
    } else {
      ctx.fillStyle = "#0c0d13";
      ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = "rgba(0,240,255,0.05)";
      const scanY = (t * 140) % S;
      ctx.fillRect(0, scanY, S, 64);
      ctx.fillStyle = "rgba(0,0,0,0.24)";
      for (let y = 0; y < S; y += 4) ctx.fillRect(0, y, S, 2);
    }
  }

  drawCloud(ctx, cx, cy, r) {
    ctx.save();
    ctx.fillStyle = "#f4f8fc";
    ctx.strokeStyle = "#141c28";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx - r * 0.9, cy + r * 0.15, r * 0.56, Math.PI * 0.5, Math.PI * 1.55);
    ctx.arc(cx - r * 0.25, cy - r * 0.25, r * 0.70, Math.PI * 1.05, Math.PI * 1.92);
    ctx.arc(cx + r * 0.55, cy - r * 0.05, r * 0.58, Math.PI * 1.25, Math.PI * 0.35);
    ctx.arc(cx + r * 0.98, cy + r * 0.22, r * 0.42, Math.PI * 1.45, Math.PI * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(35,75,115,0.22)";
    for (let dx = -r * 1.1; dx <= r * 1.1; dx += 5) {
      ctx.fillRect(cx + dx, cy + r * 0.36, 2.5, 2.5);
    }
    ctx.restore();
  }

  /** Solve 3x3 projective homography mapping unit square [0,1]^2 -> quad [TL, TR, BR, BL] */
  solveUnitToQuadHomography(q) {
    const [x0, y0] = q[0];
    const [x1, y1] = q[1];
    const [x2, y2] = q[2];
    const [x3, y3] = q[3];
    const dx1 = x1 - x2, dy1 = y1 - y2;
    const dx2 = x3 - x2, dy2 = y3 - y2;
    const sx = x0 - x1 + x2 - x3;
    const sy = y0 - y1 + y2 - y3;
    const det = dx1 * dy2 - dx2 * dy1 || 1e-9;
    const g = (sx * dy2 - dx2 * sy) / det;
    const h = (dx1 * sy - sx * dy1) / det;
    const a = x1 - x0 + g * x1;
    const b = x3 - x0 + h * x3;
    const c = x0;
    const d = y1 - y0 + g * y1;
    const e = y3 - y0 + h * y3;
    const f = y0;
    return [a, b, c, d, e, f, g, h];
  }

  /** Projective 8x8 subdivided texture draw of offscreen flat CRT screen onto arbitrary 3D perspective quad */
  drawImageProjectiveQuad(ctx, img, quad, gridN = 8) {
    const [a, b, c, d, e, f, g, h] = this.solveUnitToQuadHomography(quad);
    const sw = img.width;
    const sh = img.height;
    const proj = (u, v) => {
      const denom = g * u + h * v + 1.0;
      return [(a * u + b * v + c) / denom, (d * u + e * v + f) / denom];
    };

    const drawTri = (su0, sv0, su1, sv1, su2, sv2, p0, p1, p2) => {
      const sx0 = su0 * sw, sy0 = sv0 * sh;
      const sx1 = su1 * sw, sy1 = sv1 * sh;
      const sx2 = su2 * sw, sy2 = sv2 * sh;
      const det = (sx1 - sx0) * (sy2 - sy0) - (sx2 - sx0) * (sy1 - sy0);
      if (Math.abs(det) < 1e-5) return;
      const m11 = ((p1[0] - p0[0]) * (sy2 - sy0) - (p2[0] - p0[0]) * (sy1 - sy0)) / det;
      const m12 = ((p2[0] - p0[0]) * (sx1 - sx0) - (p1[0] - p0[0]) * (sx2 - sx0)) / det;
      const m21 = ((p1[1] - p0[1]) * (sy2 - sy0) - (p2[1] - p0[1]) * (sy1 - sy0)) / det;
      const m22 = ((p2[1] - p0[1]) * (sx1 - sx0) - (p1[1] - p0[1]) * (sx2 - sx0)) / det;
      const dx = p0[0] - m11 * sx0 - m12 * sy0;
      const dy = p0[1] - m21 * sx0 - m22 * sy0;

      // Expand triangle 0.45px outward around centroid to prevent sub-pixel hairline seams between cells
      const cx = (p0[0] + p1[0] + p2[0]) / 3;
      const cy = (p0[1] + p1[1] + p2[1]) / 3;
      const exp = (p) => {
        const vx = p[0] - cx, vy = p[1] - cy;
        const len = Math.hypot(vx, vy) || 1;
        return [p[0] + (vx / len) * 0.5, p[1] + (vy / len) * 0.5];
      };
      const q0 = exp(p0), q1 = exp(p1), q2 = exp(p2);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(q0[0], q0[1]);
      ctx.lineTo(q1[0], q1[1]);
      ctx.lineTo(q2[0], q2[1]);
      ctx.closePath();
      ctx.clip();
      ctx.transform(m11, m21, m12, m22, dx, dy);
      ctx.drawImage(img, 0, 0);
      ctx.restore();
    };

    const pts = [];
    for (let j = 0; j <= gridN; j++) {
      const row = [];
      for (let i = 0; i <= gridN; i++) {
        row.push(proj(i / gridN, j / gridN));
      }
      pts.push(row);
    }

    for (let j = 0; j < gridN; j++) {
      const v0 = j / gridN, v1 = (j + 1) / gridN;
      for (let i = 0; i < gridN; i++) {
        const u0 = i / gridN, u1 = (i + 1) / gridN;
        const p00 = pts[j][i], p10 = pts[j][i + 1];
        const p11 = pts[j + 1][i + 1], p01 = pts[j + 1][i];
        drawTri(u0, v0, u1, v0, u1, v1, p00, p10, p11);
        drawTri(u0, v0, u1, v1, u0, v1, p00, p11, p01);
      }
    }
  }

  /** Render flat 256x256 CRT display content (P01..P06 + scanlines + glass glare + vignette) */
  renderPortalFlatScreen(portalId, t) {
    const pctx = this.portalCtx;
    const w = this.portalSize;
    const h = this.portalSize;
    pctx.save();
    pctx.clearRect(0, 0, w, h);

    if (portalId === "P01") {
      const horY = h * 0.56;
      const grad = pctx.createLinearGradient(0, 0, 0, horY);
      grad.addColorStop(0, "#2c88c6");
      grad.addColorStop(1, "#7cc8f0");
      pctx.fillStyle = grad;
      pctx.fillRect(0, 0, w, horY + 2);

      pctx.fillStyle = "rgba(18, 52, 92, 0.14)";
      for (let py = 0; py < horY; py += 6) {
        for (let px = ((py / 6) % 2) * 3; px < w; px += 6) {
          pctx.fillRect(px, py, 2, 2);
        }
      }
      for (const cl of this.clouds) {
        const nx = ((cl.x + t * cl.spd) % 1.45) - 0.22;
        const cx = nx * w;
        const cy = cl.y * horY + Math.sin(t * 1.2 + cl.x * 8) * 3.0;
        this.drawCloud(pctx, cx, cy, 20 * cl.s);
      }
      pctx.fillStyle = "#d9ebf7";
      pctx.fillRect(0, horY, w, h - horY);
      pctx.strokeStyle = "#1c4a73";
      pctx.lineWidth = 2.0;
      pctx.beginPath(); pctx.moveTo(0, horY); pctx.lineTo(w, horY); pctx.stroke();
      const vpX = w * 0.5;
      for (let i = -8; i <= 8; i++) {
        pctx.beginPath();
        pctx.moveTo(vpX + i * 14, horY);
        pctx.lineTo(vpX + i * 62, h + 8);
        pctx.stroke();
      }
      const gridPhase = (t * 0.55) % 1;
      for (let k = 0; k < 10; k++) {
        const u = (k + gridPhase) / 10;
        const gy = horY + (u * u) * (h - horY + 4);
        pctx.beginPath(); pctx.moveTo(0, gy); pctx.lineTo(w, gy); pctx.stroke();
      }
    } else if (portalId === "P02") {
      const bg = pctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#05144a");
      bg.addColorStop(1, "#003dff");
      pctx.fillStyle = bg;
      pctx.fillRect(0, 0, w, h);
      pctx.fillStyle = "rgba(0,240,255,0.12)";
      for (let py = 0; py < h; py += 8) pctx.fillRect(0, py, w, 2);
      for (const td of this.teardrops) {
        const ny = 1.15 - ((td.y + t * td.spd) % 1.3);
        const cx = td.x * w + Math.sin(t * 2 + td.phase) * 7;
        const cy = ny * h;
        const r = td.r * w;
        pctx.save();
        pctx.fillStyle = "#56dcff";
        pctx.strokeStyle = "#ffffff";
        pctx.lineWidth = 2.0;
        pctx.beginPath();
        pctx.moveTo(cx, cy - r * 1.55);
        pctx.bezierCurveTo(cx + r * 1.15, cy - r * 0.1, cx + r * 1.05, cy + r, cx, cy + r);
        pctx.bezierCurveTo(cx - r * 1.05, cy + r, cx - r * 1.15, cy - r * 0.1, cx, cy - r * 1.55);
        pctx.fill();
        pctx.stroke();
        pctx.fillStyle = "#ffffff";
        pctx.beginPath(); pctx.arc(cx - r * 0.25, cy + r * 0.2, r * 0.24, 0, Math.PI * 2); pctx.fill();
        pctx.restore();
      }
    } else if (portalId === "P03") {
      // Upgraded Bloomberg/CRT Phosphor FUD Candles Terminal
      const bg = pctx.createRadialGradient(w * 0.48, h * 0.46, 12, w * 0.5, h * 0.5, w * 0.72);
      bg.addColorStop(0, "#0d202b");
      bg.addColorStop(1, "#05090f");
      pctx.fillStyle = bg;
      pctx.fillRect(0, 0, w, h);
      pctx.strokeStyle = "rgba(46, 130, 155, 0.24)";
      pctx.lineWidth = 1;
      for (let gx = 28; gx < w - 12; gx += 36) {
        pctx.beginPath(); pctx.moveTo(gx, 24); pctx.lineTo(gx, h - 26); pctx.stroke();
      }
      for (let gy = 34; gy < h - 24; gy += 34) {
        pctx.beginPath(); pctx.moveTo(14, gy); pctx.lineTo(w - 14, gy); pctx.stroke();
      }
      pctx.fillStyle = "rgba(48, 235, 215, 0.55)";
      pctx.fillRect(16, 12, 58, 8);
      pctx.fillStyle = "rgba(255, 62, 118, 0.65)";
      pctx.fillRect(w - 58, 12, 42, 8);

      const n = 9;
      const cw = (w - 36) / n;
      const maPts = [];
      for (let i = 0; i < n; i++) {
        const cx = 18 + (i + 0.5) * cw;
        const v1 = Math.sin(t * 1.8 + i * 0.78) * 34 + Math.cos(t * 3.1 - i * 0.55) * 12;
        const v2 = Math.cos(t * 1.35 + i * 1.05) * 38 + Math.sin(t * 2.5 + i * 0.6) * 10;
        const mid = h * 0.50 + v1;
        const bodyH = Math.max(14, Math.abs(v2) * 1.15);
        const green = v2 >= 0;
        const col = green ? "#2ef5c6" : "#ff3876";
        const bw = Math.max(8, cw * 0.56);
        const y0 = Math.max(28, mid - bodyH / 2);
        const y1 = Math.min(h - 34, mid + bodyH / 2);

        pctx.save();
        pctx.shadowColor = col;
        pctx.shadowBlur = 10;
        pctx.strokeStyle = col;
        pctx.lineWidth = 2.2;
        pctx.beginPath();
        pctx.moveTo(cx, Math.max(24, y0 - 14));
        pctx.lineTo(cx, Math.min(h - 30, y1 + 12));
        pctx.stroke();
        pctx.fillStyle = col;
        pctx.fillRect(cx - bw / 2, y0, bw, Math.max(6, y1 - y0));
        pctx.fillStyle = "rgba(235, 255, 252, 0.65)";
        pctx.fillRect(cx - bw / 2 + 1, y0 + 1, 2.5, Math.max(3, y1 - y0 - 2));
        pctx.restore();

        // Bottom volume histogram bar
        const volH = 8 + 14 * (0.5 + 0.5 * Math.sin(t * 1.8 + i * 1.4));
        pctx.fillStyle = green ? "rgba(46,245,198,0.28)" : "rgba(255,56,118,0.28)";
        pctx.fillRect(cx - bw / 2, h - 14 - volH, bw, volH);
        maPts.push([cx, mid]);
      }
      // Glowing cyan trendline
      pctx.save();
      pctx.strokeStyle = "rgba(155, 240, 255, 0.82)";
      pctx.shadowColor = "#38d9ff";
      pctx.shadowBlur = 8;
      pctx.lineWidth = 2;
      pctx.beginPath();
      maPts.forEach(([mx, my], idx) => (idx === 0 ? pctx.moveTo(mx, my) : pctx.lineTo(mx, my)));
      pctx.stroke();
      pctx.restore();
    } else if (portalId === "P07") {
      // FUD -99.9% CRASH TICKER & PANIC ECG OSCILLOSCOPE!
      pctx.fillStyle = "#0c060a";
      pctx.fillRect(0, 0, w, h);
      const flash = 0.12 + 0.12 * Math.sin(t * 9.0);
      pctx.fillStyle = `rgba(255, 24, 68, ${flash.toFixed(3)})`;
      pctx.fillRect(0, 0, w, h);
      // Panic ECG crash waveform
      pctx.save();
      pctx.strokeStyle = "#ff2a55";
      pctx.shadowColor = "#ff2a55";
      pctx.shadowBlur = 10;
      pctx.lineWidth = 3;
      pctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const ph = x * 0.065 + t * 5.2;
        const spike = Math.sin(ph) * 24 + (Math.sin(ph * 3.1) > 0.85 ? -44 : 0);
        const y = h * 0.44 + spike + (x / w) * 32;
        if (x === 0) pctx.moveTo(x, y);
        else pctx.lineTo(x, y);
      }
      pctx.stroke();
      pctx.restore();
      // Scrolling neon ticker bars
      const sx = (t * 95) % 280;
      pctx.fillStyle = "#ccff00";
      pctx.font = "bold 24px Consolas, monospace";
      pctx.fillText("▼ -99.9% FUD  ▼ PANIC  ▼ -99.9% FUD", -sx, 48);
      pctx.fillStyle = "#ff385c";
      pctx.font = "bold 28px Impact, sans-serif";
      pctx.fillText("LIQUIDATED", 44 + Math.sin(t * 20) * 2, h - 28);
    } else if (portalId === "P08") {
      // BAROQUE SUNBURST x ANALOG VHS STATIC!
      const bg = pctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.7);
      bg.addColorStop(0, "#ffd875");
      bg.addColorStop(0.5, "#8f521a");
      bg.addColorStop(1, "#180d08");
      pctx.fillStyle = bg;
      pctx.fillRect(0, 0, w, h);
      pctx.save();
      pctx.translate(w * 0.5, h * 0.5);
      pctx.rotate(t * 0.65);
      for (let i = 0; i < 16; i++) {
        pctx.rotate(Math.PI / 8);
        pctx.fillStyle = i % 2 === 0 ? "rgba(255, 224, 128, 0.72)" : "rgba(255, 172, 60, 0.35)";
        pctx.beginPath();
        pctx.moveTo(0, 0);
        pctx.lineTo(-10, -135);
        pctx.lineTo(10, -135);
        pctx.closePath();
        pctx.fill();
      }
      pctx.fillStyle = "#261408";
      pctx.beginPath(); pctx.arc(0, 0, 36, 0, Math.PI * 2); pctx.fill();
      pctx.strokeStyle = "#ffe08a";
      pctx.lineWidth = 4;
      pctx.stroke();
      pctx.restore();
      // VHS static glitch lines
      for (let k = 0; k < 22; k++) {
        const sy = ((k * 37 + Math.floor(t * 140)) % h);
        pctx.fillStyle = k % 3 === 0 ? "rgba(0,240,255,0.45)" : "rgba(255,255,255,0.28)";
        pctx.fillRect((k * 53) % w, sy, 32 + (k % 5) * 14, 3);
      }
    } else if (portalId === "P09") {
      // LIQUID MERCURY CHROME LAVA LAMP!
      const bg = pctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#120826");
      bg.addColorStop(1, "#05192e");
      pctx.fillStyle = bg;
      pctx.fillRect(0, 0, w, h);
      pctx.save();
      pctx.globalCompositeOperation = "lighter";
      const cols = ["#00f0ff", "#ff0099", "#ccff00", "#7c6cff", "#00f0ff", "#ff2a6d"];
      for (let i = 0; i < 6; i++) {
        const bx = w * 0.5 + Math.sin(t * (0.9 + i * 0.22) + i * 1.4) * 76;
        const by = h * 0.5 + Math.cos(t * (0.7 + i * 0.18) + i * 2.1) * 76;
        const br = 36 + 18 * Math.sin(t * 1.6 + i);
        const mg = pctx.createRadialGradient(bx - br * 0.25, by - br * 0.25, 4, bx, by, br);
        mg.addColorStop(0, "#ffffff");
        mg.addColorStop(0.45, cols[i]);
        mg.addColorStop(1, "rgba(0,0,0,0)");
        pctx.fillStyle = mg;
        pctx.beginPath(); pctx.arc(bx, by, br, 0, Math.PI * 2); pctx.fill();
      }
      pctx.restore();
    } else if (portalId === "P10") {
      // COSMIC SOLAR ECLIPSE & ALL-SEEING SURREALIST EYE!
      pctx.fillStyle = "#08060e";
      pctx.fillRect(0, 0, w, h);
      const cg = pctx.createRadialGradient(w * 0.5, h * 0.5, 42, w * 0.5, h * 0.5, 118);
      cg.addColorStop(0, "#ffdd78");
      cg.addColorStop(0.45, "rgba(255, 148, 32, 0.55)");
      cg.addColorStop(1, "rgba(0,0,0,0)");
      pctx.fillStyle = cg;
      pctx.fillRect(0, 0, w, h);
      // Eclipse disc
      pctx.fillStyle = "#0d0916";
      pctx.beginPath(); pctx.arc(w * 0.5, h * 0.5, 58, 0, Math.PI * 2); pctx.fill();
      pctx.strokeStyle = "#ffe088";
      pctx.lineWidth = 3;
      pctx.stroke();
      // Surreal vintage watching eye scanning smoothly!
      const lx = Math.sin(t * 1.4) * 14;
      const ly = Math.cos(t * 0.9) * 5;
      pctx.fillStyle = "#f5efe0";
      pctx.beginPath();
      pctx.moveTo(w * 0.5 - 48, h * 0.5);
      pctx.quadraticCurveTo(w * 0.5, h * 0.5 - 38, w * 0.5 + 48, h * 0.5);
      pctx.quadraticCurveTo(w * 0.5, h * 0.5 + 38, w * 0.5 - 48, h * 0.5);
      pctx.fill();
      pctx.fillStyle = "#00c8ff";
      pctx.beginPath(); pctx.arc(w * 0.5 + lx, h * 0.5 + ly, 16, 0, Math.PI * 2); pctx.fill();
      pctx.fillStyle = "#090a10";
      pctx.beginPath(); pctx.arc(w * 0.5 + lx, h * 0.5 + ly, 8, 0, Math.PI * 2); pctx.fill();
      pctx.fillStyle = "#ffffff";
      pctx.beginPath(); pctx.arc(w * 0.5 + lx - 4, h * 0.5 + ly - 4, 3.5, 0, Math.PI * 2); pctx.fill();
    } else if (portalId === "P11") {
      // ROBINHOOD CHAIN 'BUY BUTTON REMOVED' TRADING HALT UI!
      pctx.fillStyle = "#06150c";
      pctx.fillRect(0, 0, w, h);
      // Flashing red trading-halt header bar
      const blink = Math.sin(t * 9.0) > -0.15;
      pctx.fillStyle = blink ? "#cc1028" : "#5a0a16";
      pctx.fillRect(0, 0, w, 38);
      pctx.fillStyle = "#ffffff";
      pctx.font = "bold 17px Consolas, monospace";
      pctx.fillText("HALTED // 4663", 18, 25);
      // Spiking neon-green Robinhood stock line frozen at circuit breaker
      pctx.strokeStyle = "#00ff55";
      pctx.lineWidth = 4;
      pctx.beginPath();
      const pts = [[14, 148], [52, 136], [88, 118], [116, 126], [154, 72], [186, 56], [238, 56]];
      pts.forEach(([px, py], i) => {
        const jy = i >= 5 ? Math.sin(t * 24 + i) * 3 : 0;
        if (i === 0) pctx.moveTo(px, py); else pctx.lineTo(px, py + jy);
      });
      pctx.stroke();
      pctx.fillStyle = "#ccff00";
      pctx.font = "bold 15px Consolas, monospace";
      pctx.fillText("$HOOD +420% [PAUSE]", 14, 166);
      // Disabled grayed-out BUY button with giant flashing crimson X!
      pctx.fillStyle = "#3a4046";
      pctx.fillRect(16, 182, 224, 56);
      pctx.strokeStyle = "#8a929c";
      pctx.lineWidth = 2;
      pctx.strokeRect(16, 182, 224, 56);
      pctx.fillStyle = "#a2aab4";
      pctx.font = "bold 22px Consolas, monospace";
      pctx.fillText("BUY DISABLED", 44, 217);
      pctx.strokeStyle = blink ? "#ff1c3c" : "#ff687c";
      pctx.lineWidth = 6;
      pctx.beginPath();
      pctx.moveTo(22, 188); pctx.lineTo(234, 232);
      pctx.moveTo(234, 188); pctx.lineTo(22, 232);
      pctx.stroke();
    } else if (portalId === "P12") {
      // CABAL SECRET ALPHA GROUP CHAT (LIVE SCROLLING ENCRYPTED TERMINAL!)
      pctx.fillStyle = "#0b0907";
      pctx.fillRect(0, 0, w, h);
      pctx.fillStyle = "#1f180c";
      pctx.fillRect(0, 0, w, 34);
      pctx.fillStyle = "#ffd25a";
      pctx.font = "bold 15px Consolas, monospace";
      pctx.fillText("CABAL_ALPHA [LOCKED]", 12, 22);
      const msgs = [
        ["INSIDER:", "DEPLOY GOD CANDLE", "#00ff77"],
        ["WHALE_0x:", "RETAIL FOMO IN 3..", "#ffd25a"],
        ["CABAL_1:", "REMOVE BUY BUTTON", "#ff3b5c"],
        ["MM_BOT:", "EXIT LIQ SECURED", "#00f0ff"],
        ["SHADOW:", "4663 FIFO PUMP!!", "#ccff00"],
        ["NDA_BOT:", "[REDACTED ALPHA]", "#ff9933"],
      ];
      const off = (t * 36) % (msgs.length * 42);
      pctx.font = "bold 13px Consolas, monospace";
      for (let i = 0; i < msgs.length * 2; i++) {
        const m = msgs[i % msgs.length];
        const y = 52 + i * 42 - off;
        if (y < 36 || y > h + 20) continue;
        pctx.fillStyle = "rgba(255, 210, 90, 0.12)";
        pctx.fillRect(8, y - 14, w - 16, 34);
        pctx.fillStyle = "#ffe08a";
        pctx.fillText(m[0], 14, y);
        pctx.fillStyle = m[2];
        pctx.fillText(m[1], 14, y + 15);
      }
    } else if (portalId === "P13") {
      // ROBINHOOD CHAIN 4663 RWA STOCKS x MEMECOINS 100ms FIFO FEED!
      pctx.fillStyle = "#04140a";
      pctx.fillRect(0, 0, w, h);
      pctx.fillStyle = "#00c805";
      pctx.fillRect(0, 0, w, 32);
      pctx.fillStyle = "#041008";
      pctx.font = "bold 15px Consolas, monospace";
      pctx.fillText("CHAIN 4663 // 100ms", 12, 22);
      const rows = [
        ["$NVDA-247", "+18.4%", true],
        ["$TENDIES", "+6942%", true],
        ["$AAPL-RWA", "+4.20%", true],
        ["$HOODRAT", "+1337%", true],
        ["$CASHCAT", "+420.6%", true],
        ["$PAPER", "-99.9%", false],
      ];
      const tick = Math.floor(t * 5);
      pctx.font = "bold 16px Consolas, monospace";
      rows.forEach(([sym, pct, up], idx) => {
        const y = 58 + idx * 32;
        const flash = ((tick + idx) % 6 === 0);
        pctx.fillStyle = flash ? "rgba(204, 255, 0, 0.25)" : "rgba(0, 200, 5, 0.08)";
        pctx.fillRect(8, y - 18, w - 16, 26);
        pctx.fillStyle = "#e8ffe8";
        pctx.fillText(sym, 14, y);
        pctx.fillStyle = up ? "#ccff00" : "#ff3355";
        pctx.fillText(pct, 146, y);
      });
    } else if (portalId === "P14") {
      // 'WEN AIRDROP' RUG-PULL SIMULATOR (+99,420% MOON -> INSTANT -99.99% RUGGED LOOP!)
      pctx.fillStyle = "#0b0d14";
      pctx.fillRect(0, 0, w, h);
      const u = (t % 4.0) / 4.0; // 0..0.62 parabolic moon, 0.62..1.0 instant vertical rug!
      const rugged = u > 0.62;
      pctx.strokeStyle = rugged ? "#ff1e42" : "#00ff55";
      pctx.lineWidth = 5;
      pctx.beginPath();
      const maxX = Math.floor(14 + Math.min(1.0, u / 0.62) * 165);
      pctx.moveTo(14, 210);
      for (let x = 14; x <= maxX; x += 8) {
        const p = (x - 14) / 165;
        const y = 210 - Math.pow(p, 2.4) * 162 + Math.sin(x * 0.25) * 4;
        pctx.lineTo(x, y);
      }
      if (rugged) {
        const drop = Math.min(1.0, (u - 0.62) / 0.08);
        pctx.lineTo(maxX + 6, 48 + drop * 195);
        pctx.lineTo(242, 243);
      }
      pctx.stroke();
      pctx.fillStyle = rugged ? "#ff2a55" : "#ccff00";
      pctx.font = "bold 20px Consolas, monospace";
      pctx.fillText(rugged ? "-99.99% RUGGED" : "+99,420% LFG!", 16, 32);
      pctx.font = "bold 14px Consolas, monospace";
      pctx.fillStyle = rugged ? "#ff99aa" : "#88ffaa";
      pctx.fillText(rugged ? "DEV SOLD ALL BAGS" : "WEN AIRDROP? SOON", 18, 246);
    } else if (portalId === "P04") {
      pctx.fillStyle = "#060b07";
      pctx.fillRect(0, 0, w, h);
      pctx.font = "bold 16px Consolas, monospace";
      const glyphs = "FUD01$#%@/:+=*";
      const cols = 13;
      const colW = w / cols;
      for (let c = 0; c < cols; c++) {
        const head = ((t * (2.8 + (c % 4) * 0.9) + c * 3.1) % 16);
        for (let r = 0; r < 14; r++) {
          const dist = (head - r + 16) % 16;
          if (dist < 7) {
            const ch = glyphs[(Math.floor(t * 7) + c * 5 + r * 3) % glyphs.length];
            pctx.fillStyle = dist < 1 ? "#ffffff" : `rgba(204,255,0,${Math.max(0.14, 1 - dist / 7)})`;
            pctx.fillText(ch, c * colW + 3, 18 + r * (h / 13.5));
          }
        }
      }
    } else if (portalId === "P05") {
      const bars = ["#e8e8e8", "#ccff00", "#00f0ff", "#22ee66", "#ff007a", "#ff2233", "#0033ff"];
      const bw = w / bars.length;
      bars.forEach((col, i) => {
        pctx.fillStyle = col;
        pctx.fillRect(i * bw, 0, bw + 1, h * 0.72);
      });
      const bandY = ((t * 120) % (h + 44)) - 22;
      pctx.fillStyle = "rgba(10,12,18,0.88)";
      pctx.fillRect(0, h * 0.72, w, h * 0.30);
      for (let s = 0; s < 140; s++) {
        pctx.fillStyle = s % 2 ? "rgba(255,255,255,0.55)" : "rgba(0,240,255,0.4)";
        const sx = ((s * 47 + Math.floor(t * 90)) % w);
        const sy = bandY + (((s * 19) % 28) - 14);
        pctx.fillRect(sx, sy, 8 + (s % 18), 3);
      }
    } else {
      pctx.fillStyle = "#f4f1ea";
      pctx.fillRect(0, 0, w, h);
      pctx.save();
      pctx.translate(w * 0.5, h * 0.5);
      pctx.rotate(-t * 2.2);
      pctx.strokeStyle = "#101116";
      pctx.lineWidth = 9;
      pctx.beginPath();
      for (let a = 0; a < Math.PI * 14; a += 0.14) {
        const rad = a * 4.4;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (a === 0) pctx.moveTo(px, py);
        else pctx.lineTo(px, py);
      }
      pctx.stroke();
      pctx.restore();
    }

    // Authentic CRT phosphor scanlines + rolling sync wave (warps INTO 3D plane automatically!)
    pctx.fillStyle = "rgba(0, 0, 0, 0.17)";
    for (let y = 0; y < h; y += 4) pctx.fillRect(0, y, w, 1.5);
    const syncY = ((t * 68) % h);
    const syncG = pctx.createLinearGradient(0, syncY - 18, 0, syncY + 18);
    syncG.addColorStop(0, "rgba(120, 235, 255, 0)");
    syncG.addColorStop(0.5, "rgba(120, 235, 255, 0.08)");
    syncG.addColorStop(1, "rgba(120, 235, 255, 0)");
    pctx.fillStyle = syncG;
    pctx.fillRect(0, syncY - 18, w, 36);

    // Subtle curved CRT glass diagonal reflection glare
    const glare = pctx.createLinearGradient(0, 0, w * 0.85, h * 0.85);
    glare.addColorStop(0.14, "rgba(210, 240, 255, 0)");
    glare.addColorStop(0.32, "rgba(210, 240, 255, 0.16)");
    glare.addColorStop(0.48, "rgba(210, 240, 255, 0)");
    pctx.fillStyle = glare;
    pctx.fillRect(0, 0, w, h);

    // Subtle CRT corner/edge tube vignette
    const vig = pctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.25, w * 0.5, h * 0.5, w * 0.72);
    vig.addColorStop(0, "rgba(0, 0, 0, 0)");
    vig.addColorStop(1, "rgba(2, 4, 8, 0.62)");
    pctx.fillStyle = vig;
    pctx.fillRect(0, 0, w, h);

    pctx.restore();
  }

  drawPortal(ctx, portalId, rect, t, portalQuad = null, portalInnerQuad = null) {
    // 1. Render crisp animated display onto offscreen 256x256 CRT canvas
    this.renderPortalFlatScreen(portalId, t);

    // 2. Build exact 3D outer opening quad + recessed inner CRT glass quad
    let outerQ;
    if (portalQuad && portalQuad.length === 4) {
      outerQ = [
        [portalQuad[0][0] - 3, portalQuad[0][1] - 3],
        [portalQuad[1][0] + 3, portalQuad[1][1] - 3],
        [portalQuad[2][0] + 3, portalQuad[2][1] + 3],
        [portalQuad[3][0] - 3, portalQuad[3][1] + 3],
      ];
    } else {
      const [x0, y0, x1, y1] = rect;
      outerQ = [[x0 - 3, y0 - 3], [x1 + 3, y0 - 3], [x1 + 3, y1 + 3], [x0 - 3, y1 + 3]];
    }

    // Recessed screen quad: inset 18px on the right (revealing the 3D right inner bevel wall in yaw=24 deg camera!)
    // and 12px from bottom (revealing the 3D bottom inner sill since portal is below horizonY=409.6!)
    const screenQ = [
      [outerQ[0][0] - 3, outerQ[0][1] + 1],
      [outerQ[1][0] - 19, outerQ[1][1] + 1.5],
      [outerQ[2][0] - 19, outerQ[2][1] - 13.5],
      [outerQ[3][0] - 3, outerQ[3][1] - 14.0],
    ];

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(outerQ[0][0], outerQ[0][1]);
    ctx.lineTo(outerQ[1][0], outerQ[1][1]);
    ctx.lineTo(outerQ[2][0], outerQ[2][1]);
    ctx.lineTo(outerQ[3][0], outerQ[3][1]);
    ctx.closePath();
    ctx.clip();

    // Dark recessed cavity backing
    ctx.fillStyle = "#0a0e16";
    ctx.fillRect(outerQ[0][0] - 8, outerQ[1][1] - 8, (outerQ[1][0] - outerQ[0][0]) + 16, (outerQ[3][1] - outerQ[1][1]) + 16);

    // 3. Projectively warp the entire 256x256 CRT display onto the exact 3D perspective screenQ (8x8 homography mesh!)
    this.drawImageProjectiveQuad(ctx, this.portalCanvas, screenQ, 8);

    // 4. Draw TRUE 3D RECESSED RIGHT INNER TUNNEL WALL (connects screen right edge -> front opening right edge!)
    const gRight = ctx.createLinearGradient(screenQ[1][0], 0, outerQ[1][0], 0);
    gRight.addColorStop(0, "#101c26");
    gRight.addColorStop(1, "#2a3542");
    ctx.fillStyle = gRight;
    ctx.beginPath();
    ctx.moveTo(screenQ[1][0], screenQ[1][1]);
    ctx.lineTo(outerQ[1][0], outerQ[1][1]);
    ctx.lineTo(outerQ[2][0], outerQ[2][1]);
    ctx.lineTo(screenQ[2][0], screenQ[2][1]);
    ctx.closePath();
    ctx.fill();

    // 5. Draw TRUE 3D RECESSED BOTTOM INNER SILL (visible below eye level, catches subtle screen bounce light!)
    const gBot = ctx.createLinearGradient(0, screenQ[3][1], 0, outerQ[3][1]);
    gBot.addColorStop(0, "#243b4a");
    gBot.addColorStop(1, "#111722");
    ctx.fillStyle = gBot;
    ctx.beginPath();
    ctx.moveTo(screenQ[3][0], screenQ[3][1]);
    ctx.lineTo(screenQ[2][0], screenQ[2][1]);
    ctx.lineTo(outerQ[2][0], outerQ[2][1]);
    ctx.lineTo(outerQ[3][0], outerQ[3][1]);
    ctx.closePath();
    ctx.fill();

    // Crisp dark bezel seam framing the recessed CRT glass
    ctx.strokeStyle = "rgba(4, 6, 10, 0.92)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(screenQ[0][0], screenQ[0][1]);
    ctx.lineTo(screenQ[1][0], screenQ[1][1]);
    ctx.lineTo(screenQ[2][0], screenQ[2][1]);
    ctx.lineTo(screenQ[3][0], screenQ[3][1]);
    ctx.closePath();
    ctx.stroke();

    // Soft 3D overhang shadows along the slanted top & left inner edges of the chest opening
    ctx.save();
    ctx.strokeStyle = "rgba(0, 0, 0, 0.58)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
    ctx.shadowBlur = 16;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(screenQ[3][0], screenQ[3][1]);
    ctx.lineTo(screenQ[0][0], screenQ[0][1]);
    ctx.lineTo(screenQ[1][0], screenQ[1][1]);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  /**
   * Compute full hierarchical skeletal pose for Torso, Left Arm, Right Arm, and Head.
   * Uses exact harmonic periods dividing 4.0s so WebM loops are 100% seamless!
   */
  computeRigPose(state, tSec) {
    const mode = state.idleMode || "BREATH";
    const active = state.fxBreath && mode !== "STATIC" && state.speed > 0;
    const amp = active ? (state.rigIntensity ?? 1.0) : 0.0;
    const armAmp = active ? (state.armSwing ?? 1.1) * amp : 0.0;
    const headAmp = active ? (state.headMotion ?? 1.0) * amp : 0.0;

    // Canonical ball-joint pivots driven from manifest.rigSpec (V2 Option B Elongated-Head defaults)
    const rsSpec = state.rigSpec || {};
    const wp = rsSpec.waistPivot || [550, 1092];
    const ls = rsSpec.leftShoulder || [244, 632];
    const rs = rsSpec.rightShoulder || [778, 642];
    const nk = rsSpec.neckPivot || [556, 534];

    if (!active) {
      return {
        wp, ls, rs, nk,
        torso: { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1 },
        lsWorld: [...ls],
        rsWorld: [...rs],
        nkWorld: [...nk],
        armL: { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1 },
        armR: { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1 },
        head: { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1, hover: 0 },
      };
    }

    // Quantize time to 12fps for tactile DADA stop-motion preset!
    let tRig = tSec * state.speed;
    if (mode === "DADA") {
      tRig = Math.floor(tRig * 12) / 12;
    }

    const TAU = Math.PI * 2;
    let period = 4.0;
    if (mode === "FIGHTER") period = 1.0;
    else if (mode === "FLOAT") period = 4.0;
    else if (mode === "DADA") period = 2.0;

    const ph = (tRig / period) * TAU;
    const phSlow = (tRig / 4.0) * TAU; // Exact 4.0s harmonic for subtle asymmetric weight sway!

    let tDx = 0, tDy = 0, tRot = 0, tSx = 1, tSy = 1;
    let alRot = 0, alDx = 0, alDy = 0, alSx = 1, alSy = 1;
    let arRot = 0, arDx = 0, arDy = 0, arSx = 1, arSy = 1;
    let hDx = 0, hDy = 0, hRot = 0, hHover = 0;

    const DEG = Math.PI / 180;

    if (mode === "BREATH") {
      // Canonical 4.0s TRUE DEEP BREATH x SUBTLE ZERO-G FLOAT:
      // Deep asymmetric lung cycle (t=0s exhale -> t=1.9s peak full chest inhale + gentle Zero-G lift -> t=4.0s slow exhale)
      const b = -Math.cos(ph) - 0.18 * Math.sin(ph * 2.0);
      const bL = -Math.cos(ph - 0.34) - 0.15 * Math.sin(2.0 * (ph - 0.34));
      const bR = -Math.cos(ph - 0.48) - 0.15 * Math.sin(2.0 * (ph - 0.48));
      const bH = -Math.cos(ph - 0.56) - 0.12 * Math.sin(2.0 * (ph - 0.56));
      const sway = Math.sin(ph);

      tSy = 1 + 0.023 * amp * b;
      tSx = 1 + 0.0135 * amp * b;
      tDy = (-5.5 * b - 1.5) * amp;
      tDx = 4.2 * amp * sway;
      tRot = (0.95 * sway + 0.30 * Math.sin(ph)) * amp * DEG;

      // Foreground Left Arm: clear outward muscular flare + buoyant lift on inhale, heavy relax on exhale
      alRot = (3.8 * bL + 0.75 * sway) * armAmp * DEG;
      alDx = -1.5 * armAmp * bL;
      alDy = (-3.0 * bL + 0.6) * armAmp;
      alSx = 1 + 0.011 * armAmp * bL;
      alSy = 1 + 0.013 * armAmp * bL;

      // Background Right Arm: lagging counter outward flare + gentle Zero-G float
      arRot = (-3.5 * bR + 0.65 * sway) * armAmp * DEG;
      arDx = 1.3 * armAmp * bR;
      arDy = (-2.6 * bR + 0.5) * armAmp;
      arSx = 1 + 0.010 * armAmp * bR;
      arSy = 1 + 0.012 * armAmp * bR;

      // Head: rides chest breath solidly on exhale -> gently floats ~5px weightlessly at peak inhale!
      hDy = (-4.0 * bH - 1.4) * headAmp;
      hDx = 3.2 * headAmp * Math.sin(ph - 0.42);
      hRot = (1.55 * Math.sin(ph - 0.55) + 0.45 * bH) * headAmp * DEG;
      hHover = Math.max(0, -hDy);

    } else if (mode === "FIGHTER") {
      // Punchy fighting-game idle stance: double-beat knee/waist bounce + pumping arms + head nod!
      const bounce = Math.sin(ph);
      const snap = Math.sin(ph * 2 - 0.5);
      const sway = Math.sin(phSlow);
      const armBeatL = Math.sin(ph - 0.32);
      const armBeatR = Math.sin(ph - 0.52);

      tSy = 1 + (0.030 * bounce + 0.008 * snap) * amp;
      tSx = 1 - 0.014 * bounce * amp + 0.014 * Math.abs(bounce) * amp;
      tDy = (6.0 - 4.5 * bounce - 1.0 * snap) * amp; // Grounded at bottom frame!
      tDx = 6.5 * sway * amp;
      tRot = (1.6 * sway + 0.8 * Math.cos(ph)) * amp * DEG;

      alRot = (5.4 * armBeatL + 1.3 * snap) * armAmp * DEG;
      alDx = -1.6 * armAmp * armBeatL;
      alDy = (2.6 - 2.0 * armBeatL) * armAmp;
      alSx = 1 + 0.018 * armAmp * armBeatL;
      alSy = 1 + 0.015 * armAmp * armBeatL;

      arRot = (-4.9 * armBeatR - 1.1 * snap) * armAmp * DEG;
      arDx = 1.3 * armAmp * armBeatR;
      arDy = (2.2 - 1.6 * armBeatR) * armAmp;
      arSx = 1 + 0.015 * armAmp * armBeatR;
      arSy = 1 + 0.014 * armAmp * armBeatR;

      hDy = (-5.5 * Math.sin(ph - 0.55) - 1.2 * snap + 4.5) * headAmp;
      hDx = 4.5 * Math.sin(phSlow - 0.35) * headAmp;
      hRot = (2.6 * Math.sin(ph - 0.85) + 1.1 * sway) * headAmp * DEG;
      hHover = Math.max(0, -hDy);

    } else if (mode === "FLOAT") {
      // Surreal Zero-G levitation: slow hypnotic heave, wide weightless arm drift, floating head!
      const f = Math.sin(ph);
      const f2 = Math.cos(ph);
      const driftL = Math.sin(ph - 0.55);
      const driftR = Math.sin(ph - 1.15);

      tSy = 1 + 0.020 * amp * f;
      tSx = 1 + 0.012 * amp * f;
      tDy = (-12.0 * f - 4.0) * amp;
      tDx = 8.5 * f2 * amp;
      tRot = (2.1 * f2) * amp * DEG;

      alRot = (5.8 * driftL + 1.2) * armAmp * DEG;
      alDx = -1.8 * armAmp * driftL;
      alDy = -4.5 * armAmp * driftL;
      alSx = 1 + 0.012 * armAmp * driftL;
      alSy = 1 + 0.012 * armAmp * driftL;

      arRot = (-5.2 * driftR - 1.0) * armAmp * DEG;
      arDx = 1.5 * armAmp * driftR;
      arDy = -3.6 * armAmp * driftR;
      arSx = 1 + 0.012 * armAmp * driftR;
      arSy = 1 + 0.012 * armAmp * driftR;

      hDy = (-13.0 * Math.sin(ph - 0.85) - 10.0) * headAmp;
      hDx = 6.5 * Math.cos(ph - 0.6) * headAmp;
      hRot = (3.4 * Math.sin(ph - 1.0)) * headAmp * DEG;
      hHover = Math.max(0, -hDy + 10 * headAmp);

    } else if (mode === "DADA") {
      // Tactile 12fps physical cut-out collage puppet feel!
      const b = Math.sin(ph);
      const b2 = Math.sin(ph * 2 + 0.3);
      const sway = Math.sin(phSlow);

      tSy = 1 + 0.028 * amp * b;
      tSx = 1 + 0.016 * amp * b;
      tDy = (5.0 - 4.0 * b) * amp;
      tDx = 5.5 * sway * amp;
      tRot = (1.8 * sway + 0.7 * b2) * amp * DEG;

      alRot = (5.6 * Math.sin(ph - 0.3) + 1.4 * b2) * armAmp * DEG;
      alDx = -1.5 * armAmp * b;
      alDy = (2.4 - 1.8 * b) * armAmp;

      arRot = (-5.0 * Math.sin(ph - 0.6) - 1.2 * b2) * armAmp * DEG;
      arDx = 1.3 * armAmp * b;
      arDy = (2.0 - 1.5 * b) * armAmp;

      hDy = (-5.0 * Math.sin(ph - 0.5) + 3.5) * headAmp;
      hDx = 4.5 * sway * headAmp;
      hRot = (3.2 * Math.sin(phSlow - 0.35) + 1.2 * b2) * headAmp * DEG;
      hHover = Math.max(0, -hDy);
    }

    // Parent Torso forward kinematics helper: maps any anatomical point into world canvas space
    const cT = Math.cos(tRot), sT = Math.sin(tRot);
    const xformTorsoPt = (px, py) => {
      const vx = (px - wp[0]) * tSx;
      const vy = (py - wp[1]) * tSy;
      return [
        wp[0] + tDx + vx * cT - vy * sT,
        wp[1] + tDy + vx * sT + vy * cT,
      ];
    };

    const lsWorld = xformTorsoPt(ls[0], ls[1]);
    const rsWorld = xformTorsoPt(rs[0], rs[1]);
    const nkWorld = xformTorsoPt(nk[0], nk[1]);

    return {
      wp, ls, rs, nk,
      torso: { dx: tDx, dy: tDy, rot: tRot, sx: tSx, sy: tSy },
      lsWorld, rsWorld, nkWorld,
      armL: { dx: alDx, dy: alDy, rot: tRot + alRot, sx: alSx, sy: alSy },
      armR: { dx: arDx, dy: arDy, rot: tRot + arRot, sx: arSx, sy: arSy },
      head: { dx: hDx, dy: hDy, rot: tRot + hRot, sx: 1, sy: 1, hover: hHover },
    };
  }

  /** Draw a tight-cropped rig piece with exact pivot rotation/scale in 1024 space */
  drawRigPart(ctx, img, box, pivotLocal, pivotWorld, xf) {
    if (!img || !box) return;
    const [bx, by, bw, bh] = box;
    ctx.save();
    ctx.translate(pivotWorld[0] + xf.dx, pivotWorld[1] + xf.dy);
    ctx.rotate(xf.rot);
    ctx.scale(xf.sx, xf.sy);
    ctx.drawImage(img, bx - pivotLocal[0], by - pivotLocal[1], bw, bh);
    ctx.restore();
  }

  drawDebugRigOverlay(ctx, pose) {
    ctx.save();
    const wpW = [pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy];
    const chestW = [
      (pose.lsWorld[0] + pose.rsWorld[0]) * 0.5,
      (pose.lsWorld[1] + pose.rsWorld[1]) * 0.5 + 30,
    ];
    const lsW = [pose.lsWorld[0] + pose.armL.dx, pose.lsWorld[1] + pose.armL.dy];
    const rsW = [pose.rsWorld[0] + pose.armR.dx, pose.rsWorld[1] + pose.armR.dy];
    const nkW = [pose.nkWorld[0] + pose.head.dx, pose.nkWorld[1] + pose.head.dy];

    // Arm bone endpoints (300px along arm angle)
    const alEnd = [
      lsW[0] + Math.sin(-pose.armL.rot) * 320 - 45,
      lsW[1] + Math.cos(-pose.armL.rot) * 320,
    ];
    const arEnd = [
      rsW[0] + Math.sin(-pose.armR.rot) * 300 + 85,
      rsW[1] + Math.cos(-pose.armR.rot) * 300,
    ];
    const hdEnd = [
      nkW[0] + Math.sin(pose.head.rot) * 210,
      nkW[1] - Math.cos(pose.head.rot) * 210,
    ];

    // Bone lines
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(0, 240, 255, 0.85)";
    ctx.beginPath();
    ctx.moveTo(wpW[0], wpW[1]); ctx.lineTo(chestW[0], chestW[1]);
    ctx.lineTo(nkW[0], nkW[1]); ctx.lineTo(hdEnd[0], hdEnd[1]);
    ctx.moveTo(chestW[0], chestW[1]); ctx.lineTo(lsW[0], lsW[1]); ctx.lineTo(alEnd[0], alEnd[1]);
    ctx.moveTo(chestW[0], chestW[1]); ctx.lineTo(rsW[0], rsW[1]); ctx.lineTo(arEnd[0], arEnd[1]);
    ctx.stroke();

    // Joint circles
    const joints = [
      { pt: wpW, label: "WAIST", col: "#ccff00" },
      { pt: lsW, label: "L_ARM (FRONT)", col: "#ff007a" },
      { pt: rsW, label: "R_ARM (BACK)", col: "#00f0ff" },
      { pt: nkW, label: "HEAD", col: "#ffcc33" },
    ];
    ctx.font = "bold 15px Consolas, monospace";
    for (const j of joints) {
      ctx.fillStyle = "#090a0e";
      ctx.beginPath(); ctx.arc(j.pt[0], j.pt[1], 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = j.col;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = j.col;
      ctx.fillText(j.label, j.pt[0] + 16, j.pt[1] + 5);
    }
    ctx.restore();
  }

  /**
   * Draw the Eye layer + live 60fps animations (supports BOTH authentic 10x OG Pixel-Art Eyes
   * with crisp 8-bit blink / pixel $TEARDROPS / pixel laser sweeps AND mixed-media vector/canvas eyes!).
   * Drawn inside the Head's exact transform matrix so eyes bob & tilt in 100% lockstep!
   */
  drawEyeLayer(ctx, eyeImg, eyeMeta, tSec, speed, active, rigSpec = null, eyeMmImgs = null, eyeBases = null) {
    if (!eyeMeta || eyeMeta.anim === "NONE") return;
    const anim = eyeMeta.anim || "";
    const t = active ? tSec * speed : 0;
    const TAU = Math.PI * 2;

    // ------------------------------------------------------------------
    // TRUE 3D PERSPECTIVE HIGH-VFX EYES (EYE3D_*) — Projective 24-deg sockets, extruded pods & visors!
    // ------------------------------------------------------------------
    if (anim.startsWith("EYE3D_")) {
      this.draw3DEyeLayer(ctx, eyeImg, eyeMeta, tSec, speed, active, eyeBases);
      return;
    }

    // ------------------------------------------------------------------
    // NON-PIXEL SURREAL MIXED-MEDIA MOTION EYES (MM_*) — High-res macro textures + bespoke 60fps FX!
    // ------------------------------------------------------------------
    if (anim.startsWith("MM_")) {
      this.drawMixedMediaEyeLayer(ctx, eyeImg, eyeMeta, tSec, speed, active, eyeMmImgs);
      return;
    }

    // ------------------------------------------------------------------
    // AUTHENTIC OG PIXEL-ART EYES (PX_*) — Crisp 12x nearest-neighbor pixels + live 8-bit motion!
    // ------------------------------------------------------------------
    if (anim.startsWith("PX_")) {
      if (!eyeImg) return;
      const S = this.size;
      const eyeCy = (rigSpec && rigSpec.eyeCy) || 348;
      const px = (rigSpec && rigSpec.pixelScale) || 12;

      // Compute crisp 8-bit blink scaleY or jitter transform
      let sy = 1.0, dx = 0, dy = 0;
      const blink = (period = 2.0, off = 0.0) => {
        if (!active) return 1.0;
        const u = ((t + off) % period) / period;
        if (u > 0.92 && u < 0.985) {
          const b = Math.sin(((u - 0.92) / 0.065) * Math.PI);
          return Math.max(0.14, 1.0 - b * 0.86);
        }
        return 1.0;
      };

      if (anim === "PX_BLINK" || anim === "PX_TEARDROPS" || anim === "PX_CAT") {
        sy = blink(anim === "PX_TEARDROPS" ? 4.0 : 2.0, 0.15);
      } else if (anim === "PX_ZOMBIE") {
        sy = blink(4.0, 0.6);
      } else if (anim === "PX_SCARED" && active) {
        dx = Math.round(Math.sin(t * 44) * 3);
        dy = Math.round(Math.cos(t * 51) * 3);
      } else if (anim === "PX_GLANCE" && active) {
        // Crisp 1-pixel quantized suspicious glance!
        const s = Math.sin((t / 2.0) * TAU);
        dx = s > 0.45 ? px : (s < -0.45 ? -px : 0);
      } else if (anim === "PX_OFFSET" && active) {
        dy = Math.round(Math.sin((t / 2.0) * TAU - 0.5) * 6);
      }

      // 1. Optional glowing aura behind glowing pixel visors / hellish / robot / hypno eyes!
      ctx.save();
      if (anim === "PX_VISOR_RED" || anim === "PX_VISOR_GRN" || anim === "PX_VISOR_BLU") {
        const glowCol = anim === "PX_VISOR_RED" ? "rgba(255,36,72,0.55)"
          : (anim === "PX_VISOR_GRN" ? "rgba(80,255,60,0.55)" : "rgba(0,225,255,0.60)");
        const pulse = 0.78 + 0.22 * Math.sin((t / 1.0) * TAU);
        ctx.shadowColor = glowCol;
        ctx.shadowBlur = 24 * pulse;
      } else if (anim === "PX_HELLISH") {
        const flick = 0.75 + 0.25 * Math.sin(t * 15) * Math.cos(t * 9);
        ctx.shadowColor = "rgba(255, 92, 12, 0.85)";
        ctx.shadowBlur = 22 * flick;
      } else if (anim === "PX_HYPNO") {
        const pulse = 0.7 + 0.3 * Math.sin((t / 2.0) * TAU);
        ctx.shadowColor = "rgba(255, 255, 255, 0.85)";
        ctx.shadowBlur = 18 * pulse;
      } else if (anim === "PX_ROBOT") {
        const pulse = 0.75 + 0.25 * Math.sin((t / 1.0) * TAU);
        ctx.shadowColor = "rgba(255, 28, 64, 0.75)";
        ctx.shadowBlur = 16 * pulse;
      } else if (anim === "PX_CAT") {
        ctx.shadowColor = "rgba(255, 195, 20, 0.55)";
        ctx.shadowBlur = 12;
      }

      // Draw crisp nearest-neighbor pixel eye layer with 8-bit blink squash around eyeCy!
      ctx.imageSmoothingEnabled = false;
      ctx.translate(dx, eyeCy + dy);
      ctx.scale(1.0, sy);
      ctx.translate(0, -eyeCy);

      if (anim === "PX_CORRUPT" && active) {
        // Authentic pixel RGB glitch double-ghost jitter!
        const burst = Math.sin(t * 19) > 0.55 ? px : 0;
        if (burst > 0) {
          ctx.save();
          ctx.globalAlpha = 0.55;
          ctx.drawImage(eyeImg, -burst, 0, S, S);
          ctx.drawImage(eyeImg, burst, 0, S, S);
          ctx.restore();
        }
      }
      ctx.drawImage(eyeImg, 0, 0, S, S);
      ctx.restore();

      // 2. Crisp Pixel-Grid Live Overlays (ONLY tasteful pixel $TEARDROPS — zero ugly white boxes on visors!)
      ctx.save();
      if (anim === "PX_TEARDROPS" && active) {
        // Chunky pixel-art $TEARDROPS falling down the V2 cube face from both eyes!
        const cols = (rigSpec && rigSpec.eyeTearCols) || [486, 498, 636, 648];
        const drops = [
          { x: cols[0], off: 0.0 }, { x: cols[1], off: 0.5 },
          { x: cols[2], off: 0.25 }, { x: cols[3], off: 0.75 },
        ];
        for (const d of drops) {
          const u = ((t / 2.0) + d.off) % 1.0;
          const py = eyeCy + 28 + Math.floor(u * 10) * px; // Quantized pixel steps!
          const alpha = u < 0.1 ? u / 0.1 : (u > 0.8 ? (1.0 - u) / 0.2 : 1.0);
          ctx.globalAlpha = Math.max(0, alpha * 0.95);
          ctx.fillStyle = "#16b8f2";
          ctx.fillRect(d.x, py, px, px * 2);
          ctx.fillStyle = "#7cf6ff";
          ctx.fillRect(d.x, py + px, px, px);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(d.x, py + px, Math.round(px * 0.5), Math.round(px * 0.5));
        }
      }
      ctx.restore();
      return;
    }

    // Legacy / non-pixel mixed-media eye mode
    if (eyeImg) {
      ctx.drawImage(eyeImg, 0, 0, this.size, this.size);
    }
    this.drawAnimatedEyes(ctx, eyeMeta, tSec, speed, active);
  }

  /**
   * TRUE 3D PERSPECTIVE HIGH-VFX EYE ENGINE (EYE3D_*)
   * All 12 eyes obey exact Camera3D 2-point perspective (fov=33 deg, yaw=24 deg, horizonY=409.6)
   * across 4 locked 3D Eye Bases: BASE_A (Dual Deep Recessed), BASE_B (Wide Recessed),
   * BASE_C (Extruded 3D Pods & Perspective Glasses), BASE_D (Panoramic Recessed Visor Bay).
   */
  draw3DEyeLayer(ctx, eyeImg, eyeMeta, tSec, speed, active, eyeBases = null) {
    const S = this.size;
    const anim = eyeMeta.anim || "";
    const baseKey = eyeMeta.base || "BASE_A";
    const bases = eyeBases || (window.SURREAL_FUDS_MANIFEST && window.SURREAL_FUDS_MANIFEST.eyeBases);
    if (!bases || !bases[baseKey]) {
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      return;
    }
    const baseSpec = bases[baseKey];
    const t = active ? tSec * speed : 0.9;
    const TAU = Math.PI * 2;
    const ph = (t / 4.0) * TAU;

    // Helper: draw true 3D recessed cavity + projectively warped 60fps VFX texture + bounce-lit inner walls!
    const drawRecessedCavity = (sock, texCanvas, rightCol, topCol, botCol, glassAlpha = 0.16, gridN = 6) => {
      const outer = sock.outer;
      const inner = sock.inner;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(outer[0][0], outer[0][1]);
      ctx.lineTo(outer[1][0], outer[1][1]);
      ctx.lineTo(outer[2][0], outer[2][1]);
      ctx.lineTo(outer[3][0], outer[3][1]);
      ctx.closePath();
      ctx.clip();

      // Dark backing
      ctx.fillStyle = "#06080e";
      ctx.fillRect(outer[0][0] - 8, outer[0][1] - 8, (outer[1][0] - outer[0][0]) + 16, (outer[3][1] - outer[0][1]) + 16);

      // Projectively warp live VFX texture onto recessed back wall (`inner` quad!)
      this.drawImageProjectiveQuad(ctx, texCanvas, inner, gridN);

      // 3D RIGHT inner tunnel wall (always visible in yaw=+24 deg!) catching live bounce glow!
      const gR = ctx.createLinearGradient(inner[1][0], 0, outer[1][0], 0);
      gR.addColorStop(0, rightCol[0]);
      gR.addColorStop(1, rightCol[1]);
      ctx.fillStyle = gR;
      ctx.beginPath();
      ctx.moveTo(inner[1][0], inner[1][1]);
      ctx.lineTo(outer[1][0], outer[1][1]);
      ctx.lineTo(outer[2][0], outer[2][1]);
      ctx.lineTo(inner[2][0], inner[2][1]);
      ctx.closePath();
      ctx.fill();

      // 3D TOP inner ceiling (visible above horizonY=409.6)
      if (inner[0][1] > outer[0][1] + 0.4) {
        ctx.fillStyle = topCol;
        ctx.beginPath();
        ctx.moveTo(outer[0][0], outer[0][1]);
        ctx.lineTo(outer[1][0], outer[1][1]);
        ctx.lineTo(inner[1][0], inner[1][1]);
        ctx.lineTo(inner[0][0], inner[0][1]);
        ctx.closePath();
        ctx.fill();
      }
      // 3D BOTTOM inner sill
      if (inner[3][1] < outer[3][1] - 0.4) {
        ctx.fillStyle = botCol;
        ctx.beginPath();
        ctx.moveTo(inner[3][0], inner[3][1]);
        ctx.lineTo(inner[2][0], inner[2][1]);
        ctx.lineTo(outer[2][0], outer[2][1]);
        ctx.lineTo(outer[3][0], outer[3][1]);
        ctx.closePath();
        ctx.fill();
      }

      // Soft internal ambient occlusion overhang along left & top edges
      ctx.strokeStyle = "rgba(0, 0, 0, 0.62)";
      ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      ctx.shadowBlur = 10;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(outer[3][0], outer[3][1]);
      ctx.lineTo(outer[0][0], outer[0][1]);
      ctx.lineTo(outer[1][0], outer[1][1]);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Subtle diagonal curved glass reflection across recessed socket
      if (glassAlpha > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${glassAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(outer[0][0], outer[0][1]);
        ctx.lineTo(outer[0][0] * 0.42 + outer[1][0] * 0.58, outer[0][1] * 0.42 + outer[1][1] * 0.58);
        ctx.lineTo(outer[0][0] * 0.30 + outer[3][0] * 0.70, outer[0][1] * 0.30 + outer[3][1] * 0.70);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    const quadCenter = (q) => [
      (q[0][0] + q[1][0] + q[2][0] + q[3][0]) * 0.25,
      (q[0][1] + q[1][1] + q[2][1] + q[3][1]) * 0.25,
    ];

    const ectx = this.eyeTexCtx;
    const EW = this.eyeTexCanvas.width;
    const EH = this.eyeTexCanvas.height;

    // ------------------------------------------------------------------
    // E01 [BASE_A]: OG CRYING $TEARDROPS [3D CRT] — Radiant 3D CRT pixel eyes + neon waterfall tears!
    // ------------------------------------------------------------------
    if (anim === "EYE3D_PIXEL_TEARS") {
      const blinkU = ((t + 0.15) % 4.0) / 4.0;
      const bSy = (blinkU > 0.92 && blinkU < 0.985) ? Math.max(0.14, 1.0 - Math.sin(((blinkU - 0.92) / 0.065) * Math.PI) * 0.86) : 1.0;

      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        ectx.fillStyle = "#040a18";
        ectx.fillRect(0, 0, EW, EH);

        // Moving CRT vertical refresh bar + phosphor scanlines
        const scanY = ((t * 140 + ei * 90) % (EH + 60)) - 30;
        const sg = ectx.createLinearGradient(0, scanY - 26, 0, scanY + 26);
        sg.addColorStop(0, "rgba(0,220,255,0)");
        sg.addColorStop(0.5, "rgba(0,235,255,0.22)");
        sg.addColorStop(1, "rgba(0,220,255,0)");
        ectx.fillStyle = sg;
        ectx.fillRect(0, scanY - 26, EW, 52);

        ectx.fillStyle = "rgba(0, 235, 255, 0.10)";
        for (let y = 0; y < EH; y += 6) ectx.fillRect(0, y, EW, 2);

        // Optically centered radiant CRT pixel orb (shifted +14px right so it centers in 24-deg socket!)
        const pulse = 0.82 + 0.18 * Math.sin(ph * 2 + ei);
        const cx = EW * 0.56, cy = EH * 0.48;
        ectx.save();
        ectx.translate(cx, cy);
        ectx.scale(1.0, bSy);
        const radG = ectx.createRadialGradient(0, 0, 12, 0, 0, 128);
        radG.addColorStop(0, `rgba(140, 252, 255, ${(0.88 * pulse).toFixed(3)})`);
        radG.addColorStop(0.42, `rgba(14, 165, 255, ${(0.55 * pulse).toFixed(3)})`);
        radG.addColorStop(0.75, `rgba(28, 42, 195, ${(0.28 * pulse).toFixed(3)})`);
        radG.addColorStop(1, "rgba(0, 0, 0, 0)");
        ectx.fillStyle = radG;
        ectx.fillRect(-140, -140, 280, 280);

        // Subtle CRT RGB chromatic fringe + huge glowing 8-bit crying eye cluster
        const px = 26;
        const rows = [
          [-2, -2, "#1c48d8"], [-1, -2, "#24c6ff"], [0, -2, "#80f8ff"], [1, -2, "#24c6ff"],
          [-3, -1, "#1c48d8"], [-2, -1, "#5cf4ff"], [-1, -1, "#ffffff"], [0, -1, "#ffffff"], [1, -1, "#5cf4ff"], [2, -1, "#1c48d8"],
          [-3, 0, "#1c48d8"], [-2, 0, "#3ae4ff"], [-1, 0, "#ffffff"], [0, 0, "#7cf8ff"], [1, 0, "#1aa8ff"], [2, 0, "#1c48d8"],
          [-2, 1, "#1aa8ff"], [-1, 1, "#7cf8ff"], [0, 1, "#7cf8ff"], [1, 1, "#1aa8ff"],
          [-1, 2, "#3ae4ff"], [0, 2, "#98fcff"],
        ];
        ectx.shadowColor = "#00f0ff";
        ectx.shadowBlur = 14;
        for (const [gx, gy, col] of rows) {
          ectx.fillStyle = col;
          ectx.fillRect(gx * px, gy * px, px - 1, px - 1);
        }
        ectx.restore();

        // Neon tear stream pooling at bottom sill of the recessed socket
        for (let k = 0; k < 5; k++) {
          const tu = ((t * 1.15) + k * 0.21 + ei * 0.35) % 1.0;
          const tx = cx - 44 + k * 22;
          const ty = cy + 48 + tu * 90;
          ectx.fillStyle = k % 2 === 0 ? "#8cfaff" : "#20c4ff";
          ectx.fillRect(tx, ty, 12, 22);
        }
        drawRecessedCavity(sock, this.eyeTexCanvas, ["#0e4a6a", "#207298"], "#081c2e", "#1c6a8e", 0.18);
      });
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // HUGE VOLUMETRIC OVER-RIM VFX: Luminous neon cyan waterfall streams, cascading pixel droplets & glowing '$' tears!
      ctx.save();
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const bx = (sock.outer[3][0] + sock.outer[2][0]) * 0.5;
        const by = (sock.outer[3][1] + sock.outer[2][1]) * 0.5;
        const sc = ei === 0 ? 1.0 : 0.90;

        // Luminous cyan CRT spill under socket rim
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const spG = ctx.createRadialGradient(bx, by + 18 * sc, 6, bx, by + 30 * sc, 68 * sc);
        spG.addColorStop(0, "rgba(0, 240, 255, 0.34)");
        spG.addColorStop(0.6, "rgba(20, 120, 255, 0.14)");
        spG.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = spG;
        ctx.beginPath(); ctx.arc(bx, by + 26 * sc, 68 * sc, 0, TAU); ctx.fill();
        ctx.restore();

        // Cascading pixel tear columns + bright '$' teardrops falling down cheek!
        for (let k = 0; k < 6; k++) {
          const u = ((t / 1.6) + ei * 0.29 + k * 0.167) % 1.0;
          const colX = (k - 2.5) * 14 * sc;
          const dy = 2 + Math.floor(u * 13) * (10.5 * sc);
          const al = u < 0.08 ? u / 0.08 : (u > 0.76 ? (1 - u) / 0.24 : 1.0);
          ctx.globalAlpha = Math.max(0, al * 0.96);
          ctx.shadowColor = "#00f4ff";
          ctx.shadowBlur = 12;
          if (k === 1 || k === 4) {
            ctx.font = `900 ${Math.round(18 * sc)}px Consolas, monospace`;
            ctx.fillStyle = "#b8ffff";
            ctx.fillText("$", bx + colX - 5 * sc, by + dy + 12 * sc);
          } else {
            const p = Math.round(9 * sc);
            ctx.fillStyle = "#0ea8ff";
            ctx.fillRect(bx + colX, by + dy, p, p * 2.2);
            ctx.fillStyle = "#d4ffff";
            ctx.fillRect(bx + colX + 2, by + dy + p * 0.9, p - 4, p);
          }
        }
      });
      ctx.restore();

    // ------------------------------------------------------------------
    // E02 [BASE_A]: BLACK HOLE EVENT HORIZON — Gargantua relativistic lensing + violet-gold flares!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_BLACK_HOLE") {
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const dir = ei === 0 ? 1 : -1;
        const cx = EW * 0.56, cy = EH * 0.50;
        ectx.fillStyle = "#030208";
        ectx.fillRect(0, 0, EW, EH);

        // Deep cosmic starfield being warped inward
        for (let s = 0; s < 22; s++) {
          const ang = s * 2.399 + ph * 0.25 * dir;
          const dist = 54 + ((s * 29 + Math.floor(t * 24)) % 92);
          ectx.fillStyle = s % 3 === 0 ? "rgba(210,160,255,0.75)" : "rgba(255,235,190,0.8)";
          ectx.fillRect(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, 2.5, 2.5);
        }

        // Intense molten-gold & ultraviolet gravitational lensing halo
        const bgG = ectx.createRadialGradient(cx, cy, 26, cx, cy, 138);
        bgG.addColorStop(0, "rgba(255, 232, 135, 1.0)");
        bgG.addColorStop(0.28, "rgba(255, 128, 24, 0.88)");
        bgG.addColorStop(0.56, "rgba(155, 42, 235, 0.52)");
        bgG.addColorStop(1, "rgba(4, 2, 10, 0)");
        ectx.fillStyle = bgG;
        ectx.fillRect(0, 0, EW, EH);

        ectx.save();
        ectx.translate(cx, cy);
        ectx.rotate(-0.18);

        // Upper & lower gravitationally bent Gargantua Einstein arches!
        ectx.save();
        ectx.shadowColor = "#ffaa22";
        ectx.shadowBlur = 18;
        ectx.strokeStyle = "rgba(255, 224, 138, 0.92)";
        ectx.lineWidth = 7;
        ectx.beginPath(); ectx.arc(0, 0, 58, Math.PI * 1.06, Math.PI * 1.94); ectx.stroke();
        ectx.strokeStyle = "rgba(255, 148, 48, 0.78)";
        ectx.lineWidth = 5;
        ectx.beginPath(); ectx.arc(0, 0, 56, Math.PI * 0.08, Math.PI * 0.92); ectx.stroke();
        ectx.restore();

        // Swirling tilted relativistic accretion plasma rings (back half -> black hole -> bright front slash!)
        for (let r = 0; r < 6; r++) {
          const rot = ph * dir * (1 + (r % 2)) + r * 1.05;
          const rx = 68 + r * 12;
          const ry = 18 + r * 5.2;
          ectx.strokeStyle = r % 2 === 0 ? "rgba(255, 232, 148, 0.90)" : "rgba(215, 105, 255, 0.78)";
          ectx.lineWidth = 5.0 - r * 0.48;
          ectx.beginPath();
          ectx.ellipse(0, 0, rx, ry, 0, rot, rot + Math.PI * 1.25);
          ectx.stroke();
        }

        // Pitch-black singularity core + blinding white-gold photon ring!
        ectx.fillStyle = "#010004";
        ectx.beginPath(); ectx.arc(0, 0, 44, 0, TAU); ectx.fill();
        ectx.strokeStyle = "#fff8d8";
        ectx.shadowColor = "#ffbb33";
        ectx.shadowBlur = 14;
        ectx.lineWidth = 4;
        ectx.beginPath(); ectx.arc(0, 0, 45.5, 0, TAU); ectx.stroke();
        ectx.shadowBlur = 0;

        // Blazing foreground Doppler-beamed accretion jet slashing straight across the void!
        const jetG = ectx.createLinearGradient(-118, 0, 118, 0);
        jetG.addColorStop(0, "rgba(180,60,255,0)");
        jetG.addColorStop(0.22, "rgba(255,148,38,0.88)");
        jetG.addColorStop(0.50, "rgba(255,252,220,0.98)");
        jetG.addColorStop(0.78, "rgba(255,112,32,0.88)");
        jetG.addColorStop(1, "rgba(180,60,255,0)");
        ectx.fillStyle = jetG;
        ectx.beginPath(); ectx.ellipse(0, 8, 118, 7.5, 0, 0, TAU); ectx.fill();

        // Swirling gold & violet plasma sparks spiralling inward
        for (let k = 0; k < 18; k++) {
          const u = ((t / 2.0) + k / 18.0) % 1.0;
          const ang = k * 1.7 + u * TAU * dir * 1.5;
          const dist = (1.0 - u) * 116 + 47;
          ectx.fillStyle = k % 3 === 0 ? "#d296ff" : "#fff0a8";
          ectx.beginPath(); ectx.arc(Math.cos(ang) * dist, Math.sin(ang) * dist * 0.56, 2.4 + (1 - u) * 2.8, 0, TAU); ectx.fill();
        }
        ectx.restore();

        drawRecessedCavity(sock, this.eyeTexCanvas, ["#582d14", "#2e1642"], "#180a14", "#5c3214", 0.08);
      });
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // HUGE VOLUMETRIC OVER-RIM VFX: Blazing golden-violet gravitational lensing corona & orbiting star-motes outside sockets!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const [cx, cy] = quadCenter(sock.outer);
        const pulse = 0.72 + 0.28 * Math.sin(ph * 2 + ei);
        const g = ctx.createRadialGradient(cx, cy, 18, cx, cy, 86);
        g.addColorStop(0, `rgba(255, 212, 95, ${(0.36 * pulse).toFixed(3)})`);
        g.addColorStop(0.45, `rgba(255, 110, 28, ${(0.22 * pulse).toFixed(3)})`);
        g.addColorStop(0.75, `rgba(175, 58, 255, ${(0.16 * pulse).toFixed(3)})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, 86, 0, TAU); ctx.fill();

        // Thin blazing tilted relativistic light streak slashing out past bezel!
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.14);
        const sg = ctx.createLinearGradient(-88, 0, 88, 0);
        sg.addColorStop(0, "rgba(255,140,30,0)");
        sg.addColorStop(0.5, `rgba(255,244,190,${(0.75 * pulse).toFixed(3)})`);
        sg.addColorStop(1, "rgba(180,70,255,0)");
        ctx.fillStyle = sg;
        ctx.fillRect(-88, -2.0, 176, 4.0);
        ctx.restore();
      });
      ctx.restore();

    // ------------------------------------------------------------------
    // E03 [BASE_A]: MAGRITTE STORM WINDOWS — Surreal painted sky, floating emerald apple & forking lightning!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_MAGRITTE_STORM") {
      // Frequent dramatic twin-bolt surreal storm strikes!
      const s1 = Math.max(0, Math.sin(ph * 2.0 + 0.4) - 0.72) / 0.28;
      const s2 = Math.max(0, Math.sin(ph * 5.0 + 1.9) - 0.80) / 0.20;
      const flash = Math.min(1.0, s1 + s2 * 0.85);

      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const cx = EW * 0.56;
        // Rich oil-painted Magritte sky gradient (deep dramatic twilight cobalt -> sunlit azure!)
        const sky = ectx.createLinearGradient(0, 0, 0, EH);
        sky.addColorStop(0, flash > 0.15 ? "#5282d8" : "#12428c");
        sky.addColorStop(0.55, flash > 0.15 ? "#8ec4f8" : "#2e84d8");
        sky.addColorStop(1, flash > 0.15 ? "#e6f6ff" : "#a8dcf8");
        ectx.fillStyle = sky;
        ectx.fillRect(0, 0, EW, EH);

        // Diagonal golden surreal sun god-rays slanting down from top-left
        ectx.save();
        ectx.globalCompositeOperation = "screen";
        for (let r = 0; r < 3; r++) {
          const rx = 20 + r * 72 + Math.sin(ph + r) * 14;
          const rg = ectx.createLinearGradient(rx, 0, rx + 50, EH);
          rg.addColorStop(0, "rgba(255, 245, 200, 0.24)");
          rg.addColorStop(1, "rgba(255, 245, 200, 0)");
          ectx.fillStyle = rg;
          ectx.beginPath();
          ectx.moveTo(rx, 0); ectx.lineTo(rx + 42, 0);
          ectx.lineTo(rx + 105, EH); ectx.lineTo(rx + 48, EH);
          ectx.closePath(); ectx.fill();
        }
        ectx.restore();

        // Lush layered painterly shaded cumulus clouds (shadow underside + bright cream tops!)
        for (let k = 0; k < 4; k++) {
          const clx = (((t * (16 + k * 6) + k * 82 + ei * 55) % (EW + 140)) - 70);
          const cly = 56 + k * 52 + Math.sin(ph + k) * 7;
          const rad = 32 + (k % 2) * 12;
          // Cool slate cloud underside
          ectx.fillStyle = "rgba(88, 128, 178, 0.52)";
          ectx.beginPath(); ectx.ellipse(clx + 4, cly + 12, rad * 1.45, rad * 0.58, 0, 0, TAU); ectx.fill();
          this.drawCloud(ectx, clx, cly, rad);
        }

        // Surreal floating Magritte glowing emerald-green apple bobbing gently inside the window!
        const ax = cx + Math.sin(ph + ei * 1.6) * 14;
        const ay = EH * 0.52 + Math.cos(ph * 2 + ei) * 10;
        ectx.save();
        ectx.translate(ax, ay);
        ectx.shadowColor = "rgba(0, 35, 15, 0.55)";
        ectx.shadowBlur = 12;
        const ag = ectx.createRadialGradient(-10, -10, 4, 0, 0, 34);
        ag.addColorStop(0, "#b8ff68");
        ag.addColorStop(0.45, "#42c83a");
        ag.addColorStop(1, "#125c1c");
        ectx.fillStyle = ag;
        ectx.beginPath();
        ectx.arc(-7, 2, 23, 0, TAU);
        ectx.arc(7, 2, 23, 0, TAU);
        ectx.fill();
        // Crisp curved apple stem & leaf
        ectx.shadowBlur = 0;
        ectx.strokeStyle = "#4a2c14";
        ectx.lineWidth = 4;
        ectx.beginPath(); ectx.moveTo(0, -18); ectx.quadraticCurveTo(4, -32, 12, -34); ectx.stroke();
        ectx.fillStyle = "#52d846";
        ectx.beginPath(); ectx.ellipse(14, -27, 11, 5.5, -0.45, 0, TAU); ectx.fill();
        // Glossy specular apple highlight
        ectx.fillStyle = "rgba(255, 255, 255, 0.55)";
        ectx.beginPath(); ectx.ellipse(-11, -7, 6, 11, -0.3, 0, TAU); ectx.fill();
        ectx.restore();

        // Blinding forked white-electric surreal lightning strike flashing behind/across clouds!
        if (flash > 0.08) {
          ectx.save();
          ectx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, flash * 1.25).toFixed(3)})`;
          ectx.shadowColor = "#88e8ff";
          ectx.shadowBlur = 22;
          ectx.lineWidth = 6;
          const lx0 = ei === 0 ? cx - 26 : cx + 18;
          ectx.beginPath();
          ectx.moveTo(lx0, 0);
          ectx.lineTo(lx0 - 24, 64);
          ectx.lineTo(lx0 + 22, 124);
          ectx.lineTo(lx0 - 18, 194);
          ectx.lineTo(lx0 + 14, EH);
          ectx.stroke();
          ectx.lineWidth = 3;
          ectx.beginPath();
          ectx.moveTo(lx0 + 22, 124);
          ectx.lineTo(lx0 + 68, 178);
          ectx.stroke();
          ectx.restore();
        }

        // Slanted glistening storm rain streaks
        ectx.strokeStyle = "rgba(225, 248, 255, 0.52)";
        ectx.lineWidth = 2;
        for (let k = 0; k < 10; k++) {
          const du = ((t * 0.85) + k * 0.13 + ei * 0.3) % 1.0;
          const rx = 22 + ((k * 37) % (EW - 44));
          const ry = du * EH;
          ectx.beginPath(); ectx.moveTo(rx, ry); ectx.lineTo(rx - 6, ry + 18); ectx.stroke();
        }
        const wallR = flash > 0.15 ? ["#8cd4ff", "#4c88c4"] : ["#2e5884", "#487ca8"];
        drawRecessedCavity(sock, this.eyeTexCanvas, wallR, "#183254", "#548cb8", 0.24);
      });
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // VOLUMETRIC OVER-RIM VFX: Electric sky-blue storm lightning spill illuminating gilded museum frame!
      if (flash > 0.12) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        [baseSpec.L, baseSpec.R].forEach((sock) => {
          const [cx, cy] = quadCenter(sock.outer);
          const lg = ctx.createRadialGradient(cx, cy, 12, cx, cy, 92);
          lg.addColorStop(0, `rgba(215, 245, 255, ${(0.55 * flash).toFixed(3)})`);
          lg.addColorStop(0.5, `rgba(90, 190, 255, ${(0.28 * flash).toFixed(3)})`);
          lg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = lg;
          ctx.beginPath(); ctx.arc(cx, cy, 92, 0, TAU); ctx.fill();
        });
        ctx.restore();
      }

    // ------------------------------------------------------------------
    // E04 [BASE_A]: BULL / BEAR CANDLE ORACLE — Parabolic emerald breakout vs crimson liquidation crash!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_CANDLE_ORACLE") {
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const isBull = ei === 0;
        ectx.fillStyle = isBull ? "#031610" : "#1a040a";
        ectx.fillRect(0, 0, EW, EH);

        // Glowing financial ambient core
        const bgG = ectx.createRadialGradient(EW * 0.56, EH * 0.5, 10, EW * 0.56, EH * 0.5, 130);
        bgG.addColorStop(0, isBull ? "rgba(18, 255, 168, 0.30)" : "rgba(255, 32, 82, 0.30)");
        bgG.addColorStop(1, "rgba(0,0,0,0)");
        ectx.fillStyle = bgG;
        ectx.fillRect(0, 0, EW, EH);

        // Terminal reticle grid
        ectx.strokeStyle = isBull ? "rgba(0, 255, 180, 0.20)" : "rgba(255, 42, 92, 0.20)";
        ectx.lineWidth = 1.6;
        for (let g = 32; g < EW; g += 32) {
          ectx.beginPath(); ectx.moveTo(g, 0); ectx.lineTo(g, EH); ectx.stroke();
          ectx.beginPath(); ectx.moveTo(0, g); ectx.lineTo(EW, g); ectx.stroke();
        }

        const colMain = isBull ? "#1cffb8" : "#ff2458";
        const colHi = isBull ? "#e2fff6" : "#ffd0dc";
        const nC = 6;
        const cw = (EW - 26) / nC;
        const pts = [];
        ectx.save();
        ectx.shadowColor = colMain;
        ectx.shadowBlur = 12;
        for (let i = 0; i < nC; i++) {
          const cx = 18 + (i + 0.5) * cw;
          const trend = isBull ? Math.pow(1.0 - i / nC, 1.35) : Math.pow(i / nC, 1.25);
          const wave = Math.sin(ph * 2 + i * 0.9 + ei) * 18;
          const midY = 58 + trend * 138 + wave;
          pts.push([cx, midY]);
          const bh = 34 + 30 * (0.5 + 0.5 * Math.cos(ph * 2 - i * 1.1));
          ectx.strokeStyle = colMain;
          ectx.lineWidth = 4;
          ectx.beginPath(); ectx.moveTo(cx, midY - bh * 0.92); ectx.lineTo(cx, midY + bh * 0.92); ectx.stroke();
          ectx.fillStyle = colMain;
          ectx.fillRect(cx - cw * 0.36, midY - bh * 0.5, cw * 0.72, bh);
          ectx.fillStyle = colHi;
          ectx.fillRect(cx - cw * 0.36 + 2, midY - bh * 0.5 + 2, 5, bh - 4);
        }
        // Glowing exponential moving-average laser trend curve!
        ectx.strokeStyle = colHi;
        ectx.lineWidth = 3.2;
        ectx.beginPath();
        pts.forEach(([x, y], idx) => (idx === 0 ? ectx.moveTo(x, y) : ectx.lineTo(x, y)));
        ectx.stroke();
        ectx.restore();

        // Bold glowing ticker badge
        ectx.font = "900 28px Consolas, monospace";
        ectx.shadowColor = colMain;
        ectx.shadowBlur = 10;
        ectx.fillStyle = colHi;
        ectx.fillText(isBull ? "▲ +999%" : "▼ REKT", 26, 36);
        ectx.shadowBlur = 0;

        const wallR = isBull ? ["#0b4c38", "#188868"] : ["#580d22", "#8e183c"];
        drawRecessedCavity(sock, this.eyeTexCanvas, wallR, "#0c141c", wallR[0], 0.16);
      });
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // HUGE VOLUMETRIC OVER-RIM VFX: Emerald Bull breakout laser beam (Left) & Crimson liquidation ember cascade (Right)!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const isBull = ei === 0;
        const [cx, cy] = quadCenter(sock.outer);
        const pulse = 0.72 + 0.28 * Math.sin(ph * 3 + ei);
        const g = ctx.createRadialGradient(cx, cy, 14, cx, cy, 80);
        g.addColorStop(0, isBull ? `rgba(28, 255, 184, ${(0.34 * pulse).toFixed(3)})` : `rgba(255, 36, 88, ${(0.36 * pulse).toFixed(3)})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, 80, 0, TAU); ctx.fill();

        // Flying upward green pump sparks (Left) vs falling red liquidation sparks (Right)!
        for (let k = 0; k < 5; k++) {
          const u = ((t / 1.5) + k * 0.2 + ei * 0.4) % 1.0;
          const sx = cx + (k - 2) * 14;
          const sy = isBull ? (sock.outer[0][1] + 6 - u * 44) : (sock.outer[3][1] - 4 + u * 52);
          ctx.globalAlpha = Math.sin(u * Math.PI) * 0.95;
          ctx.fillStyle = isBull ? "#88ffda" : "#ff6688";
          ctx.fillRect(sx, sy, 4, isBull ? 12 : 14);
        }
      });
      ctx.restore();

    // ------------------------------------------------------------------
    // E05 [BASE_A]: ABYSSAL KOI PORTALS — Bioluminescent deep-water shrines + twin flowing silk-veil Koi!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_KOI_PORTALS") {
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const cx = EW * 0.56, cy = EH * 0.50;
        const wg = ectx.createRadialGradient(cx - 10, cy - 28, 14, cx, cy, 152);
        wg.addColorStop(0, "#42fff8");
        wg.addColorStop(0.45, "#0a9eb2");
        wg.addColorStop(0.82, "#04465c");
        wg.addColorStop(1, "#021c28");
        ectx.fillStyle = wg;
        ectx.fillRect(0, 0, EW, EH);

        // Luminous diagonal underwater cathedral sun-shafts!
        ectx.save();
        ectx.globalCompositeOperation = "screen";
        for (let r = 0; r < 4; r++) {
          const rx = 28 + r * 58 + Math.sin(ph + r * 1.4 + ei) * 16;
          const rg = ectx.createLinearGradient(rx, 0, rx + 36, EH);
          rg.addColorStop(0, "rgba(180, 255, 255, 0.34)");
          rg.addColorStop(1, "rgba(60, 220, 240, 0)");
          ectx.fillStyle = rg;
          ectx.beginPath();
          ectx.moveTo(rx, 0); ectx.lineTo(rx + 26, 0);
          ectx.lineTo(rx + 66, EH); ectx.lineTo(rx + 26, EH);
          ectx.closePath(); ectx.fill();
        }
        ectx.restore();

        // Glowing lotus water ripple rings
        for (let r = 0; r < 2; r++) {
          const ru = ((t / 2.5) + r * 0.5 + ei * 0.3) % 1.0;
          ectx.strokeStyle = `rgba(200, 255, 255, ${(0.42 * (1 - ru)).toFixed(3)})`;
          ectx.lineWidth = 2.5;
          ectx.beginPath(); ectx.ellipse(cx, cy, 24 + ru * 92, 16 + ru * 64, 0, 0, TAU); ectx.stroke();
        }

        // TWIN sinuous multi-segment golden-crimson & pearl-gold silk-veil Koi fish orbiting gracefully!
        const dir = ei === 0 ? 1 : -1;
        for (let fi = 0; fi < 2; fi++) {
          const ang = ph * dir + ei * 1.6 + fi * Math.PI;
          const rOrb = fi === 0 ? 54 : 38;
          const kx = cx + Math.cos(ang) * rOrb;
          const ky = cy + Math.sin(ang) * (rOrb * 0.85);
          const headAng = ang + (dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
          const wag = Math.sin(t * 9.5 + ei + fi * 2.4);
          const fsc = fi === 0 ? 1.22 : 0.86;
          ectx.save();
          ectx.translate(kx, ky);
          ectx.rotate(headAng);
          ectx.scale(fsc, fsc);
          // Soft dark underwater fish shadow
          ectx.fillStyle = "rgba(0, 24, 38, 0.35)";
          ectx.beginPath(); ectx.ellipse(-4, 14, 34, 12, 0, 0, TAU); ectx.fill();
          // Flowing translucent double silk-veil tail fin!
          ectx.fillStyle = fi === 0 ? "rgba(255, 165, 55, 0.86)" : "rgba(255, 240, 210, 0.82)";
          ectx.beginPath();
          ectx.moveTo(-24, 0);
          ectx.quadraticCurveTo(-44, -22 + wag * 14, -64, -26 + wag * 24);
          ectx.quadraticCurveTo(-48, wag * 10, -64, 26 + wag * 24);
          ectx.quadraticCurveTo(-44, 22 + wag * 14, -24, 0);
          ectx.fill();
          // Flowing translucent side pectoral veil fins
          ectx.fillStyle = "rgba(255, 250, 235, 0.78)";
          ectx.beginPath(); ectx.ellipse(6, -21, 16, 7.5, -0.55 + wag * 0.12, 0, TAU); ectx.fill();
          ectx.beginPath(); ectx.ellipse(6, 21, 16, 7.5, 0.55 - wag * 0.12, 0, TAU); ectx.fill();
          // Sculpted Koi body (luminous gold/ivory + vivid vermilion & ink calico markings)
          const kg = ectx.createLinearGradient(-34, 0, 34, 0);
          kg.addColorStop(0, fi === 0 ? "#ffe5a8" : "#fff8ec");
          kg.addColorStop(1, fi === 0 ? "#ff8820" : "#ffd278");
          ectx.fillStyle = kg;
          ectx.beginPath(); ectx.ellipse(0, 0, 36, 15, 0, 0, TAU); ectx.fill();
          // Vivid crimson calico spots + gold dorsal stripe
          ectx.fillStyle = fi === 0 ? "#ff2a14" : "#ff5a1c";
          ectx.beginPath(); ectx.ellipse(14, -2, 15, 10, 0.2, 0, TAU); ectx.fill();
          ectx.beginPath(); ectx.ellipse(-11, 4, 12, 8, -0.25, 0, TAU); ectx.fill();
          ectx.fillStyle = "#161822";
          ectx.beginPath(); ectx.arc(-1, -6, 4.5, 0, TAU); ectx.fill();
          // Glowing dorsal highlight
          ectx.strokeStyle = "rgba(255,255,235,0.85)";
          ectx.lineWidth = 2.5;
          ectx.beginPath(); ectx.moveTo(-22, wag * 3); ectx.quadraticCurveTo(0, -wag * 2, 24, 0); ectx.stroke();
          ectx.restore();
        }

        // Pearlescent rising bioluminescent air bubbles
        for (let k = 0; k < 10; k++) {
          const bu = ((t / 2.0) + k / 10.0 + ei * 0.4) % 1.0;
          const bx = 28 + ((k * 37) % (EW - 56)) + Math.sin(bu * TAU + k) * 10;
          const by = EH - bu * (EH + 20);
          const br = 3.5 + (k % 3) * 2.5;
          ectx.fillStyle = "rgba(180, 255, 255, 0.28)";
          ectx.strokeStyle = "rgba(235, 255, 255, 0.92)";
          ectx.lineWidth = 2;
          ectx.beginPath(); ectx.arc(bx, by, br, 0, TAU); ectx.fill(); ectx.stroke();
        }
        drawRecessedCavity(sock, this.eyeTexCanvas, ["#0b6476", "#1aa4b8"], "#053644", "#12849a", 0.24);
      });
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // VOLUMETRIC OVER-RIM VFX: Soft bioluminescent aquamarine caustic glow & escaping bubbles outside the bezel!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const [cx, cy] = quadCenter(sock.outer);
        const g = ctx.createRadialGradient(cx, cy, 16, cx, cy, 76);
        g.addColorStop(0, "rgba(66, 255, 248, 0.26)");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, 76, 0, TAU); ctx.fill();
        for (let b = 0; b < 3; b++) {
          const bu = ((t / 2.0) + b * 0.33 + ei * 0.5) % 1.0;
          const bx = cx + (b - 1) * 24 + Math.sin(bu * TAU) * 6;
          const by = sock.outer[0][1] + 8 - bu * 36;
          ctx.globalAlpha = Math.sin(bu * Math.PI) * 0.85;
          ctx.strokeStyle = "#c8ffff";
          ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.arc(bx, by, 3 + b * 1.4, 0, TAU); ctx.stroke();
        }
      });
      ctx.restore();

    // ------------------------------------------------------------------
    // E06 [BASE_B]: SOLAR ECLIPSE KATANA SLITS — Blazing eclipse core + slashing diagonal katana light arcs!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_KATANA_ECLIPSE") {
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const cx = EW * 0.56, cy = EH * 0.50;
        ectx.fillStyle = "#080208";
        ectx.fillRect(0, 0, EW, EH);
        const pulse = 0.80 + 0.20 * Math.sin(ph * 4 + ei);
        const g = ectx.createRadialGradient(cx, cy, 12, cx, cy, 134);
        g.addColorStop(0, `rgba(255, 245, 175, ${pulse.toFixed(3)})`);
        g.addColorStop(0.32, `rgba(255, 28, 68, ${(0.92 * pulse).toFixed(3)})`);
        g.addColorStop(0.68, `rgba(130, 8, 38, ${(0.48 * pulse).toFixed(3)})`);
        g.addColorStop(1, "rgba(8, 2, 8, 0)");
        ectx.fillStyle = g;
        ectx.fillRect(0, 0, EW, EH);

        // Aggressive tilted razor predator katana slit + diamond solar eclipse corona!
        const tilt = ei === 0 ? 0.16 : -0.16;
        ectx.save();
        ectx.translate(cx, cy);
        ectx.rotate(tilt);
        ectx.shadowColor = "#ff2454";
        ectx.shadowBlur = 18;
        ectx.fillStyle = "#ff1848";
        ectx.beginPath();
        ectx.moveTo(-124, 0); ectx.quadraticCurveTo(0, -42 * pulse, 124, 0);
        ectx.quadraticCurveTo(0, 42 * pulse, -124, 0); ectx.fill();
        ectx.fillStyle = "#fff8dc";
        ectx.beginPath();
        ectx.moveTo(-104, 0); ectx.quadraticCurveTo(0, -16 * pulse, 104, 0);
        ectx.quadraticCurveTo(0, 16 * pulse, -104, 0); ectx.fill();
        // Pitch-black total eclipse pupil orb + fiery gold rim
        ectx.shadowBlur = 0;
        ectx.fillStyle = "#040106";
        ectx.beginPath(); ectx.ellipse(0, 0, 14, 28, 0, 0, TAU); ectx.fill();
        ectx.strokeStyle = "#ffe89a";
        ectx.lineWidth = 3;
        ectx.stroke();
        ectx.restore();

        drawRecessedCavity(sock, this.eyeTexCanvas, ["#720e28", "#b41e44"], "#22040e", "#640e24", 0.14);
      });
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // HUGE VOLUMETRIC OVER-RIM VFX: Wide crimson/gold/cyan anamorphic cinema flare + blazing katana slash + rising embers!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const [lx, ly] = quadCenter(baseSpec.L.outer);
      const [rx, ry] = quadCenter(baseSpec.R.outer);
      const sweep = (t / 2.0) % 1.0;
      const flA = 0.55 + 0.45 * Math.pow(Math.max(0, Math.sin(sweep * Math.PI)), 2);
      const ang = Math.atan2(ry - ly, rx - lx);
      const mx = (lx + rx) * 0.5, my = (ly + ry) * 0.5;
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(ang);
      const flareG = ctx.createLinearGradient(-290, 0, 290, 0);
      flareG.addColorStop(0, "rgba(255, 24, 68, 0)");
      flareG.addColorStop(0.24, `rgba(255, 34, 82, ${(0.68 * flA).toFixed(3)})`);
      flareG.addColorStop(0.5, `rgba(255, 246, 205, ${(0.96 * flA).toFixed(3)})`);
      flareG.addColorStop(0.76, `rgba(0, 240, 255, ${(0.58 * flA).toFixed(3)})`);
      flareG.addColorStop(1, "rgba(0, 240, 255, 0)");
      ctx.fillStyle = flareG;
      ctx.fillRect(-290, -5.0, 580, 10.0);
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.88 * flA).toFixed(3)})`;
      ctx.fillRect(-220, -1.6, 440, 3.2);
      ctx.restore();

      // Periodic blazing diagonal white-gold KATANA SLASH ARC across both eyes!
      const slashU = ((t / 2.0) + 0.35) % 1.0;
      if (slashU < 0.22) {
        const sp = Math.sin((slashU / 0.22) * Math.PI);
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(-0.32);
        ctx.strokeStyle = `rgba(255, 245, 200, ${(0.95 * sp).toFixed(3)})`;
        ctx.shadowColor = "#ff2458";
        ctx.shadowBlur = 18;
        ctx.lineWidth = 4.5 * sp;
        ctx.beginPath();
        ctx.moveTo(-180, 14);
        ctx.quadraticCurveTo(0, -28 * sp, 195, -10);
        ctx.stroke();
        ctx.restore();
      }
      // Rising fiery crimson-gold eclipse embers drifting off sockets!
      for (let k = 0; k < 8; k++) {
        const eu = ((t / 1.8) + k * 0.125) % 1.0;
        const ex = (k % 2 === 0 ? lx : rx) + Math.sin(k * 2.1 + eu * 4) * 32;
        const ey = (k % 2 === 0 ? ly : ry) + 6 - eu * 64;
        ctx.globalAlpha = Math.sin(eu * Math.PI) * 0.92;
        ctx.fillStyle = k % 2 === 0 ? "#ffe078" : "#ff3666";
        ctx.beginPath(); ctx.arc(ex, ey, 2.6, 0, TAU); ctx.fill();
      }
      ctx.restore();

    // ------------------------------------------------------------------
    // E07 [BASE_B]: VINTAGE TEKTRONIX OSCILLOSCOPE — Dual phosphor EKG + 3D Lissajous vortex + CRT glow!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_OSCILLOSCOPE") {
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        ectx.fillStyle = "#03160c";
        ectx.fillRect(0, 0, EW, EH);
        // Phosphor radial CRT glow
        const cg = ectx.createRadialGradient(EW * 0.55, EH * 0.5, 10, EW * 0.55, EH * 0.5, 132);
        cg.addColorStop(0, "rgba(42, 255, 148, 0.24)");
        cg.addColorStop(1, "rgba(2, 16, 10, 0)");
        ectx.fillStyle = cg;
        ectx.fillRect(0, 0, EW, EH);

        // Authentic illuminated Tektronix graticule + center tick marks
        ectx.strokeStyle = "rgba(52, 245, 142, 0.26)";
        ectx.lineWidth = 1.6;
        for (let gx = 0; gx <= EW; gx += 32) { ectx.beginPath(); ectx.moveTo(gx, 0); ectx.lineTo(gx, EH); ectx.stroke(); }
        for (let gy = 0; gy <= EH; gy += 32) { ectx.beginPath(); ectx.moveTo(0, gy); ectx.lineTo(EW, gy); ectx.stroke(); }

        ectx.save();
        ectx.shadowColor = "#38ff9c";
        ectx.shadowBlur = 18;
        if (ei === 0) {
          // Left eye: Razor radioactive-emerald EKG heartbeat monitor + amber harmonic ghost trace!
          ectx.strokeStyle = "rgba(255, 200, 65, 0.45)";
          ectx.lineWidth = 3;
          ectx.beginPath();
          for (let i = 0; i <= 48; i++) {
            const u = i / 48.0;
            const y = EH * 0.55 + Math.sin(u * TAU * 3 - ph * 2) * 34;
            if (i === 0) ectx.moveTo(u * EW, y); else ectx.lineTo(u * EW, y);
          }
          ectx.stroke();

          ectx.strokeStyle = "#38ff9c";
          ectx.lineWidth = 6;
          ectx.beginPath();
          for (let i = 0; i <= 54; i++) {
            const u = i / 54.0;
            const d = ((u - ((t / 2.0) % 1.0) + 1.0) % 1.0);
            const spike = Math.exp(-Math.pow((d - 0.5) / 0.042, 2)) * -102 + Math.exp(-Math.pow((d - 0.57) / 0.032, 2)) * 54;
            const y = EH * 0.56 + spike + Math.sin(u * TAU * 3 + ph * 2) * 8;
            if (i === 0) ectx.moveTo(u * EW, y); else ectx.lineTo(u * EW, y);
          }
          ectx.stroke();
          ectx.strokeStyle = "#f0fff8";
          ectx.lineWidth = 2.4;
          ectx.stroke();
        } else {
          // Right eye: Hypnotic 3D rotating phosphor Lissajous phase knot centered at (EW*0.56, EH*0.50)!
          ectx.strokeStyle = "#38ff9c";
          ectx.lineWidth = 5.5;
          ectx.beginPath();
          for (let i = 0; i <= 96; i++) {
            const u = (i / 96.0) * TAU;
            const lx = EW * 0.56 + Math.sin(u * 3 + ph * 2) * 88;
            const ly = EH * 0.50 + Math.sin(u * 2 + ph) * 82;
            if (i === 0) ectx.moveTo(lx, ly); else ectx.lineTo(lx, ly);
          }
          ectx.stroke();
          ectx.strokeStyle = "#ecfff6";
          ectx.lineWidth = 2.2;
          ectx.stroke();
        }
        ectx.restore();

        // Micro lab telemetry readout
        ectx.font = "900 18px Consolas, monospace";
        ectx.fillStyle = "rgba(180, 255, 215, 0.85)";
        ectx.fillText(ei === 0 ? "CH1 // 1111Hz" : "XY PHASE LOCK", 22, 26);

        drawRecessedCavity(sock, this.eyeTexCanvas, ["#0e5436", "#1e8c5c"], "#08281a", "#146844", 0.20);
      });
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // Subtle radioactive emerald phosphor spill around riveted bezels
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const [cx, cy] = quadCenter(sock.outer);
        const pulse = 0.7 + 0.3 * Math.sin(ph * 4 + ei);
        const g = ctx.createRadialGradient(cx, cy, 12, cx, cy, 74);
        g.addColorStop(0, `rgba(56, 255, 156, ${(0.24 * pulse).toFixed(3)})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, 74, 0, TAU); ctx.fill();
      });
      ctx.restore();

    // ------------------------------------------------------------------
    // E08 [BASE_B]: SACRED GEOMETRY KALEIDOSCOPE — Hypnotic stained-glass Metatron DMT prism portal!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_SACRED_KALEIDO") {
      const cols = ["#ff1e68", "#ffcf38", "#00eeff", "#a434ff", "#1dff9b", "#ff7420"];
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const dir = ei === 0 ? 1 : -1;
        const cx = EW * 0.56, cy = EH * 0.50;
        ectx.fillStyle = "#080414";
        ectx.fillRect(0, 0, EW, EH);

        // Radiating stained-glass prismatic rays behind mandala
        ectx.save();
        ectx.translate(cx, cy);
        for (let r = 0; r < 12; r++) {
          const a = (r / 12) * TAU + ph * 0.5 * dir;
          ectx.fillStyle = cols[(r + ei) % cols.length];
          ectx.globalAlpha = 0.24;
          ectx.beginPath();
          ectx.moveTo(0, 0);
          ectx.arc(0, 0, 150, a, a + TAU / 24);
          ectx.closePath(); ectx.fill();
        }
        ectx.globalAlpha = 1.0;

        // 3 counter-rotating jewelled stained-glass sacred geometry rings!
        for (let ring = 0; ring < 3; ring++) {
          const rot = ph * dir * (ring === 0 ? 1 : (ring === 1 ? -2 : 3));
          const nPet = ring === 0 ? 12 : 8;
          const rOut = ring === 0 ? 132 : (ring === 1 ? 82 : 44);
          const wPet = ring === 0 ? 28 : (ring === 1 ? 20 : 12);
          ectx.save();
          ectx.rotate(rot);
          for (let k = 0; k < nPet; k++) {
            const a = (k / nPet) * TAU;
            ectx.save();
            ectx.rotate(a);
            ectx.fillStyle = cols[(k + ring * 2 + ei) % cols.length];
            ectx.globalAlpha = ring === 0 ? 0.72 : 0.88;
            ectx.beginPath();
            ectx.moveTo(0, 0);
            ectx.lineTo(wPet, rOut * 0.55);
            ectx.lineTo(0, rOut);
            ectx.lineTo(-wPet, rOut * 0.55);
            ectx.closePath();
            ectx.fill();
            ectx.strokeStyle = "#fff0aa";
            ectx.lineWidth = ring === 2 ? 2.6 : 2.0;
            ectx.stroke();
            ectx.restore();
          }
          // Sacred geometry golden interlocking hexagram ring
          ectx.strokeStyle = "rgba(255, 232, 138, 0.88)";
          ectx.lineWidth = 2.4;
          ectx.beginPath(); ectx.arc(0, 0, rOut * 0.76, 0, TAU); ectx.stroke();
          ectx.restore();
        }
        // Blazing golden third-eye diamond core
        ectx.shadowColor = "#ffe066";
        ectx.shadowBlur = 18;
        ectx.fillStyle = "#ffffff";
        ectx.beginPath(); ectx.arc(0, 0, 16, 0, TAU); ectx.fill();
        ectx.restore();

        drawRecessedCavity(sock, this.eyeTexCanvas, ["#583816", "#885a22"], "#241608", "#6c4618", 0.16);
      });
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // VOLUMETRIC OVER-RIM VFX: Iridescent golden-prismatic aura shimmer around baroque frames!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      [baseSpec.L, baseSpec.R].forEach((sock, ei) => {
        const [cx, cy] = quadCenter(sock.outer);
        const p = 0.7 + 0.3 * Math.sin(ph * 3 + ei * 2);
        const g = ctx.createRadialGradient(cx, cy, 14, cx, cy, 82);
        g.addColorStop(0, `rgba(255, 224, 110, ${(0.32 * p).toFixed(3)})`);
        g.addColorStop(0.55, `rgba(180, 70, 255, ${(0.18 * p).toFixed(3)})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, 82, 0, TAU); ctx.fill();
      });
      ctx.restore();

    // ------------------------------------------------------------------
    // E09 [BASE_C]: VINTAGE 1953 3D FUD ANAGLYPH GLASSES — Translucent jewel cellophane + glowing spectral eyes + 3D projection!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_ANAGLYPH_GLASSES") {
      const lL = baseSpec.glassesLensL;
      const lR = baseSpec.glassesLensR;
      const u = (t / 2.0) % 1.0;

      // 1. Draw GENUINELY TRANSLUCENT jewel ruby-red & electric-cyan cinema cellophane lenses + glowing spectral anaglyph eyes behind them!
      [
        { q: lL, tint: "rgba(215, 16, 48, 0.72)", glow: "#ff2052", hi: "rgba(255, 140, 165, 0.42)", sweep: "rgba(255, 235, 240, 0.78)" },
        { q: lR, tint: "rgba(6, 172, 224, 0.72)", glow: "#00e8ff", hi: "rgba(130, 245, 255, 0.42)", sweep: "rgba(230, 255, 255, 0.80)" },
      ].forEach(({ q, tint, glow, hi, sweep }, idx) => {
        if (!q) return;
        const [lcx, lcy] = quadCenter(q);
        const wL = q[1][0] - q[0][0];
        const hL = q[3][1] - q[0][1];

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(q[0][0], q[0][1]);
        ctx.lineTo(q[1][0], q[1][1]);
        ctx.lineTo(q[2][0], q[2][1]);
        ctx.lineTo(q[3][0], q[3][1]);
        ctx.closePath();
        ctx.clip();

        // Rich multiply-tinted translucent acetate film (real head sculpture shows right through!)
        ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = tint;
        ctx.fillRect(q[0][0] - 12, q[0][1] - 12, wL + 28, hL + 28);

        // Luminous translucent cellophane sheen + cinema projector flicker
        ctx.globalCompositeOperation = "screen";
        const flick = 0.62 + 0.38 * Math.sin(ph * 4 + idx * 1.9);
        ctx.fillStyle = hi;
        ctx.globalAlpha = flick;
        ctx.fillRect(q[0][0] - 12, q[0][1] - 12, wL + 28, hL + 28);

        // Glowing mysterious spectral anaglyph eye pupils staring right through the 3D glasses!
        const glanceX = Math.sin(ph + 0.3) * 7;
        const glanceY = Math.cos(ph * 2) * 3;
        ctx.globalAlpha = 0.92;
        const eg = ctx.createRadialGradient(lcx + glanceX, lcy + glanceY, 3, lcx + glanceX, lcy + glanceY, wL * 0.34);
        eg.addColorStop(0, "#ffffff");
        eg.addColorStop(0.35, glow);
        eg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = eg;
        ctx.beginPath(); ctx.arc(lcx + glanceX, lcy + glanceY, wL * 0.34, 0, TAU); ctx.fill();

        // Crisp double diagonal glossy cinema cellophane specular sweep!
        ctx.globalAlpha = 1.0;
        const gx = q[0][0] - wL * 0.6 + ((u + idx * 0.14) % 1.0) * (wL * 2.4);
        ctx.fillStyle = sweep;
        ctx.beginPath();
        ctx.moveTo(gx, q[0][1] - 10); ctx.lineTo(gx + 18, q[0][1] - 10);
        ctx.lineTo(gx - 14, q[3][1] + 10); ctx.lineTo(gx - 32, q[3][1] + 10);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.34)";
        ctx.beginPath();
        ctx.moveTo(gx + 26, q[0][1] - 10); ctx.lineTo(gx + 34, q[0][1] - 10);
        ctx.lineTo(gx + 2, q[3][1] + 10); ctx.lineTo(gx - 6, q[3][1] + 10);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      });

      // 2. Composite crisp 24-deg extruded cardboard frame + left-wall temple arm OVER lenses!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // 3. HUGE VOLUMETRIC OVER-RIM VFX: Stereoscopic Red/Cyan 3D projector beam glow & floating holographic anaglyph sparkles!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      [
        { q: lL, col: "rgba(255, 24, 68, 0.34)", spk: "#ff4477" },
        { q: lR, col: "rgba(0, 232, 255, 0.34)", spk: "#44f4ff" },
      ].forEach(({ q, col, spk }, idx) => {
        if (!q) return;
        const [lcx, lcy] = quadCenter(q);
        const pulse = 0.72 + 0.28 * Math.sin(ph * 3 + idx * Math.PI);
        const g = ctx.createRadialGradient(lcx, lcy, 10, lcx, lcy, 74);
        g.addColorStop(0, col);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = pulse;
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(lcx, lcy, 74, 0, TAU); ctx.fill();
        // Crisp 4-point cinema lens glint star on upper-left lens corner
        const gx = lcx - 12 + Math.sin(ph * 2 + idx) * 8;
        const gy = lcy - 10;
        ctx.globalAlpha = 0.75 * pulse;
        ctx.strokeStyle = spk;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(gx - 14, gy); ctx.lineTo(gx + 14, gy);
        ctx.moveTo(gx, gy - 14); ctx.lineTo(gx, gy + 14);
        ctx.stroke();
      });
      ctx.restore();

    // ------------------------------------------------------------------
    // E10 [BASE_C]: SWISS CHRONOGRAPH SHUTTERS — Extruded 3D brass Leica pods + tourbillon optics + flash burst!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_SWISS_SHUTTER") {
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      // Mechanical aperture snap cycle (wide open -> snappy shutter click + bright Leica flash -> open!)
      const su = (t / 2.0) % 1.0;
      const snap = (su > 0.72 && su < 0.88) ? Math.sin(((su - 0.72) / 0.16) * Math.PI) : 0.0;
      const flashBurst = (su > 0.82 && su < 0.96) ? Math.sin(((su - 0.82) / 0.14) * Math.PI) : 0.0;
      const openR = 76 * (1.0 - snap * 0.78);

      [baseSpec.L, baseSpec.R].forEach((pod, ei) => {
        ectx.fillStyle = "#060910";
        ectx.fillRect(0, 0, EW, EH);

        // Multi-coated sapphire & golden Leica telephoto optic behind shutter blades
        const og = ectx.createRadialGradient(EW * 0.40, EH * 0.38, 6, EW * 0.5, EH * 0.5, 98);
        og.addColorStop(0, "#ffffff");
        og.addColorStop(0.22, "#ffe28a");
        og.addColorStop(0.52, "#0e88a8");
        og.addColorStop(0.80, "#182442");
        og.addColorStop(1, "#04060c");
        ectx.fillStyle = og;
        ectx.beginPath(); ectx.arc(EW * 0.5, EH * 0.5, 102, 0, TAU); ectx.fill();

        // Spinning exposed Swiss gold tourbillon gear ring inside optic!
        ectx.save();
        ectx.translate(EW * 0.5, EH * 0.5);
        ectx.rotate(ph * (ei === 0 ? 1.5 : -1.5));
        ectx.strokeStyle = "rgba(255, 214, 112, 0.78)";
        ectx.lineWidth = 4;
        ectx.setLineDash([8, 6]);
        ectx.beginPath(); ectx.arc(0, 0, 52, 0, TAU); ectx.stroke();
        ectx.setLineDash([]);
        // Laser targeting crosshairs
        ectx.strokeStyle = "rgba(255, 42, 78, 0.85)";
        ectx.lineWidth = 2.5;
        ectx.beginPath();
        ectx.moveTo(-42, 0); ectx.lineTo(-16, 0); ectx.moveTo(16, 0); ectx.lineTo(42, 0);
        ectx.moveTo(0, -42); ectx.lineTo(0, -16); ectx.moveTo(0, 16); ectx.lineTo(0, 42);
        ectx.stroke();
        ectx.restore();

        // Glowing crimson ruby rangefinder laser pinpoint
        const lp = 0.70 + 0.30 * Math.sin(ph * 4 + ei);
        ectx.fillStyle = `rgba(255, 28, 68, ${lp.toFixed(3)})`;
        ectx.shadowColor = "#ff2050";
        ectx.shadowBlur = 14;
        ectx.beginPath(); ectx.arc(EW * 0.5, EH * 0.5, 14, 0, TAU); ectx.fill();
        ectx.shadowBlur = 0;
        ectx.fillStyle = "#ffffff";
        ectx.beginPath(); ectx.arc(EW * 0.5 - 3, EH * 0.5 - 3, 5, 0, TAU); ectx.fill();

        // 8 overlapping gunmetal/brass shutter iris blades snapping smoothly around openR!
        ectx.save();
        ectx.translate(EW * 0.5, EH * 0.5);
        const nB = 8;
        const rotOff = ph * 0.25 + snap * 0.52;
        for (let b = 0; b < nB; b++) {
          const a = (b / nB) * TAU + rotOff;
          ectx.save();
          ectx.rotate(a);
          ectx.fillStyle = b % 2 === 0 ? "#242832" : "#323846";
          ectx.strokeStyle = "#e2b85e";
          ectx.lineWidth = 2.4;
          ectx.beginPath();
          ectx.moveTo(openR, -12);
          ectx.lineTo(140, -78);
          ectx.lineTo(140, 92);
          ectx.lineTo(openR * 0.72, 62);
          ectx.closePath();
          ectx.fill();
          ectx.stroke();
          ectx.restore();
        }
        ectx.strokeStyle = "#f2cc74";
        ectx.lineWidth = 5.5;
        ectx.beginPath(); ectx.arc(0, 0, 114, 0, TAU); ectx.stroke();
        ectx.restore();

        const lq = pod.lens;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(lq[0][0], lq[0][1]); ctx.lineTo(lq[1][0], lq[1][1]);
        ctx.lineTo(lq[2][0], lq[2][1]); ctx.lineTo(lq[3][0], lq[3][1]);
        ctx.closePath();
        ctx.clip();
        this.drawImageProjectiveQuad(ctx, this.eyeTexCanvas, lq, 6);
        ctx.restore();

        // HUGE OVER-RIM VFX: Crimson Leica rangefinder glint + blazing white-gold shutter camera flash burst!
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const [cx, cy] = quadCenter(lq);
        const rg = ctx.createRadialGradient(cx, cy, 2, cx, cy, 48 + flashBurst * 65);
        rg.addColorStop(0, `rgba(255, 250, 225, ${(0.35 + flashBurst * 0.65).toFixed(3)})`);
        rg.addColorStop(0.35, `rgba(255, 42, 82, ${(0.28 + flashBurst * 0.35).toFixed(3)})`);
        rg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(cx, cy, 48 + flashBurst * 65, 0, TAU); ctx.fill();
        if (flashBurst > 0.08) {
          ctx.strokeStyle = `rgba(255, 252, 230, ${(0.9 * flashBurst).toFixed(3)})`;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(cx - 58 * flashBurst, cy); ctx.lineTo(cx + 58 * flashBurst, cy);
          ctx.moveTo(cx, cy - 42 * flashBurst); ctx.lineTo(cx, cy + 42 * flashBurst);
          ctx.stroke();
        }
        ctx.restore();
      });

    // ------------------------------------------------------------------
    // E11 [BASE_D]: WALL ST. LIQUIDATION TICKER VISOR — Panoramic 3D crypto newsroom LED scroll + volumetric spill!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_TICKER_VISOR") {
      const vctx = this.visorTexCtx;
      const VW = this.visorTexCanvas.width;
      const VH = this.visorTexCanvas.height;
      const isAlert = ((t / 4.0) % 1.0) > 0.74;

      vctx.fillStyle = isAlert ? "#22040a" : "#040c14";
      vctx.fillRect(0, 0, VW, VH);

      // Crisp LED dot matrix texture
      vctx.fillStyle = isAlert ? "rgba(255, 36, 72, 0.16)" : "rgba(0, 240, 255, 0.12)";
      for (let y = 6; y < VH; y += 8) {
        for (let x = 6; x < VW; x += 8) vctx.fillRect(x, y, 4, 4);
      }

      // Top status bar
      vctx.fillStyle = isAlert ? "rgba(255, 32, 68, 0.42)" : "rgba(0, 240, 255, 0.25)";
      vctx.fillRect(0, 0, VW, 32);
      vctx.font = "900 19px Consolas, monospace";
      vctx.fillStyle = isAlert ? "#ff688a" : "#40f8ff";
      vctx.fillText(isAlert ? "⚠ MARGIN CALL // LIQUIDATION CASCADE" : "LIVE ORDERBOOK // SURREAL FUDS 1,111", 16, 22);

      // High-speed scrolling Wall St. crypto panic LED ticker!
      vctx.save();
      vctx.font = "900 56px Consolas, monospace";
      const msg = "BTC -14.2% ▼   REKT $420M   FUD // 1111   FLOOR IS ART   BUY THE DIP ▲   ";
      const tw = vctx.measureText(msg).width;
      const sx = -(((t / 4.0) % 1.0) * tw);
      vctx.shadowColor = isAlert ? "#ff2454" : "#ccff00";
      vctx.shadowBlur = 18;
      vctx.fillStyle = isAlert ? "#ff3864" : "#d8ff22";
      vctx.fillText(msg + msg, sx, 110);
      vctx.restore();

      // Bottom audio-meter / orderbook depth bar strip
      for (let k = 0; k < 28; k++) {
        const bw = (VW - 20) / 28;
        const bh = 8 + 20 * (0.5 + 0.5 * Math.sin(t * 9 + k * 0.6));
        vctx.fillStyle = k % 3 === 0 ? "#ff2a62" : "#00f2ff";
        vctx.fillRect(10 + k * bw, VH - 6 - bh, bw - 4, bh);
      }

      // Animated sweeping visor glass specular glare
      const gX = ((t / 2.5) % 1.0) * (VW + 180) - 90;
      const gg = vctx.createLinearGradient(gX - 40, 0, gX + 40, VH);
      gg.addColorStop(0, "rgba(255,255,255,0)");
      gg.addColorStop(0.5, "rgba(255,255,255,0.22)");
      gg.addColorStop(1, "rgba(255,255,255,0)");
      vctx.fillStyle = gg;
      vctx.beginPath();
      vctx.moveTo(gX, 0); vctx.lineTo(gX + 54, 0);
      vctx.lineTo(gX + 10, VH); vctx.lineTo(gX - 44, VH);
      vctx.closePath(); vctx.fill();

      const wallR = isAlert ? ["#6c1024", "#aa1a3c"] : ["#0f425a", "#1c6c90"];
      drawRecessedCavity(baseSpec.visor, this.visorTexCanvas, wallR, "#081420", wallR[0], 0.16, 8);
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // VOLUMETRIC OVER-RIM VFX: Neon lime / crimson alert LED glow spilling onto brow & cheeks!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const [vcx, vcy] = quadCenter(baseSpec.visor.outer);
      const bp = 0.72 + 0.28 * Math.sin(ph * 4);
      const vg = ctx.createRadialGradient(vcx, vcy, 20, vcx, vcy, 170);
      vg.addColorStop(0, isAlert ? `rgba(255, 36, 82, ${(0.34 * bp).toFixed(3)})` : `rgba(204, 255, 0, ${(0.24 * bp).toFixed(3)})`);
      vg.addColorStop(0.55, isAlert ? `rgba(255, 20, 60, ${(0.14 * bp).toFixed(3)})` : `rgba(0, 235, 255, ${(0.16 * bp).toFixed(3)})`);
      vg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = vg;
      ctx.beginPath(); ctx.ellipse(vcx, vcy, 180, 74, 0.04, 0, TAU); ctx.fill();
      ctx.restore();

    // ------------------------------------------------------------------
    // E12 [BASE_D]: CYBER-DADA PLASMA STORM VISOR — Apocalyptic Tesla plasma + external crackling electric arcs!
    // ------------------------------------------------------------------
    } else if (anim === "EYE3D_PLASMA_VISOR") {
      const vctx = this.visorTexCtx;
      const VW = this.visorTexCanvas.width;
      const VH = this.visorTexCanvas.height;
      const tick = Math.floor(t * 20.0);

      vctx.fillStyle = "#050212";
      vctx.fillRect(0, 0, VW, VH);

      // Swirling cosmic ultraviolet-magenta plasma nebula clouds inside panoramic bay
      for (let c = 0; c < 3; c++) {
        const nx = VW * (0.25 + c * 0.25) + Math.sin(ph * 2 + c * 2.1) * 48;
        const ny = VH * 0.5 + Math.cos(ph * 2 - c * 1.7) * 24;
        const ng = vctx.createRadialGradient(nx, ny, 8, nx, ny, 128);
        ng.addColorStop(0, c === 1 ? "rgba(255, 42, 210, 0.45)" : "rgba(0, 240, 255, 0.40)");
        ng.addColorStop(1, "rgba(5, 2, 18, 0)");
        vctx.fillStyle = ng;
        vctx.fillRect(0, 0, VW, VH);
      }

      // Twin glaring supercharged plasma eye cores inside panoramic visor
      const orbs = [[VW * 0.28, VH * 0.50], [VW * 0.76, VH * 0.50]];
      orbs.forEach(([ox, oy], oi) => {
        const p = 0.80 + 0.20 * Math.sin(ph * 4 + oi * 1.4);
        const og = vctx.createRadialGradient(ox, oy, 8, ox, oy, 98);
        og.addColorStop(0, "#ffffff");
        og.addColorStop(0.26, `rgba(120, 252, 255, ${p.toFixed(3)})`);
        og.addColorStop(0.58, `rgba(195, 48, 255, ${(0.72 * p).toFixed(3)})`);
        og.addColorStop(1, "rgba(6, 4, 18, 0)");
        vctx.fillStyle = og;
        vctx.beginPath(); vctx.arc(ox, oy, 98, 0, TAU); vctx.fill();
      });

      // 6 violent jagged branching Tesla lightning arcs ripping across the visor!
      const drawArc = (targetCtx, x0, y0, x1, y1, seed, colOut, wOut, amp = 26, steps = 11) => {
        const pts = [];
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const jit = (s === 0 || s === steps) ? 0
            : (Math.sin(tick * 4.1 + s * 4.7 + seed) * amp + Math.cos(tick * 2.9 - s * 5.3 + seed) * (amp * 0.55));
          pts.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + jit]);
        }
        targetCtx.save();
        targetCtx.shadowColor = colOut;
        targetCtx.shadowBlur = 16;
        targetCtx.strokeStyle = colOut;
        targetCtx.lineWidth = wOut;
        targetCtx.lineJoin = "round";
        targetCtx.beginPath();
        pts.forEach(([x, y], idx) => (idx === 0 ? targetCtx.moveTo(x, y) : targetCtx.lineTo(x, y)));
        targetCtx.stroke();
        targetCtx.strokeStyle = "#ffffff";
        targetCtx.lineWidth = Math.max(1.4, wOut * 0.36);
        targetCtx.stroke();
        targetCtx.restore();
      };
      drawArc(vctx, orbs[0][0], orbs[0][1], orbs[1][0], orbs[1][1], 1.1, "#00f4ff", 7.2, 28);
      drawArc(vctx, orbs[0][0], orbs[0][1], orbs[1][0], orbs[1][1], 4.7, "#dd38ff", 5.2, 32);
      drawArc(vctx, orbs[0][0], orbs[0][1], orbs[1][0], orbs[1][1], 9.3, "#ff34b8", 3.6, 36);
      drawArc(vctx, 0, VH * 0.44, orbs[0][0], orbs[0][1], 8.2, "#00f4ff", 4.6, 22);
      drawArc(vctx, orbs[1][0], orbs[1][1], VW, VH * 0.56, 11.4, "#ff38c8", 4.6, 22);

      drawRecessedCavity(baseSpec.visor, this.visorTexCanvas, ["#461888", "#742cc8"], "#180a36", "#381674", 0.18, 8);
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);

      // HUGE VOLUMETRIC OVER-RIM VFX: Plasma neon aura + LIVE CRACKLING ELECTRIC SPARKS JUMPING OUTSIDE THE VISOR BEZEL!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const vo = baseSpec.visor.outer;
      const [vcx, vcy] = quadCenter(vo);
      const bp = 0.72 + 0.28 * Math.sin(ph * 6);
      const bg = ctx.createRadialGradient(vcx, vcy, 24, vcx, vcy, 195);
      bg.addColorStop(0, `rgba(120, 248, 255, ${(0.34 * bp).toFixed(3)})`);
      bg.addColorStop(0.48, `rgba(195, 48, 255, ${(0.24 * bp).toFixed(3)})`);
      bg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.ellipse(vcx, vcy, 200, 88, 0.04, 0, TAU); ctx.fill();

      // External crackling electric arcs jumping across the outer armored rim!
      drawArc(ctx, vo[0][0] + 22, vo[0][1] - 4, vo[1][0] - 28, vo[1][1] - 6, 15.2, "#00f4ff", 3.2, 12, 8);
      drawArc(ctx, vo[3][0] + 45, vo[3][1] + 5, vo[2][0] - 45, vo[2][1] + 4, 21.7, "#e044ff", 2.8, 10, 8);
      ctx.restore();
    }
  }

  /**
   * Draw Series 1 Non-Pixel Surreal Mixed-Media Motion Eyes (E25–E32, anim = MM_*)
   * Ultra-tactile macro photography cutouts + bespoke 60fps physical animations (camera shutters,
   * rattling googly physics, 12fps Dada collage, liquid mercury wobble, baroque pearl tears, Nixie tubes!).
   */
  drawMixedMediaEyeLayer(ctx, eyeImg, eyeMeta, tSec, speed, active, eyeMmImgs = null) {
    const S = this.size;
    const anim = eyeMeta.anim || "";
    const mm = eyeMeta.mm || {};
    const cL = mm.cL || [504, 347, 26];
    const cR = mm.cR || [643, 349, 24];
    const boxL = mm.boxL || [460, 307, 88, 80];
    const boxR = mm.boxR || [602, 310, 82, 78];
    const imgL = eyeMmImgs && eyeMmImgs.L;
    const imgR = eyeMmImgs && eyeMmImgs.R;
    const t = active ? tSec * speed : 0.35;
    const TAU = Math.PI * 2;

    const smoothBlink = (period = 4.0, off = 0.25) => {
      if (!active) return 1.0;
      const u = ((t + off) % period) / period;
      if (u > 0.91 && u < 0.985) {
        const b = Math.sin(((u - 0.91) / 0.075) * Math.PI);
        return Math.max(0.08, 1.0 - b * 0.92);
      }
      return 1.0;
    };

    const drawPart = (img, box, cx, cy, dx = 0, dy = 0, sx = 1, sy = 1, rot = 0) => {
      if (!img) return;
      ctx.save();
      ctx.translate(cx + dx, cy + dy);
      if (rot) ctx.rotate(rot);
      if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
      ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
      ctx.shadowBlur = 7;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 4;
      ctx.drawImage(img, box[0] - cx, box[1] - cy, box[2], box[3]);
      ctx.restore();
    };

    if (anim === "MM_MAGRITTE_GLANCE") {
      // E25: Hand-torn Magritte cloud-sky eyes with graceful natural blink + subtle surreal cloud shimmer!
      const sy = smoothBlink(4.0, 0.3);
      const breath = Math.sin((t / 4.0) * TAU) * 1.2;
      if (imgL && imgR) {
        drawPart(imgL, boxL, cL[0], cL[1], 0, breath, 1.0, sy, Math.sin((t / 4.0) * TAU) * 0.015);
        drawPart(imgR, boxR, cR[0], cR[1], 0, breath, 1.0, sy, -Math.sin((t / 4.0) * TAU) * 0.015);
      } else if (eyeImg) {
        ctx.drawImage(eyeImg, 0, 0, S, S);
      }
      if (sy > 0.45) {
        // Subtle live glancing wet corneal catchlight across both sky irises!
        const gx = Math.sin((t / 2.0) * TAU) * 3.8;
        const gy = Math.cos((t / 4.0) * TAU) * 1.6;
        ctx.save();
        for (const [cx, cy, r] of [cL, cR]) {
          ctx.fillStyle = "rgba(255, 255, 255, 0.90)";
          ctx.beginPath();
          ctx.arc(cx - r * 0.22 + gx, cy - r * 0.22 + gy + breath, 2.8, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }

    } else if (anim === "MM_GLASS_EYE") {
      // E26: Victorian taxidermy blown-glass eyeballs — fixed antique brass bezel + subtle eerie darting pupil & curved dome glint!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const glanceX = Math.sin((t / 2.0) * TAU) * 4.2 + Math.sin((t / 4.0) * TAU * 3.0) * 1.5;
      const glanceY = Math.cos((t / 4.0) * TAU) * 2.2;
      for (const [cx, cy, r] of [cL, cR]) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.05, 0, TAU);
        ctx.clip();
        // Subtle shifting obsidian pupil & amber-gold iris ring glint
        const px = cx + glanceX, py = cy + glanceY;
        const iGrad = ctx.createRadialGradient(px, py, r * 0.22, px, py, r * 0.65);
        iGrad.addColorStop(0, "rgba(6, 4, 2, 0.92)");
        iGrad.addColorStop(0.45, "rgba(185, 108, 12, 0.32)");
        iGrad.addColorStop(0.75, "rgba(255, 195, 65, 0.14)");
        iGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = iGrad;
        ctx.beginPath(); ctx.arc(px, py, r * 0.65, 0, TAU); ctx.fill();
        ctx.fillStyle = "rgba(6, 5, 4, 0.94)";
        ctx.beginPath(); ctx.arc(px, py, r * 0.28, 0, TAU); ctx.fill();
        // Curved blown-glass dome reflection sweeping slightly opposite to glance
        ctx.fillStyle = "rgba(255, 252, 240, 0.58)";
        ctx.beginPath();
        ctx.ellipse(cx - r * 0.34 - glanceX * 0.2, cy - r * 0.36, r * 0.26, r * 0.14, -0.55, 0, TAU);
        ctx.fill();
        ctx.restore();
      }

    } else if (anim === "MM_CAMERA_IRIS") {
      // E27: Precision Leica brass camera shutters — REAL 8-blade metallic mechanical iris stopping down & snapping open!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      // Mechanical aperture cycle: wide open -> smooth stop-down -> brief hold -> crisp snap open (2.0s seamless loop!)
      const u = (t / 2.0) % 1.0;
      let closeAmt = 0.0;
      if (u < 0.22) closeAmt = (u / 0.22) * 0.72;
      else if (u < 0.42) closeAmt = 0.72;
      else if (u < 0.56) closeAmt = (1.0 - (u - 0.42) / 0.14) * 0.72;
      else closeAmt = 0.08 + 0.06 * Math.sin(u * TAU);

      for (const [cx, cy, r] of [cL, cR]) {
        const rad = r * 1.06;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, TAU);
        ctx.clip();

        // Deep optical interior backing
        ctx.fillStyle = "#06080b";
        ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);

        // 8 interlocking curved gunmetal-brass shutter blades!
        const nBlades = 8;
        const holeR = rad * Math.max(0.16, 0.88 - closeAmt * 0.88);
        const rotOff = closeAmt * 0.65;
        for (let i = 0; i < nBlades; i++) {
          const a = rotOff + (i / nBlades) * TAU;
          const aNext = a + (TAU / nBlades) * 1.45;
          const bx0 = cx + Math.cos(a) * holeR;
          const by0 = cy + Math.sin(a) * holeR;
          const bx1 = cx + Math.cos(a + 0.55) * (rad * 1.45);
          const by1 = cy + Math.sin(a + 0.55) * (rad * 1.45);
          const bx2 = cx + Math.cos(aNext + 0.45) * (rad * 1.45);
          const by2 = cy + Math.sin(aNext + 0.45) * (rad * 1.45);

          const bGrad = ctx.createLinearGradient(bx0, by0, bx1, by1);
          bGrad.addColorStop(0, i % 2 === 0 ? "#4a4f58" : "#3a3f48");
          bGrad.addColorStop(0.5, "#252930");
          bGrad.addColorStop(1, "#14161b");
          ctx.fillStyle = bGrad;
          ctx.strokeStyle = "rgba(218, 185, 118, 0.42)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(bx0, by0);
          ctx.lineTo(bx1, by1);
          ctx.lineTo(bx2, by2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        // Subtle multi-coated emerald & magenta Leica optical glass reflection ON TOP of blades!
        const lGrad = ctx.createRadialGradient(cx - rad * 0.35, cy - rad * 0.35, 2, cx, cy, rad);
        lGrad.addColorStop(0, "rgba(180, 255, 230, 0.30)");
        lGrad.addColorStop(0.45, "rgba(175, 85, 235, 0.14)");
        lGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = lGrad;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, TAU); ctx.fill();
        ctx.restore();
      }

    } else if (anim === "MM_GOOGLY_PHYSICS") {
      // E28: Oversized Dada craft googly eyes — real playful rattling matte-black plastic pupils inside clear domed blisters!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const specs = [
        { c: cL, ph: 0.0, dir: 1 },
        { c: cR, ph: 1.35, dir: -1 },
      ];
      for (const sp of specs) {
        const [cx, cy, r] = sp.c;
        const pRad = r * 0.46;
        const maxOrbit = r * 0.44;
        // Playful loose rattling physics harmonics (exact 2.0s / 4.0s seamless loop!)
        const ang = sp.dir * Math.sin((t / 2.0) * TAU + sp.ph) * 1.15 + Math.cos((t / 1.0) * TAU + sp.ph) * 0.32;
        const hop = Math.abs(Math.sin((t / 2.0) * TAU + sp.ph * 0.7));
        const px = cx + Math.sin(ang) * maxOrbit * (0.65 + 0.35 * hop);
        const py = cy + Math.cos(ang) * maxOrbit * 0.62 - hop * (r * 0.34) + r * 0.12;

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.96, 0, TAU);
        ctx.clip();

        // Subtle inner drop shadow cast by loose plastic pupil onto white paper backing
        ctx.fillStyle = "rgba(20, 24, 34, 0.22)";
        ctx.beginPath(); ctx.arc(px + 2.2, py + 3.0, pRad, 0, TAU); ctx.fill();

        // Tactile matte-black injection-molded craft plastic pupil disc
        const pGrad = ctx.createRadialGradient(px - pRad * 0.3, py - pRad * 0.3, 1, px, py, pRad);
        pGrad.addColorStop(0, "#2f333d");
        pGrad.addColorStop(0.55, "#111318");
        pGrad.addColorStop(1, "#07080a");
        ctx.fillStyle = pGrad;
        ctx.beginPath(); ctx.arc(px, py, pRad, 0, TAU); ctx.fill();

        // Crisp curved clear-acrylic blister highlight drawn ON TOP of rattling pupil!
        ctx.fillStyle = "rgba(255, 255, 255, 0.62)";
        ctx.beginPath();
        ctx.ellipse(cx - r * 0.34, cy - r * 0.36, r * 0.34, r * 0.16, -0.68, 0, TAU);
        ctx.fill();
        ctx.restore();
      }

    } else if (anim === "MM_DADA_COLLAGE") {
      // E29: Punk Dada mismatched magazine cutouts — 12fps Terry Gilliam stop-motion paper jitter + playful alternating wink!
      const t12 = Math.floor(t * 12.0) / 12.0;
      const u = (t12 / 4.0) % 1.0;
      const jxL = Math.round(Math.sin(t12 * 19.0) * 1.8);
      const jyL = Math.round(Math.cos(t12 * 15.0) * 1.4);
      const rotL = Math.sin(t12 * 9.0) * 0.045;
      const jxR = Math.round(Math.cos(t12 * 17.0) * 1.6);
      const jyR = Math.round(Math.sin(t12 * 13.0) * 1.5);
      const rotR = Math.cos(t12 * 8.0) * 0.042;
      // Alternating cheeky paper-fold wink on Left (u=0.45..0.52), then both blink (u=0.90..0.96)!
      const syL = ((u > 0.45 && u < 0.52) || (u > 0.90 && u < 0.96)) ? 0.14 : 1.0;
      const syR = (u > 0.90 && u < 0.96) ? 0.14 : 1.0;
      if (imgL && imgR) {
        drawPart(imgL, boxL, cL[0], cL[1], jxL, jyL, 1.0, syL, rotL);
        drawPart(imgR, boxR, cR[0], cR[1], jxR, jyR, 1.0, syR, rotR);
      } else if (eyeImg) {
        ctx.drawImage(eyeImg, 0, 0, S, S);
      }

    } else if (anim === "MM_MERCURY_ORBS") {
      // E30: Liquid mercury chrome orbs — zero-G volume-preserving fluid wobble + orbiting chrome micro-droplets!
      const ph = (t / 2.0) * TAU;
      const wL = Math.sin(ph) * 0.068;
      const wR = Math.sin(ph + 1.1) * 0.068;
      if (imgL && imgR) {
        drawPart(imgL, boxL, cL[0], cL[1], 0, Math.cos(ph) * 2.0, 1.0 + wL, 1.0 - wL, Math.sin(ph * 0.5) * 0.04);
        drawPart(imgR, boxR, cR[0], cR[1], 0, Math.cos(ph + 1.1) * 2.0, 1.0 + wR, 1.0 - wR, -Math.sin(ph * 0.5) * 0.04);
      } else if (eyeImg) {
        ctx.drawImage(eyeImg, 0, 0, S, S);
      }
      // Orbiting chrome micro-droplets & travelling mirror sheen!
      ctx.save();
      [cL, cR].forEach(([cx, cy, r], idx) => {
        for (let k = 0; k < 2; k++) {
          const oa = ((t / 4.0) * TAU * (idx === 0 ? 1 : -1)) + k * Math.PI + idx * 0.8;
          const ox = cx + Math.cos(oa) * (r * 1.62);
          const oy = cy + Math.sin(oa) * (r * 1.28);
          const mr = k === 0 ? 4.2 : 2.6;
          const g = ctx.createRadialGradient(ox - mr * 0.35, oy - mr * 0.35, 0.5, ox, oy, mr);
          g.addColorStop(0, "#ffffff");
          g.addColorStop(0.5, "#aeb6c4");
          g.addColorStop(1, "#181d26");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(ox, oy, mr, 0, TAU); ctx.fill();
        }
      });
      ctx.restore();

    } else if (anim === "MM_PEARL_TEARS") {
      // E31: Baroque 24k gold filigree & seed-pearl eyes — graceful solemn blink + streaming 3D iridescent pearlescent crystal teardrops!
      const sy = smoothBlink(4.0, 0.45);
      if (imgL && imgR) {
        drawPart(imgL, boxL, cL[0], cL[1], 0, 0, 1.0, sy, 0);
        drawPart(imgR, boxR, cR[0], cR[1], 0, 0, 1.0, sy, 0);
      } else if (eyeImg) {
        ctx.drawImage(eyeImg, 0, 0, S, S);
      }
      // 3 glistening 3D baroque pearlescent crystal teardrops per eye streaming gracefully down the cube cheeks!
      ctx.save();
      [cL, cR].forEach(([cx, cy, r], ei) => {
        for (let k = 0; k < 3; k++) {
          const du = ((t / 2.0) + k / 3.0 + ei * 0.18) % 1.0;
          const tx = cx + (ei === 0 ? -4 : 4) + Math.sin(du * TAU + k * 1.4) * 3.0;
          const ty = cy + r * 0.95 + du * 138.0;
          const tr = (5.2 + (k % 2) * 2.2) * (0.82 + 0.25 * Math.sin(du * Math.PI));
          const alpha = (du < 0.14 ? du / 0.14 : (du > 0.82 ? (1.0 - du) / 0.18 : 1.0)) * 0.94;
          ctx.save();
          ctx.globalAlpha = Math.max(0, alpha);
          // Soft shadow on head beneath liquid crystal drop
          ctx.fillStyle = "rgba(12, 16, 28, 0.35)";
          ctx.beginPath();
          ctx.ellipse(tx + 1.5, ty + 2.5, tr * 0.95, tr * 1.35, 0, 0, TAU);
          ctx.fill();
          // Luminous pearlescent opal-crystal teardrop gradient
          const tg = ctx.createRadialGradient(tx - tr * 0.3, ty - tr * 0.2, 1, tx, ty + tr * 0.1, tr * 1.4);
          tg.addColorStop(0, "#ffffff");
          tg.addColorStop(0.35, "#e6f4ff");
          tg.addColorStop(0.7, "#b6d8f2");
          tg.addColorStop(1, "rgba(255, 224, 170, 0.85)");
          ctx.fillStyle = tg;
          ctx.strokeStyle = "rgba(255, 248, 228, 0.85)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(tx, ty - tr * 1.65);
          ctx.bezierCurveTo(tx + tr * 1.05, ty - tr * 0.1, tx + tr * 0.98, ty + tr, tx, ty + tr);
          ctx.bezierCurveTo(tx - tr * 0.98, ty + tr, tx - tr * 1.05, ty - tr * 0.1, tx, ty - tr * 1.65);
          ctx.fill();
          ctx.stroke();
          // Razor-sharp white specular glint
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(tx - tr * 0.28, ty + tr * 0.15, tr * 0.26, 0, TAU); ctx.fill();
          ctx.restore();
        }
      });
      ctx.restore();

    } else if (anim === "MM_NIXIE_TUBES") {
      // E32: Vintage Soviet blown-glass Nixie tube eyes — cycling incandescent neon-orange wire digits & symbols!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const pairs = [["1", "1"], ["F", "U"], ["D", "$"], ["8", "8"], ["0", "1"], ["$", "$"], ["1", "1"], ["∞", "∞"]];
      const idx = Math.floor(((t / 4.0) % 1.0) * pairs.length) % pairs.length;
      const chars = pairs[idx];
      const hum = 0.88 + 0.12 * Math.sin(t * 36.0) * Math.cos(t * 21.0);

      [cL, cR].forEach(([cx, cy, r], ei) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.05, 0, TAU);
        ctx.clip();

        // Warm orange neon-gas interior plasma glow!
        const nGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, r * 1.08);
        nGrad.addColorStop(0, `rgba(255, 118, 18, ${(0.58 * hum).toFixed(3)})`);
        nGrad.addColorStop(0.65, `rgba(235, 65, 8, ${(0.28 * hum).toFixed(3)})`);
        nGrad.addColorStop(1, "rgba(180, 35, 0, 0)");
        ctx.fillStyle = nGrad;
        ctx.fillRect(cx - r * 1.2, cy - r * 1.2, r * 2.4, r * 2.4);

        // Incandescent wire cathode character with triple-pass neon bloom!
        const fSize = Math.round(r * 1.48);
        ctx.font = `300 ${fSize}px Consolas, "Courier New", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "#ff5e00";
        ctx.shadowBlur = 16 * hum;
        ctx.strokeStyle = `rgba(255, 108, 15, ${(0.95 * hum).toFixed(3)})`;
        ctx.lineWidth = 3.2;
        ctx.strokeText(chars[ei], cx, cy + 2);
        ctx.fillStyle = `rgba(255, 224, 140, ${(0.98 * hum).toFixed(3)})`;
        ctx.fillText(chars[ei], cx, cy + 2);
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#fff8e6";
        ctx.fillText(chars[ei], cx, cy + 2);

        // Subtle curved vacuum-glass specular gleam ON TOP of glowing Nixie numeral!
        ctx.fillStyle = "rgba(255, 250, 240, 0.36)";
        ctx.beginPath();
        ctx.ellipse(cx - r * 0.34, cy - r * 0.38, r * 0.32, r * 0.14, -0.62, 0, TAU);
        ctx.fill();
        ctx.restore();
      });

    } else if (anim === "MM_BUTTON_TWITCH") {
      // E33: Sewn Coraline 4-hole buttons — eerie 12fps Laika stop-motion micro-twitch & sweeping pearl sheen!
      const t12 = Math.floor(t * 12.0) / 12.0;
      const u = (t12 / 4.0) % 1.0;
      const twL = (u > 0.32 && u < 0.38) ? 0.12 : Math.sin(t12 * 11.0) * 0.028;
      const twR = (u > 0.74 && u < 0.80) ? -0.13 : Math.cos(t12 * 9.5) * 0.025;
      if (imgL && imgR) {
        drawPart(imgL, boxL, cL[0], cL[1], 0, 0, 1.0, 1.0, twL);
        drawPart(imgR, boxR, cR[0], cR[1], 0, 0, 1.0, 1.0, twR);
      } else if (eyeImg) {
        ctx.drawImage(eyeImg, 0, 0, S, S);
      }
      // Travelling soft specular glint across button bezels
      const gu = (t / 4.0) % 1.0;
      if (gu < 0.4) {
        const gp = gu / 0.4;
        for (const [cx, cy, r] of [cL, cR]) {
          ctx.save();
          ctx.beginPath(); ctx.arc(cx, cy, r * 1.15, 0, TAU); ctx.clip();
          const gx = cx - r * 1.6 + gp * (r * 3.2);
          ctx.fillStyle = "rgba(255, 252, 240, 0.35)";
          ctx.beginPath();
          ctx.moveTo(gx, cy - r * 1.3); ctx.lineTo(gx + 10, cy - r * 1.3);
          ctx.lineTo(gx - 12, cy + r * 1.3); ctx.lineTo(gx - 22, cy + r * 1.3);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      }

    } else if (anim === "MM_ANAGLYPH_3D") {
      // E34: Vintage 1953 3D FUD cardboard anaglyph glasses — shimmering cinema projector flashes across translucent cellophane!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const u = (t / 2.0) % 1.0;
      const flL = 0.25 + 0.35 * Math.max(0, Math.sin((t / 1.0) * TAU * 1.0 + 0.4));
      const flR = 0.25 + 0.35 * Math.max(0, Math.sin((t / 1.0) * TAU * 1.0 + 2.1));
      [
        { c: cL, col: `rgba(255, 65, 95, ${(flL * 0.65).toFixed(3)})`, sweep: "rgba(255, 220, 225, 0.46)" },
        { c: cR, col: `rgba(35, 235, 255, ${(flR * 0.65).toFixed(3)})`, sweep: "rgba(215, 252, 255, 0.48)" },
      ].forEach(({ c: [cx, cy, r], col, sweep }, idx) => {
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.94, 0, TAU); ctx.clip();
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = col;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
        const gx = cx - r * 1.8 + ((u + idx * 0.15) % 1.0) * (r * 3.8);
        ctx.fillStyle = sweep;
        ctx.beginPath();
        ctx.moveTo(gx, cy - r); ctx.lineTo(gx + 14, cy - r);
        ctx.lineTo(gx - 12, cy + r); ctx.lineTo(gx - 26, cy + r);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      });

    } else if (anim === "MM_ROULETTE_SPIN") {
      // E35: Monte Carlo mahogany & brass roulette bowls — REAL spinning 18-pocket rotors + orbiting ivory ball!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const ph = (t / 4.0) * TAU;
      [cL, cR].forEach(([cx, cy, r], ei) => {
        const rad = r * 1.06;
        const dir = ei === 0 ? 1 : -1;
        const rot = dir * ph * 2.0; // exact 2 full revolutions per 4.0s loop!
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, TAU); ctx.clip();
        // 18 alternating crimson / jet-black / emerald-zero pockets
        const nP = 18;
        for (let i = 0; i < nP; i++) {
          const a0 = rot + (i / nP) * TAU;
          const a1 = rot + ((i + 1) / nP) * TAU;
          ctx.fillStyle = i === 0 ? "#129e4c" : (i % 2 === 1 ? "#c61c2c" : "#15171e");
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, rad * 0.96, a0, a1);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "rgba(235, 198, 108, 0.75)";
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
        // Inner wood cone + gleaming antique brass cross-turret spinner!
        ctx.fillStyle = "#542a12";
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.44, 0, TAU); ctx.fill();
        ctx.strokeStyle = "#f2cd6b";
        ctx.lineWidth = 2.0;
        for (let k = 0; k < 4; k++) {
          const a = rot + (k * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * rad * 0.42, cy + Math.sin(a) * rad * 0.42);
          ctx.stroke();
        }
        ctx.fillStyle = "#ffe594";
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.16, 0, TAU); ctx.fill();
        // Gleaming ivory roulette ball orbiting in counter-direction along outer ball-track!
        const bAng = -dir * ph * 3.0 + ei * 1.5;
        const bRad = rad * (0.78 + 0.08 * Math.sin(ph * 4.0 + ei));
        const bx = cx + Math.cos(bAng) * bRad;
        const by = cy + Math.sin(bAng) * bRad;
        ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
        ctx.beginPath(); ctx.arc(bx + 1.5, by + 1.5, 3.2, 0, TAU); ctx.fill();
        ctx.fillStyle = "#fffdf5";
        ctx.beginPath(); ctx.arc(bx, by, 3.2, 0, TAU); ctx.fill();
        ctx.restore();
      });

    } else if (anim === "MM_KALEIDOSCOPE") {
      // E36: Gothic leaded oculus rings — hypnotic counter-rotating 6-fold jewel-toned stained-glass kaleidoscope mandalas!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const ph = (t / 4.0) * TAU;
      const palette = ["#e81e4a", "#1e6ef5", "#14b86a", "#f5be2e", "#9e34f5", "#00d2f0"];
      [cL, cR].forEach(([cx, cy, r], ei) => {
        const rad = r * 1.05;
        const dir = ei === 0 ? 1 : -1;
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, TAU); ctx.clip();
        ctx.fillStyle = "#080710";
        ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);

        // Outer & inner counter-rotating 6-fold jewel shards
        for (let ring = 0; ring < 2; ring++) {
          const rot = (ring === 0 ? dir : -dir) * ph * (ring === 0 ? 1.0 : 2.0) + ei * 0.5;
          const rOut = rad * (ring === 0 ? 0.98 : 0.58);
          const rMid = rad * (ring === 0 ? 0.54 : 0.24);
          for (let s = 0; s < 6; s++) {
            const a0 = rot + (s / 6) * TAU;
            const aMid = a0 + TAU / 12;
            const a1 = a0 + TAU / 6;
            ctx.fillStyle = palette[(s + ring * 2) % palette.length];
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * rMid, cy + Math.sin(a0) * rMid);
            ctx.lineTo(cx + Math.cos(aMid) * rOut, cy + Math.sin(aMid) * rOut);
            ctx.lineTo(cx + Math.cos(a1) * rMid, cy + Math.sin(a1) * rMid);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = "#121016";
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
        }
        // Luminous glowing golden jewel center + backlit cathedral sheen
        const pulse = 0.72 + 0.28 * Math.sin((t / 2.0) * TAU + ei);
        const cg = ctx.createRadialGradient(cx, cy, 1, cx, cy, rad);
        cg.addColorStop(0, `rgba(255, 245, 195, ${(0.95 * pulse).toFixed(3)})`);
        cg.addColorStop(0.28, `rgba(255, 200, 90, ${(0.35 * pulse).toFixed(3)})`);
        cg.addColorStop(1, "rgba(0, 0, 0, 0.35)");
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, TAU); ctx.fill();
        ctx.restore();
      });

    } else if (anim === "MM_COMPASS_NEEDLES") {
      // E37: Antique brass nautical compasses — live trembling crimson/blued-steel magnetic needles hunting north!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const ph = (t / 4.0) * TAU;
      [cL, cR].forEach(([cx, cy, r], ei) => {
        const ang = -Math.PI / 2 + Math.sin(ph + ei * 1.4) * 1.35 + Math.sin(ph * 5.0 + ei) * 0.14;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ang);
        ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
        // Crimson North pointer half
        ctx.fillStyle = "#c81d25";
        ctx.beginPath();
        ctx.moveTo(0, -3.5); ctx.lineTo(r * 0.88, 0); ctx.lineTo(0, 3.5); ctx.closePath(); ctx.fill();
        // Blued-steel South pointer half
        ctx.fillStyle = "#22344d";
        ctx.beginPath();
        ctx.moveTo(0, -3.5); ctx.lineTo(-r * 0.82, 0); ctx.lineTo(0, 3.5); ctx.closePath(); ctx.fill();
        // Center antique brass pivot cap
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#e6be63";
        ctx.beginPath(); ctx.arc(0, 0, 4.2, 0, TAU); ctx.fill();
        ctx.fillStyle = "#fff3c4";
        ctx.beginPath(); ctx.arc(-1.2, -1.2, 1.5, 0, TAU); ctx.fill();
        ctx.restore();
      });

    } else if (anim === "MM_MIRROR_GLINT") {
      // E38: Cracked antique silver mirror eye shards — dramatic sweeping rainbow prism & spotlight flare!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const u = (t / 2.0) % 1.0;
      [cL, cR].forEach(([cx, cy, r], ei) => {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 1.48, r * 0.85, 0, 0, TAU);
        ctx.clip();
        const su = (u + ei * 0.16) % 1.0;
        if (su < 0.55) {
          const p = su / 0.55;
          const gx = cx - r * 2.2 + p * (r * 4.4);
          const grad = ctx.createLinearGradient(gx - 18, cy - r, gx + 18, cy + r);
          grad.addColorStop(0, "rgba(255, 80, 180, 0)");
          grad.addColorStop(0.30, "rgba(120, 235, 255, 0.55)");
          grad.addColorStop(0.50, "rgba(255, 255, 255, 0.92)");
          grad.addColorStop(0.70, "rgba(255, 225, 110, 0.52)");
          grad.addColorStop(1, "rgba(255, 80, 180, 0)");
          ctx.globalCompositeOperation = "screen";
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(gx - 10, cy - r * 1.2); ctx.lineTo(gx + 22, cy - r * 1.2);
          ctx.lineTo(gx - 8, cy + r * 1.2); ctx.lineTo(gx - 40, cy + r * 1.2);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        // Crisp 4-point diamond flare sparkling on crack intersection
        const sp = Math.max(0, Math.sin((((t / 2.0) + ei * 0.35) % 1.0) * TAU - 1.0));
        if (sp > 0.2) {
          ctx.save();
          ctx.translate(cx - r * 0.2, cy - r * 0.1);
          ctx.rotate(t * 1.8 + ei);
          ctx.shadowColor = "#ffffff";
          ctx.shadowBlur = 10;
          ctx.fillStyle = `rgba(255, 255, 255, ${(0.95 * sp).toFixed(3)})`;
          const ro = 13 * sp, ri = 2.0 * sp;
          ctx.beginPath();
          for (let j = 0; j < 8; j++) {
            const a = (j * Math.PI) / 4;
            const rr = j % 2 === 0 ? ro : ri;
            if (j === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
            else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
          }
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      });

    } else if (anim === "MM_JELLYFISH_PULSE") {
      // E39: Deep-sea specimen glass portholes — graceful pulsing glowing cyan-violet bioluminescent jellyfish & flowing tentacles!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      [cL, cR].forEach(([cx, cy, r], ei) => {
        const ph = (t / 2.0) * TAU + ei * 1.1;
        const pulse = 0.5 + 0.5 * Math.sin(ph);
        const jx = cx + Math.sin((t / 4.0) * TAU + ei * 1.5) * (r * 0.18);
        const jy = cy - r * 0.12 - Math.cos(ph) * (r * 0.16);
        const bw = r * (0.44 + 0.10 * (1.0 - pulse));
        const bh = r * (0.30 + 0.10 * pulse);

        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.96, 0, TAU); ctx.clip();

        // Trailing undulating bioluminescent tentacles
        ctx.shadowColor = "#00f0ff";
        ctx.shadowBlur = 8;
        for (let k = -2; k <= 2; k++) {
          const tx0 = jx + k * (bw * 0.32);
          const ty0 = jy + bh * 0.15;
          ctx.strokeStyle = k % 2 === 0 ? "rgba(110, 245, 255, 0.78)" : "rgba(210, 130, 255, 0.68)";
          ctx.lineWidth = k === 0 ? 1.8 : 1.2;
          ctx.beginPath();
          ctx.moveTo(tx0, ty0);
          ctx.bezierCurveTo(
            tx0 + Math.sin(ph + k) * 6, ty0 + r * 0.35,
            tx0 - Math.sin(ph + k * 0.7) * 7, ty0 + r * 0.65,
            tx0 + Math.cos(ph + k) * 5, ty0 + r * 0.92
          );
          ctx.stroke();
        }

        // Translucent glowing bioluminescent jellyfish umbrella bell!
        const bGrad = ctx.createRadialGradient(jx, jy - bh * 0.35, 1, jx, jy, bw * 1.2);
        bGrad.addColorStop(0, "rgba(235, 255, 255, 0.96)");
        bGrad.addColorStop(0.45, "rgba(75, 235, 255, 0.85)");
        bGrad.addColorStop(0.85, "rgba(185, 95, 255, 0.72)");
        bGrad.addColorStop(1, "rgba(95, 45, 220, 0.15)");
        ctx.fillStyle = bGrad;
        ctx.beginPath();
        ctx.ellipse(jx, jy, bw, bh, 0, Math.PI, TAU);
        ctx.quadraticCurveTo(jx, jy + bh * 0.35, jx - bw, jy);
        ctx.closePath();
        ctx.fill();

        // Curved glass porthole specular reflection ON TOP!
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(220, 250, 255, 0.38)";
        ctx.beginPath();
        ctx.ellipse(cx - r * 0.34, cy - r * 0.38, r * 0.34, r * 0.14, -0.62, 0, TAU);
        ctx.fill();
        ctx.restore();
      });

    } else if (anim === "MM_FLAME_EYES") {
      // E40: Scorched brass matchstick hearth sockets — real dancing volumetric flames, warm firelight, sparks & curling smoke!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      [cL, cR].forEach(([cx, cy, r], ei) => {
        const fx = cx;
        const fy = cy + r * 0.08; // right at the crimson match head tip!
        const sway = Math.sin(t * 14.0 + ei * 1.9) * 3.8 + Math.cos(t * 23.0 + ei) * 1.8;
        const flH = r * (1.25 + 0.22 * Math.sin(t * 17.0 + ei * 1.3));
        const flW = r * (0.48 + 0.07 * Math.cos(t * 19.0 + ei));

        ctx.save();
        // 1. Delicate curling grey-white smoke wisps rising out of the scorched brass eye socket
        for (let k = 0; k < 4; k++) {
          const su = ((t / 2.0) + k / 4.0 + ei * 0.22) % 1.0;
          const sx = fx + sway * 0.5 + Math.sin(su * TAU * 1.5 + k) * (4 + su * 10);
          const sy = fy - flH * 0.7 - su * 68;
          const sr = 4.0 + su * 10.5;
          const sa = (su < 0.18 ? su / 0.18 : (1.0 - su) / 0.82) * 0.26;
          ctx.fillStyle = `rgba(215, 218, 228, ${sa.toFixed(3)})`;
          ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.fill();
        }

        // 2. Warm radial firelight glow illuminating the hammered brass hearth bezel!
        ctx.globalCompositeOperation = "screen";
        const glow = ctx.createRadialGradient(fx, fy - flH * 0.35, 3, fx, fy - flH * 0.25, r * 1.65);
        glow.addColorStop(0, "rgba(255, 195, 70, 0.72)");
        glow.addColorStop(0.5, "rgba(255, 92, 12, 0.34)");
        glow.addColorStop(1, "rgba(255, 40, 0, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(fx, fy - flH * 0.25, r * 1.65, 0, TAU); ctx.fill();
        ctx.globalCompositeOperation = "source-over";

        // 3. Outer dancing crimson-orange flame tear
        ctx.fillStyle = "rgba(255, 86, 12, 0.92)";
        ctx.beginPath();
        ctx.moveTo(fx, fy + 4);
        ctx.bezierCurveTo(fx + flW * 1.15, fy - flH * 0.25, fx + flW * 0.65 + sway * 0.5, fy - flH * 0.78, fx + sway, fy - flH);
        ctx.bezierCurveTo(fx - flW * 0.65 + sway * 0.5, fy - flH * 0.78, fx - flW * 1.15, fy - flH * 0.25, fx, fy + 4);
        ctx.fill();

        // 4. Mid incandescent gold-yellow flame core
        ctx.fillStyle = "rgba(255, 212, 62, 0.96)";
        ctx.beginPath();
        ctx.moveTo(fx, fy + 2);
        ctx.bezierCurveTo(fx + flW * 0.72, fy - flH * 0.22, fx + flW * 0.35 + sway * 0.35, fy - flH * 0.60, fx + sway * 0.65, fy - flH * 0.74);
        ctx.bezierCurveTo(fx - flW * 0.35 + sway * 0.35, fy - flH * 0.60, fx - flW * 0.72, fy - flH * 0.22, fx, fy + 2);
        ctx.fill();

        // 5. White-hot & faint cobalt-blue ignition base right on the match tip!
        ctx.fillStyle = "#fffbe6";
        ctx.beginPath(); ctx.ellipse(fx + sway * 0.15, fy - flH * 0.22, flW * 0.30, flH * 0.22, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = "rgba(70, 155, 255, 0.72)";
        ctx.beginPath(); ctx.ellipse(fx, fy - 2, flW * 0.36, 4.5, 0, 0, TAU); ctx.fill();

        // 6. Tiny rising bright fire sparks
        for (let k = 0; k < 3; k++) {
          const spu = ((t / 1.0) + k / 3.0 + ei * 0.3) % 1.0;
          const spx = fx + sway * 0.6 + Math.sin(spu * TAU * 2.0 + k * 2.0) * 9.0;
          const spy = fy - flH * 0.65 - spu * 46.0;
          const spa = (1.0 - spu) * 0.95;
          ctx.fillStyle = `rgba(255, 232, 130, ${spa.toFixed(3)})`;
          ctx.beginPath(); ctx.arc(spx, spy, 1.8 * (1.0 - spu * 0.4), 0, TAU); ctx.fill();
        }
        ctx.restore();
      });

    } else if (anim === "MM_CENSOR_BAR") {
      // E41: Matte-black Dada REDACTED tape bar — live scrambling classified typography + red warning stamp flash!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const labels = ["REDACTED", "FUD // 1111", "CLASSIFIED", "NO EYES", "REDACTED", "███ 404 ███"];
      const idx = Math.floor(((t / 4.0) % 1.0) * labels.length) % labels.length;
      const txt = labels[idx];
      const barCx = (cL[0] + cR[0]) * 0.5;
      const barCy = (cL[1] + cR[1]) * 0.5;
      const barHalfW = Math.max(124, (cR[0] - cL[0]) * 0.88);
      ctx.save();
      ctx.translate(barCx, barCy);
      ctx.rotate(Math.atan2(cR[1] - cL[1], cR[0] - cL[0]));
      ctx.font = "900 26px Consolas, 'Arial Black', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const isAcid = idx % 3 === 1;
      const isRed = idx === 2;
      ctx.fillStyle = isRed ? "#ff2948" : (isAcid ? "#ccff00" : "#f5f7fc");
      if (isRed || isAcid) {
        ctx.shadowColor = isRed ? "rgba(255,41,72,0.75)" : "rgba(204,255,0,0.65)";
        ctx.shadowBlur = 10;
      }
      ctx.fillText(txt, 0, 1);
      // Brief horizontal VHS tape scan glitch line
      const gu = (t / 2.0) % 1.0;
      if (gu > 0.85 && gu < 0.94) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
        ctx.fillRect(-barHalfW, -18 + ((gu - 0.85) / 0.09) * 36, barHalfW * 2, 3);
      }
      ctx.restore();

    } else if (anim === "MM_LIGHTNING_EYES") {
      // E42: Jagged 24k gold-rimmed lightning bolt eyes — real branching high-voltage cyan/gold Tesla arcs!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const tick = Math.floor(t * 18.0);
      [cL, cR].forEach(([cx, cy], ei) => {
        const sc = ei === 0 ? 1.0 : 0.93;
        ctx.save();
        ctx.translate(cx, cy);
        const pulse = 0.72 + 0.28 * Math.sin(t * 26.0 + ei * 1.7);
        // Core neon cyan-gold lightning bolt spine
        const pts = [
          [-32 * sc, -14 * sc],
          [-6 * sc + Math.sin(tick * 7 + ei) * 3, -15 * sc + Math.cos(tick * 5) * 3],
          [-10 * sc + Math.cos(tick * 9 + ei) * 3, 2 * sc],
          [12 * sc + Math.sin(tick * 11 + ei) * 3, 0],
          [32 * sc, 9 * sc],
        ];
        ctx.shadowColor = "#00f0ff";
        ctx.shadowBlur = 18 * pulse;
        ctx.strokeStyle = "#38f6ff";
        ctx.lineWidth = 5.5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.stroke();

        // White-hot incandescent filament core
        ctx.shadowColor = "#ffe270";
        ctx.shadowBlur = 8;
        ctx.strokeStyle = "#fffef0";
        ctx.lineWidth = 2.4;
        ctx.stroke();

        // Live crackling micro-arc sparks jumping off bolt tips!
        for (let k = 0; k < 3; k++) {
          const ang = (tick * 2.1 + k * 2.1 + ei) % TAU;
          const sx = pts[(k + 1) % pts.length][0];
          const sy = pts[(k + 1) % pts.length][1];
          const ex = sx + Math.cos(ang) * (10 + (k % 2) * 8);
          const ey = sy + Math.sin(ang) * (10 + (k % 2) * 8);
          ctx.strokeStyle = "rgba(180, 252, 255, 0.85)";
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
        }
        ctx.restore();
      });

    } else if (anim === "MM_LED_VISOR") {
      // E43: Angular titanium wrap visor — live glowing dot-matrix LED animations (expressions, equalizer, scrolling text)!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const vx0 = Math.round(cL[0] - 58);
      const vx1 = Math.round(cR[0] + 58);
      const vyL = cL[1];
      const vyR = cR[1];
      const vHalfH = 29;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(vx0, vyL - vHalfH + 10); ctx.lineTo(vx0 + 11, vyL - vHalfH);
      ctx.lineTo(vx1 - 11, vyR - vHalfH); ctx.lineTo(vx1, vyR - vHalfH + 10);
      ctx.lineTo(vx1 - 2, vyR + vHalfH - 10); ctx.lineTo(vx1 - 12, vyR + vHalfH);
      ctx.lineTo(vx0 + 10, vyL + vHalfH); ctx.lineTo(vx0, vyL + vHalfH - 10);
      ctx.closePath();
      ctx.clip();

      const phase = Math.floor(((t / 4.0) % 1.0) * 4);
      const cell = 6;
      const x0 = vx0 + 6;
      const y0 = vyL - 24;
      const cols = Math.max(36, Math.floor((vx1 - vx0 - 12) / cell));
      const rows = 8;
      const lEyeC = Math.round(cols * 0.25);
      const rEyeC = Math.round(cols * 0.74);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = x0 + c * cell;
          const py = y0 + r * cell + (c / cols) * (vyR - vyL + 1.5);
          let lit = false;
          let col = "#00f2ff";
          if (phase === 0 || phase === 2) {
            // Animated cyber audio-visualizer equalizer bars!
            const hBar = Math.floor(2 + 5.5 * (0.5 + 0.5 * Math.sin(t * 7.5 + c * 0.45) * Math.cos(t * 4.0 + c * 0.2)));
            lit = (rows - 1 - r) < hBar;
            col = r < 2 ? "#ff2468" : (r < 4 ? "#ffd238" : "#00f2ff");
          } else if (phase === 1) {
            // Glowing cyber emoticon eyes ">  <" blinking!
            const L = (c >= lEyeC - 3 && c <= lEyeC + 2) && (Math.abs(r - 3.5) === Math.abs(lEyeC + 2 - c) * 0.5 || Math.abs(r - 3.5 - (lEyeC + 2 - c) * 0.6) < 0.7 || Math.abs(r - 3.5 + (lEyeC + 2 - c) * 0.6) < 0.7);
            const R = (c >= rEyeC - 2 && c <= rEyeC + 3) && (Math.abs(r - 3.5 - (c - (rEyeC - 2)) * 0.6) < 0.7 || Math.abs(r - 3.5 + (c - (rEyeC - 2)) * 0.6) < 0.7);
            lit = L || R;
            col = "#ccff00";
          } else {
            // Sweeping KITT dual plasma scanner wave!
            const sPos = (0.5 + 0.5 * Math.sin((t / 1.0) * TAU)) * (cols - 4) + 2;
            lit = Math.abs(c - sPos) < 3.4 && r >= 2 && r <= 5;
            col = "#ff2952";
          }
          ctx.fillStyle = lit ? col : "rgba(32, 65, 78, 0.28)";
          ctx.fillRect(px, py, 4, 4);
        }
      }
      // Diagonal acrylic visor sheen sweep
      const gu = (t / 2.0) % 1.0;
      const gx = (vx0 - 30) + gu * (vx1 - vx0 + 90);
      ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
      ctx.beginPath();
      ctx.moveTo(gx, vyL - 36); ctx.lineTo(gx + 22, vyL - 36); ctx.lineTo(gx - 12, vyL + 38); ctx.lineTo(gx - 34, vyL + 38);
      ctx.closePath(); ctx.fill();
      ctx.restore();

    } else if (anim === "MM_STAR_BURST") {
      // E44: Sculpted sharp 4-point 24k gold celestial stars — rhythmic breathing pulse + blazing golden flares & stardust!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      [cL, cR].forEach(([cx, cy], ei) => {
        const pulse = 0.65 + 0.35 * Math.sin((t / 2.0) * TAU + ei * 0.9);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.shadowColor = "#ffd452";
        ctx.shadowBlur = 18 * pulse;
        ctx.fillStyle = `rgba(255, 248, 200, ${(0.88 * pulse).toFixed(3)})`;
        const ro = (ei === 0 ? 34 : 31) * (0.85 + 0.25 * pulse);
        const ri = 4.5 * pulse;
        ctx.beginPath();
        for (let j = 0; j < 8; j++) {
          const a = (j * Math.PI) / 4;
          const r = j % 2 === 0 ? ro : ri;
          if (j === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        // Tiny orbiting celestial dust motes
        for (let k = 0; k < 3; k++) {
          const oa = ((t / 4.0) * TAU * (ei === 0 ? 1 : -1)) + k * (TAU / 3);
          ctx.fillStyle = "rgba(255, 236, 155, 0.92)";
          ctx.beginPath(); ctx.arc(Math.cos(oa) * 34, Math.sin(oa) * 24, 2.0, 0, TAU); ctx.fill();
        }
        ctx.restore();
      });

    } else if (anim === "MM_X_SLASH") {
      // E45: Punk riveted iron X-scars — throbbing crimson plasma slash grooves + brief electric slash flash!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const pulse = 0.55 + 0.45 * Math.sin((t / 1.0) * TAU);
      [cL, cR].forEach(([cx, cy], ei) => {
        const L = ei === 0 ? 32 : 29;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.shadowColor = "#ff143c";
        ctx.shadowBlur = 16 * pulse;
        ctx.strokeStyle = `rgba(255, 85, 115, ${(0.72 + 0.28 * pulse).toFixed(3)})`;
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        for (const sgn of [-1, 1]) {
          const a = (42 * sgn * Math.PI) / 180;
          ctx.beginPath();
          ctx.moveTo(-Math.cos(a) * L, -Math.sin(a) * L);
          ctx.lineTo(Math.cos(a) * L, Math.sin(a) * L);
          ctx.stroke();
        }
        ctx.restore();
      });

    } else if (anim === "MM_SAMURAI_SLITS") {
      // E46: Razor-sharp cyber-samurai predator slits — intense pulsing crimson glare + slicing anamorphic lens flare!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const u = (t / 2.0) % 1.0;
      const flare = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(u * TAU), 2.0);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      [cL, cR].forEach(([cx, cy], ei) => {
        const bw = (ei === 0 ? 96 : 88) * (0.75 + 0.65 * flare);
        const grad = ctx.createLinearGradient(cx - bw, cy, cx + bw, cy);
        grad.addColorStop(0, "rgba(255, 25, 70, 0)");
        grad.addColorStop(0.35, `rgba(255, 40, 88, ${(0.55 * flare).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(255, 240, 245, ${(0.95 * flare).toFixed(3)})`);
        grad.addColorStop(0.65, `rgba(0, 238, 255, ${(0.45 * flare).toFixed(3)})`);
        grad.addColorStop(1, "rgba(0, 238, 255, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(cx - bw, cy - 3.5, bw * 2, 7.0);
      });
      ctx.restore();

    } else if (anim === "MM_PLAYING_CARDS") {
      // E47: Tilted vintage ivory playing-card cutouts — crisp vector suits (Diamond/Spade -> Heart/Club -> Ace/King)!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const drawSuit = (suit, x, y, sc, col) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(sc, sc);
        ctx.fillStyle = col;
        if (suit === "DIAMOND") {
          ctx.beginPath();
          ctx.moveTo(0, -14); ctx.quadraticCurveTo(4, -4, 12, 0);
          ctx.quadraticCurveTo(4, 4, 0, 14); ctx.quadraticCurveTo(-4, 4, -12, 0);
          ctx.quadraticCurveTo(-4, -4, 0, -14); ctx.fill();
        } else if (suit === "HEART") {
          ctx.beginPath();
          ctx.moveTo(0, 13);
          ctx.bezierCurveTo(-15, 2, -16, -12, -6.5, -12);
          ctx.bezierCurveTo(-2, -12, 0, -7, 0, -5);
          ctx.bezierCurveTo(0, -7, 2, -12, 6.5, -12);
          ctx.bezierCurveTo(16, -12, 15, 2, 0, 13); ctx.fill();
        } else if (suit === "SPADE") {
          ctx.beginPath();
          ctx.moveTo(0, -14);
          ctx.bezierCurveTo(15, -2, 15, 9, 6, 9);
          ctx.bezierCurveTo(2.5, 9, 1, 7, 1, 6);
          ctx.lineTo(4.5, 13); ctx.lineTo(-4.5, 13); ctx.lineTo(-1, 6);
          ctx.bezierCurveTo(-1, 7, -2.5, 9, -6, 9);
          ctx.bezierCurveTo(-15, 9, -15, -2, 0, -14); ctx.fill();
        } else if (suit === "CLUB") {
          ctx.beginPath();
          ctx.arc(0, -6.5, 5.8, 0, TAU);
          ctx.arc(-6.2, 2.5, 5.6, 0, TAU);
          ctx.arc(6.2, 2.5, 5.6, 0, TAU); ctx.fill();
          ctx.beginPath();
          ctx.moveTo(0, 2); ctx.lineTo(4.5, 13); ctx.lineTo(-4.5, 13); ctx.closePath(); ctx.fill();
        } else {
          ctx.font = "900 26px Georgia, serif";
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(suit, 0, 1);
        }
        ctx.restore();
      };
      const pairs = [
        { L: ["DIAMOND", "#c41a28"], R: ["SPADE", "#161820"] },
        { L: ["HEART", "#c41a28"],   R: ["CLUB", "#161820"] },
        { L: ["A", "#c41a28"],       R: ["K", "#161820"] },
        { L: ["DIAMOND", "#c41a28"], R: ["$", "#161820"] },
      ];
      const idx = Math.floor(((t / 4.0) % 1.0) * pairs.length) % pairs.length;
      const p = pairs[idx];
      [
        { c: cL, ang: -0.148, sym: p.L[0], col: p.L[1] },
        { c: cR, ang: 0.125, sym: p.R[0], col: p.R[1] },
      ].forEach(({ c: [cx, cy], ang, sym, col }) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ang);
        drawSuit(sym, 0, 1, 1.35, col);
        drawSuit(sym, -19, -25, 0.45, col);
        drawSuit(sym, 19, 26, 0.45, col);
        ctx.restore();
      });

    } else if (anim === "MM_SPLIT_FLAP") {
      // E48: Twin rectangular 1970s Solari mechanical airport split-flap boards — REAL 3D hinge-flip animation!
      if (eyeImg) ctx.drawImage(eyeImg, 0, 0, S, S);
      const pairs = [["F", "U"], ["U", "D"], ["$", "$"], ["1", "1"], ["O", "K"], ["G", "M"]];
      const cycle = ((t / 4.0) % 1.0) * pairs.length;
      const idx = Math.floor(cycle) % pairs.length;
      const nextIdx = (idx + 1) % pairs.length;
      const frac = cycle - Math.floor(cycle);
      // Mechanical flip happens briskly in last 24% of each beat!
      const flipP = frac > 0.76 ? (frac - 0.76) / 0.24 : 0.0;

      [
        { cx: cL[0], cy: cL[1], w: 68, h: 76, chCur: pairs[idx][0], chNext: pairs[nextIdx][0] },
        { cx: cR[0], cy: cR[1], w: 62, h: 72, chCur: pairs[idx][1], chNext: pairs[nextIdx][1] },
      ].forEach(({ cx, cy, w, h, chCur, chNext }) => {
        const drawHalf = (ch, isTop, scaleY = 1.0, shade = 0.0) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.beginPath();
          if (isTop) ctx.rect(-w / 2, -h / 2, w, h / 2);
          else ctx.rect(-w / 2, 0, w, h / 2);
          ctx.clip();
          ctx.scale(1.0, scaleY);
          ctx.fillStyle = shade > 0 ? `rgb(${Math.floor(18 * (1 - shade))},${Math.floor(20 * (1 - shade))},${Math.floor(26 * (1 - shade))})` : "#13151b";
          ctx.fillRect(-w / 2, -h / 2, w, h);
          ctx.fillStyle = shade > 0 ? `rgba(244, 246, 252, ${(1 - shade * 0.55).toFixed(2)})` : "#f4f6fc";
          ctx.font = "900 46px 'Arial Narrow', Arial, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(ch, 0, 2);
          ctx.restore();
        };

        if (flipP <= 0.001) {
          drawHalf(chCur, true, 1.0, 0.0);
          drawHalf(chCur, false, 1.0, 0.05);
        } else if (flipP < 0.5) {
          // Top half reveals next letter behind; falling flap is cur letter folding down!
          drawHalf(chNext, true, 1.0, 0.0);
          drawHalf(chCur, false, 1.0, 0.08);
          const sy = Math.max(0.04, 1.0 - flipP * 2.0);
          drawHalf(chCur, true, sy, flipP * 0.8);
        } else {
          drawHalf(chNext, true, 1.0, 0.0);
          drawHalf(chCur, false, 1.0, 0.12);
          const sy = Math.max(0.04, (flipP - 0.5) * 2.0);
          drawHalf(chNext, false, sy, (1.0 - flipP) * 0.7);
        }
        // Crisp center metal split-flap hinge line ON TOP!
        ctx.fillStyle = "#06070a";
        ctx.fillRect(cx - w / 2, cy - 1.5, w, 3.0);
      });
    }
  }

  drawAnimatedEyes(ctx, eyeMeta, tSec, speed, active) {
    if (!eyeMeta || !eyeMeta.anim || eyeMeta.anim === "NONE") return;
    const anim = eyeMeta.anim;
    const t = active ? tSec * speed : 0;
    const TAU = Math.PI * 2;
    const EL = [576, 326];
    const ER = [702, 328];
    const E3 = [639, 224];

    // Helper: smooth snappy blink factor in [0.06..1.0] (blinks once per 2.0s or 4.0s loop)
    const blinkScale = (period = 2.0, phaseOff = 0.0) => {
      if (!active) return 1.0;
      const u = ((t + phaseOff) % period) / period;
      if (u > 0.91 && u < 0.98) {
        const b = Math.sin(((u - 0.91) / 0.07) * Math.PI);
        return Math.max(0.08, 1.0 - b * 0.92);
      }
      return 1.0;
    };

    ctx.save();

    if (anim === "BLINK_CLASSIC" || anim === "THIRD_EYE" || anim === "ANGRY_SCAR" || anim === "SUSPICIOUS_GLANCE" || anim === "ZOMBIE_SLOW") {
      const pts = anim === "THIRD_EYE" ? [EL, ER, E3] : [EL, ER];
      const glanceX = active
        ? (anim === "SUSPICIOUS_GLANCE"
            ? Math.sin((t / 2.0) * TAU) * 11.0
            : Math.sin((t / 4.0) * TAU) * 4.5)
        : 0;
      const glanceY = active && anim === "BLINK_CLASSIC" ? Math.cos((t / 4.0) * TAU) * 2.0 : 0;

      pts.forEach(([cx, cy], idx) => {
        const bSy = anim === "ZOMBIE_SLOW" ? blinkScale(4.0, 0.4) : blinkScale(2.0, idx === 2 ? 0.14 : 0.0);
        const rx = idx === 2 ? 10.5 : 13.0;
        const ry = (anim === "SUSPICIOUS_GLANCE" ? 8.5 : (anim === "ZOMBIE_SLOW" ? 9.5 : 14.0)) * bSy;
        const oy = anim === "ZOMBIE_SLOW" ? 5 : 0;
        const px = cx + glanceX * (idx === 2 ? 0.6 : 1.0);
        const py = cy + oy + glanceY;

        if (idx === 2 && active) {
          // Subtle 24k golden aura pulse on the All-Seeing 3rd Eye
          const gAlpha = 0.20 + 0.18 * Math.sin((t / 2.0) * TAU);
          const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
          grad.addColorStop(0, `rgba(255, 215, 70, ${gAlpha})`);
          grad.addColorStop(1, "rgba(255, 215, 70, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath(); ctx.arc(cx, cy, 34, 0, TAU); ctx.fill();
        }

        ctx.fillStyle = anim === "ZOMBIE_SLOW" ? "#b81426" : "#0e1018";
        ctx.beginPath();
        ctx.ellipse(px, py, rx, Math.max(1.5, ry), 0, 0, TAU);
        ctx.fill();

        if (bSy > 0.35) {
          ctx.fillStyle = "rgba(252, 254, 255, 0.94)";
          ctx.beginPath();
          ctx.arc(px - rx * 0.34, py - ry * 0.34, idx === 2 ? 2.8 : 3.6, 0, TAU);
          ctx.fill();
        }

        if (anim === "ANGRY_SCAR") {
          ctx.strokeStyle = "#111218";
          ctx.lineWidth = 6.5;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(cx - 26, cy - 22 + (idx === 0 ? 8 : -4));
          ctx.lineTo(cx + 26, cy - 22 + (idx === 0 ? -4 : 8));
          ctx.stroke();
        }
      });

    } else if (anim === "TEARDROPS") {
      // Iconic OG FUDS Crying $TEARDROPS — shimmering watery eyes + live falling glowing teardrops!
      const bSy = blinkScale(4.0, 0.2);
      for (const [cx, cy] of [EL, ER]) {
        ctx.fillStyle = "#0b1a33";
        ctx.beginPath();
        ctx.ellipse(cx, cy, 13.5, Math.max(2, 14.0 * bSy), 0, 0, TAU);
        ctx.fill();
        if (bSy > 0.35) {
          ctx.fillStyle = "#88f2ff";
          ctx.beginPath(); ctx.arc(cx - 4.5, cy - 4.5, 4.2, 0, TAU); ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(cx + 4.0, cy + 4.0, 2.2, 0, TAU); ctx.fill();
        }

        // 3 continuously streaming glowing $TEARDROPS per eye (exact 2.0s loop!)
        for (let k = 0; k < 3; k++) {
          const u = ((t / 2.0) + k / 3.0 + (cx > 640 ? 0.17 : 0)) % 1.0;
          const ty = cy + 28 + u * 145;
          const tx = cx + Math.sin(u * TAU + k) * 3.5;
          const tr = (8.5 + (k % 2) * 3.5) * (0.85 + 0.25 * Math.sin(u * Math.PI));
          const fade = u < 0.12 ? u / 0.12 : (u > 0.82 ? (1.0 - u) / 0.18 : 1.0);
          ctx.save();
          ctx.globalAlpha = Math.max(0, fade * 0.94);
          ctx.shadowColor = "#00f0ff";
          ctx.shadowBlur = 10;
          ctx.fillStyle = "#3ce0ff";
          ctx.strokeStyle = "#ecfcff";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tx, ty - tr * 1.6);
          ctx.bezierCurveTo(tx + tr * 1.15, ty - tr * 0.1, tx + tr * 1.05, ty + tr, tx, ty + tr);
          ctx.bezierCurveTo(tx - tr * 1.05, ty + tr, tx - tr * 1.15, ty - tr * 0.1, tx, ty - tr * 1.6);
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(tx - tr * 0.28, ty + tr * 0.22, tr * 0.24, 0, TAU); ctx.fill();
          ctx.restore();
        }
      }

    } else if (anim === "VISOR_RED" || anim === "VISOR_GREEN" || anim === "VISOR_BLUE") {
      const pal = {
        VISOR_RED: { core: "#ff2448", hot: "#ffd8e0", glow: "rgba(255,36,72,0.85)" },
        VISOR_GREEN: { core: "#a8ff18", hot: "#f2ffd4", glow: "rgba(168,255,24,0.85)" },
        VISOR_BLUE: { core: "#00e8ff", hot: "#d8fcff", glow: "rgba(0,232,255,0.88)" },
      }[anim];
      const pulse = 0.82 + 0.18 * Math.sin((t / 1.0) * TAU);
      // Clip neatly inside wrap-around visor aperture
      ctx.beginPath();
      ctx.moveTo(484, 304); ctx.lineTo(526, 292); ctx.lineTo(744, 304);
      ctx.lineTo(740, 358); ctx.lineTo(526, 352); ctx.lineTo(486, 344);
      ctx.closePath();
      ctx.clip();

      // Glowing continuous energy bar across 3/4 wrap visor
      ctx.save();
      ctx.shadowColor = pal.glow;
      ctx.shadowBlur = 18 * pulse;
      ctx.strokeStyle = pal.core;
      ctx.lineWidth = 10 * pulse;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(490, 326); ctx.lineTo(526, 322); ctx.lineTo(738, 332);
      ctx.stroke();

      ctx.strokeStyle = pal.hot;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(494, 326); ctx.lineTo(526, 322); ctx.lineTo(734, 332);
      ctx.stroke();

      // Sweeping Cyclops/KITT scanner hotspot (exact 2.0s back-and-forth loop!)
      const sweep = 0.5 + 0.5 * Math.sin((t / 2.0) * TAU);
      const sx = 532 + sweep * 198;
      const sy = 322 + sweep * 10;
      const grad = ctx.createRadialGradient(sx, sy, 2, sx, sy, 44);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.35, pal.core);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(sx, sy, 44, 0, TAU); ctx.fill();
      ctx.restore();

      // Subtle moving glass specular glint sweep
      const gx = 510 + ((t / 2.0) % 1.0) * 260;
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.beginPath();
      ctx.moveTo(gx, 288); ctx.lineTo(gx + 22, 288); ctx.lineTo(gx - 8, 366); ctx.lineTo(gx - 30, 366);
      ctx.closePath(); ctx.fill();

    } else if (anim === "SHADES_GLINT") {
      // Live diagonal 1-bit specular glint sweeping across DealWithIt lenses!
      const u = (t / 2.0) % 1.0;
      if (u < 0.45) {
        const p = u / 0.45;
        ctx.save();
        ctx.beginPath();
        ctx.rect(526, 312, 102, 56);
        ctx.rect(650, 318, 100, 56);
        ctx.clip();
        const gx = 505 + p * 270;
        ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
        ctx.beginPath();
        ctx.moveTo(gx, 305); ctx.lineTo(gx + 24, 305); ctx.lineTo(gx - 12, 380); ctx.lineTo(gx - 36, 380);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }

    } else if (anim === "ROBOT_EYE") {
      // Mechanical crimson cyclops scanner on Left eye + blinking cutout Right eye
      const scanX = Math.sin((t / 2.0) * TAU) * 5.0;
      const scanY = Math.cos((t / 4.0) * TAU) * 3.0;
      const pulse = 0.85 + 0.20 * Math.sin((t / 1.0) * TAU);
      ctx.save();
      ctx.shadowColor = "rgba(255, 24, 52, 0.9)";
      ctx.shadowBlur = 16 * pulse;
      ctx.fillStyle = "#ff203c";
      ctx.beginPath(); ctx.arc(EL[0] + scanX, EL[1] + scanY, 12.5 * pulse, 0, TAU); ctx.fill();
      ctx.fillStyle = "#ffe0e6";
      ctx.beginPath(); ctx.arc(EL[0] + scanX, EL[1] + scanY, 4.8, 0, TAU); ctx.fill();
      // Rotating cyber reticle ring
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255, 110, 128, 0.72)";
      ctx.lineWidth = 1.6;
      ctx.translate(EL[0], EL[1]);
      ctx.rotate((t / 4.0) * TAU);
      for (let k = 0; k < 4; k++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath(); ctx.moveTo(17, 0); ctx.lineTo(23, 0); ctx.stroke();
      }
      ctx.restore();

      const bSy = blinkScale(2.0, 0.35);
      ctx.fillStyle = "#0e1018";
      ctx.beginPath(); ctx.ellipse(ER[0] + scanX * 0.5, ER[1], 11.5, Math.max(1.5, 12.0 * bSy), 0, 0, TAU); ctx.fill();
      if (bSy > 0.35) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(ER[0] + scanX * 0.5 - 3.5, ER[1] - 4, 3.2, 0, TAU); ctx.fill();
      }

    } else if (anim === "GRID_EYES") {
      // Live scrolling neon Retrowave perspective grids inside twin recessed sockets!
      const scroll = (t * 0.85) % 1.0;
      for (const [cx, cy] of [EL, ER]) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(cx - 30, cy - 22, 60, 44);
        ctx.clip();
        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 1.6;
        for (let i = -3; i <= 3; i++) {
          ctx.beginPath();
          ctx.moveTo(cx + i * 7, cy - 22);
          ctx.lineTo(cx + i * 16, cy + 24);
          ctx.stroke();
        }
        ctx.strokeStyle = "#ccff00";
        for (let r = 0; r < 5; r++) {
          const u = (r + scroll) / 5.0;
          const gy = cy - 22 + u * 46;
          ctx.beginPath(); ctx.moveTo(cx - 32, gy); ctx.lineTo(cx + 32, gy); ctx.stroke();
        }
        ctx.restore();
      }

    } else if (anim === "HYPNO_EYES") {
      // Counter-spinning hypnotic 1-bit op-art spirals!
      [EL, ER].forEach(([cx, cy], idx) => {
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, 26, 0, TAU); ctx.clip();
        ctx.translate(cx, cy);
        ctx.rotate((idx === 0 ? 1 : -1) * (t / 2.0) * TAU);
        ctx.strokeStyle = "#0e1016";
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 8; a += 0.18) {
          const rad = a * 1.15;
          const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
          if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      });

    } else if (anim === "CORRUPTED_RGB") {
      // Flickering RGB channel-split corrupted eyes!
      const jitter = active ? Math.sin(t * 28) * 5.0 : 4.0;
      const slice = active && Math.sin(t * 17) > 0.55 ? 8.0 : 0.0;
      for (const [cx, cy] of [EL, ER]) {
        ctx.fillStyle = "rgba(0, 240, 255, 0.88)";
        ctx.fillRect(cx - 22 - jitter, cy - 10, 34, 19);
        ctx.fillStyle = "rgba(255, 0, 122, 0.86)";
        ctx.fillRect(cx - 12 + jitter, cy - 8, 34, 19);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(cx - 11 + slice * 0.4, cy - 6, 22, 12);
        if (slice > 0) {
          ctx.fillStyle = "#ccff00";
          ctx.fillRect(cx - 28 + slice, cy - 1, 56, 3);
        }
      }

    } else if (anim === "VISOR_TICKER") {
      // Live scrolling green/cyan Crypto-FUD Ticker inside the curved CRT visor!
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(526, 294); ctx.lineTo(746, 305); ctx.lineTo(742, 358); ctx.lineTo(526, 352);
      ctx.closePath();
      ctx.clip();
      ctx.translate(526, 294);
      ctx.rotate(0.048); // Match visor's subtle 3/4 front perspective slope!
      const msg1 = "BTC -99%  //  FUD ALERT  //  NGMI  //  LIQUIDATED  //  ";
      const msg2 = "$TEARDROPS +420%  ·  BUY THE DIP  ·  1,111 FUDS  ·  ";
      ctx.font = "bold 21px Consolas, monospace";
      const w1 = ctx.measureText(msg1).width;
      const off1 = -((t * 88) % w1);
      ctx.fillStyle = "#ccff00";
      ctx.fillText(msg1 + msg1, off1, 30);

      ctx.font = "bold 13px Consolas, monospace";
      const w2 = ctx.measureText(msg2).width;
      const off2 = -((t * 58) % w2);
      ctx.fillStyle = "#00f0ff";
      ctx.fillText(msg2 + msg2, off2, 48);

      // Subtle CRT scanlines
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      for (let y = 0; y < 68; y += 4) ctx.fillRect(0, y, 240, 2);
      ctx.restore();

    } else if (anim === "OFFSET_FLOAT") {
      // Left eye blinks on face; RIGHT EYE FLOATS OFF THE HEAD IN MID-AIR ON A CRIMSON COLLAGE TETHER!
      const bSy = blinkScale(2.0, 0.0);
      ctx.fillStyle = "#0e1018";
      ctx.beginPath(); ctx.ellipse(EL[0], EL[1], 13, Math.max(1.5, 14 * bSy), 0, 0, TAU); ctx.fill();
      if (bSy > 0.35) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(EL[0] - 4.5, EL[1] - 4.5, 3.6, 0, TAU); ctx.fill();
      }
      const fx = 788 + Math.cos((t / 2.0) * TAU) * 9.0;
      const fy = 314 + Math.sin((t / 2.0) * TAU - 0.6) * 16.0;
      // Flexible crimson collage thread tethering the floating eye to the head's right edge!
      ctx.strokeStyle = "#e61c42";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(740, 326);
      ctx.quadraticCurveTo(762, (326 + fy) * 0.5 + 14, fx - 24, fy);
      ctx.stroke();
      // Floating torn-paper cutout eye with drop shadow
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.55)";
      ctx.shadowBlur = 10; ctx.shadowOffsetX = 4; ctx.shadowOffsetY = 8;
      ctx.fillStyle = "#f4efe4";
      ctx.strokeStyle = "#161412";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(fx, fy, 26, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = "#0e1018";
      ctx.beginPath(); ctx.ellipse(fx - 2, fy, 12.5, Math.max(1.5, 13.5 * blinkScale(2.0, 0.25)), 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(fx - 6, fy - 4.5, 3.5, 0, TAU); ctx.fill();

    } else if (anim === "HELLISH_EMBER") {
      // Flickering molten liquidation embers!
      const flick = 0.82 + 0.18 * Math.sin(t * 14.0) * Math.cos(t * 9.0);
      for (const [cx, cy] of [EL, ER]) {
        ctx.save();
        ctx.shadowColor = "#ff3c00";
        ctx.shadowBlur = 20 * flick;
        ctx.fillStyle = "#ff5a08";
        ctx.beginPath(); ctx.ellipse(cx, cy, 14.5 * flick, 11.5 * flick, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = "#ffd028";
        ctx.beginPath(); ctx.ellipse(cx, cy, 8.5 * flick, 6.8 * flick, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = "#fffbe6";
        ctx.beginPath(); ctx.arc(cx, cy, 3.8, 0, TAU); ctx.fill();
        ctx.restore();
      }

    } else if (anim === "CENSORED_PULSE") {
      // Subtle cyan/red redaction scanner line passing across the CENSORED // FUD bar!
      if (active) {
        const u = (t / 2.0) % 1.0;
        const sx = 528 + u * 212;
        ctx.fillStyle = "rgba(0, 240, 255, 0.28)";
        ctx.fillRect(sx, 300, 6, 54);
      }

    } else if (anim === "SCARED_TREMBLE") {
      // Nervous trembling pinpoint liquidation-panic pupils!
      const jx = active ? Math.sin(t * 42) * 3.5 : 0;
      const jy = active ? Math.cos(t * 53) * 3.0 : 0;
      for (const [cx, cy] of [EL, ER]) {
        ctx.fillStyle = "#0a0c12";
        ctx.beginPath(); ctx.arc(cx + jx, cy + jy, 7.2, 0, TAU); ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(cx + jx - 2.2, cy + jy - 2.2, 2.2, 0, TAU); ctx.fill();
      }

    } else if (anim === "CAT_SLIT") {
      // Molten gold feline irises with live dilating vertical slits!
      const slitW = 4.2 + 4.8 * (0.5 + 0.5 * Math.sin((t / 2.0) * TAU));
      const bSy = blinkScale(4.0, 0.15);
      for (const [cx, cy] of [EL, ER]) {
        ctx.save();
        ctx.shadowColor = "rgba(255, 190, 20, 0.55)";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#ffc41a";
        ctx.beginPath(); ctx.ellipse(cx, cy, 22, Math.max(2, 14.5 * bSy), 0, 0, TAU); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#0c0a08";
        ctx.beginPath(); ctx.ellipse(cx, cy, slitW, Math.max(1.5, 13.5 * bSy), 0, 0, TAU); ctx.fill();
        if (bSy > 0.4) {
          ctx.fillStyle = "rgba(255, 252, 225, 0.9)";
          ctx.beginPath(); ctx.arc(cx - 7, cy - 5, 3.2, 0, TAU); ctx.fill();
        }
        ctx.restore();
      }
    }

    ctx.restore();
  }

  /**
   * Draw Layer 4: Multi-Art-Style Mouths & Beards + subtle live FX (Gold Grillz sparkle, Red-Candle smoke!)
   */
  drawMouthLayer(ctx, mouthImg, mouthMeta, tSec, speed, active) {
    if (!mouthMeta || mouthMeta.anim === "NONE" || !mouthImg) return;
    const S = this.size;
    const anim = mouthMeta.anim || "";
    const t = active ? tSec * speed : 0;
    const TAU = Math.PI * 2;
    const pt = mouthMeta.fxPt || [705, 434];

    ctx.save();
    if (anim === "PX_MOUTH" || anim.startsWith("PX_CANDLE")) ctx.imageSmoothingEnabled = false;
    ctx.drawImage(mouthImg, 0, 0, S, S);
    ctx.restore();

    if (!active) return;

    if (anim === "MOUTH_GOLD") {
      // Subtle 4-point 24k diamond gleam dancing on the golden braids / grillz (exact 2.0s loop)
      const u = (t / 2.0) % 1.0;
      if (u < 0.40) {
        const s = Math.sin((u / 0.40) * Math.PI);
        const gx = pt[0], gy = pt[1];
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(u * 1.4);
        ctx.fillStyle = `rgba(255, 252, 224, ${(0.92 * s).toFixed(2)})`;
        ctx.shadowColor = "#ffd84a";
        ctx.shadowBlur = 12;
        const rOut = 17 * s, rIn = 3.0 * s;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI) / 4;
          const r = k % 2 === 0 ? rOut : rIn;
          if (k === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
          else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    } else if (anim === "MOUTH_SMOKE" || anim === "MOUTH_SMOKE_RED" || anim === "MOUTH_SMOKE_GREEN") {
      // Live glowing candle ember pulse + curling rising smoke wisps straight off the exact burning tip!
      const isGreen = anim === "MOUTH_SMOKE_GREEN";
      const ex = pt[0], ey = pt[1];
      ctx.save();
      const pulse = 0.72 + 0.28 * Math.sin((t / 1.0) * TAU);
      ctx.shadowColor = isGreen ? "#a6ff00" : "#ff4d12";
      ctx.shadowBlur = 18 * pulse;
      ctx.fillStyle = isGreen
        ? `rgba(195, 255, 50, ${(0.58 * pulse).toFixed(2)})`
        : `rgba(255, 148, 36, ${(0.54 * pulse).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(ex, ey, 9.5 * pulse, 0, TAU); ctx.fill();
      ctx.shadowBlur = 0;

      for (let k = 0; k < 7; k++) {
        const u = ((t / 2.0) + k / 7.0) % 1.0;
        const sx = ex + 4 + Math.sin(u * TAU * 1.5 + k * 1.1) * (9 + u * 22) + u * 28;
        const sy = ey - 8 - u * 145;
        const rad = 6.5 + u * 23;
        const alpha = (u < 0.14 ? u / 0.14 : (1.0 - u) / 0.86) * 0.34;
        ctx.fillStyle = isGreen
          ? `rgba(205, 248, 175, ${Math.max(0, alpha).toFixed(3)})`
          : `rgba(224, 228, 238, ${Math.max(0, alpha).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(sx, sy, rad, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
  }

  /**
   * Draw Layer 5: Native AI Mixed-Media Reinterpreted OG Hats + Live 60fps FX
   * (Floating 24k Gold Halo, Demon-Angel Combo, Glowing Victorian Brain Dome, Shimmering Clockwork Crown!)
   */
  drawHatLayer(ctx, hatImg, hatMeta, tSec, speed, active, extraHatImgs = null) {
    if (!hatMeta || hatMeta.anim === "NONE" || !hatImg) return;
    const S = this.size;
    const anim = hatMeta.anim || "";
    const t = active ? tSec * speed : 0;
    const TAU = Math.PI * 2;

    if (anim === "HAT_HORNS_HALO" && extraHatImgs && extraHatImgs.base && extraHatImgs.halo) {
      // Horns stay bolted rock-solid onto the 3D cube while the 24k Gold Halo hovers & shimmers independently!
      ctx.drawImage(extraHatImgs.base, 0, 0, S, S);
      ctx.save();
      const hoverY = active ? Math.sin((t / 2.0) * TAU) * 8.5 : 0;
      const pulse = active ? 0.72 + 0.28 * Math.sin((t / 1.0) * TAU) : 0.6;
      ctx.shadowColor = "rgba(255, 214, 62, 0.78)";
      ctx.shadowBlur = 18 * pulse;
      ctx.drawImage(extraHatImgs.halo, 0, hoverY, S, S);
      ctx.restore();
      return;
    }

    ctx.save();
    if (anim === "PX_HAT") ctx.imageSmoothingEnabled = false;
    if (anim === "HAT_HALO" && active) {
      const hoverY = Math.sin((t / 2.0) * TAU) * 8.5;
      const pulse = 0.72 + 0.28 * Math.sin((t / 1.0) * TAU);
      ctx.shadowColor = "rgba(255, 214, 62, 0.78)";
      ctx.shadowBlur = 18 * pulse;
      ctx.drawImage(hatImg, 0, hoverY, S, S);
    } else {
      ctx.drawImage(hatImg, 0, 0, S, S);
    }
    ctx.restore();

    if (!active) return;

    if (anim === "HAT_BRAIN_DOME") {
      // Subtle live bio-luminescent cyan tank pulse + rising micro-bubbles & electric neural spark inside the blown glass dome!
      ctx.save();
      ctx.beginPath();
      ctx.arc(522, 165, 162, Math.PI, TAU);
      ctx.closePath();
      ctx.clip();

      const pulse = 0.65 + 0.35 * Math.sin((t / 2.0) * TAU);
      const glow = ctx.createRadialGradient(522, 108, 12, 522, 108, 138);
      glow.addColorStop(0, `rgba(0, 245, 255, ${(0.22 * pulse).toFixed(3)})`);
      glow.addColorStop(0.65, `rgba(0, 210, 235, ${(0.10 * pulse).toFixed(3)})`);
      glow.addColorStop(1, "rgba(0, 210, 235, 0)");
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = glow;
      ctx.fillRect(350, 0, 350, 180);

      // Rising tiny glass tank bubbles (exact 2.0s seamless loop!)
      ctx.globalCompositeOperation = "source-over";
      for (let k = 0; k < 8; k++) {
        const u = ((t / 2.0) + k / 8.0) % 1.0;
        const bx = 428 + ((k * 31) % 190) + Math.sin(u * TAU + k) * 6;
        const by = 162 - u * 135;
        const br = 2.2 + (k % 3) * 1.4;
        const alpha = (u < 0.15 ? u / 0.15 : (1.0 - u) / 0.85) * 0.62;
        ctx.strokeStyle = `rgba(185, 252, 255, ${Math.max(0, alpha).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU); ctx.stroke();
      }
      ctx.restore();
    } else if (anim === "HAT_CLOCKWORK") {
      // Subtle twin golden gleams traveling along the intersecting antique brass astrolabe rings!
      const glints = [
        { x: 642 + Math.cos((t / 2.0) * TAU) * 42, y: 102 + Math.sin((t / 2.0) * TAU) * 32, ph: 0.0 },
        { x: 468 + Math.sin((t / 2.0) * TAU) * 28, y: 112 + Math.cos((t / 2.0) * TAU) * 18, ph: 0.5 },
      ];
      for (const gl of glints) {
        const s = Math.max(0, Math.sin(((t / 2.0 + gl.ph) % 1.0) * Math.PI));
        if (s > 0.2) {
          ctx.save();
          ctx.translate(gl.x, gl.y);
          ctx.rotate(t * 1.5);
          ctx.fillStyle = `rgba(255, 245, 198, ${(0.75 * s).toFixed(2)})`;
          ctx.shadowColor = "#ffd24c";
          ctx.shadowBlur = 10;
          const rOut = 12 * s, rIn = 2.2 * s;
          ctx.beginPath();
          for (let k = 0; k < 8; k++) {
            const a = (k * Math.PI) / 4;
            const r = k % 2 === 0 ? rOut : rIn;
            if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      }
    } else if (anim === "HAT_NECRO_WIZARD") {
      // T01 (Form-Fitted 24-deg): Pulsing electric-violet skull eyes, emerald mushrooms & dangling amethyst pendant!
      const ph = (t / 4.0) * TAU;
      const p = 0.72 + 0.28 * Math.sin(ph * 4);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      // Glowing violet skull sockets (matched to form-fitted 24-deg skull at 585, 226)
      const sg = ctx.createRadialGradient(585, 226, 4, 585, 226, 46);
      sg.addColorStop(0, `rgba(215, 115, 255, ${(0.55 * p).toFixed(3)})`);
      sg.addColorStop(0.5, `rgba(155, 35, 255, ${(0.26 * p).toFixed(3)})`);
      sg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(585, 226, 46, 0, TAU); ctx.fill();
      // Glowing emerald mushrooms on left hat face (340..430, 198)
      const mg = ctx.createRadialGradient(418, 196, 4, 418, 196, 44);
      mg.addColorStop(0, `rgba(65, 255, 130, ${(0.46 * p).toFixed(3)})`);
      mg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(418, 196, 44, 0, TAU); ctx.fill();
      // Twinkling dangling amethyst pendant off left brim (195, 456)
      const sp = 0.5 + 0.5 * Math.sin(ph * 6 + 1.1);
      ctx.strokeStyle = `rgba(245, 200, 255, ${(0.88 * sp).toFixed(3)})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(195 - 12 * sp, 456); ctx.lineTo(195 + 12 * sp, 456);
      ctx.moveTo(195, 456 - 12 * sp); ctx.lineTo(195, 456 + 12 * sp);
      ctx.stroke();
      ctx.restore();
    } else if (anim === "HAT_GOLD_TESLA_CROWN") {
      // T02 (Form-Fitted Square 24-deg): Live crackling cyan Tesla arcs snapping between twin copper coils (444,126 -> 596,130)!
      const ph = (t / 4.0) * TAU;
      const tick = Math.floor(t * 18.0);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const x0 = 444, y0 = 126, x1 = 596, y1 = 130;
      ctx.shadowColor = "#00f2ff";
      ctx.shadowBlur = 16;
      ctx.strokeStyle = "#00f4ff";
      ctx.lineWidth = 4.0;
      ctx.beginPath();
      for (let s = 0; s <= 8; s++) {
        const u = s / 8.0;
        const jit = (s === 0 || s === 8) ? 0 : Math.sin(tick * 3.7 + s * 4.9) * 16;
        const ax = x0 + (x1 - x0) * u;
        const ay = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 26 + jit;
        if (s === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
      }
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      const cp = 0.65 + 0.35 * Math.sin(ph * 4);
      const cg = ctx.createRadialGradient(488, 128, 8, 488, 128, 92);
      cg.addColorStop(0, `rgba(90, 245, 255, ${(0.34 * cp).toFixed(3)})`);
      cg.addColorStop(0.55, `rgba(215, 70, 255, ${(0.20 * cp).toFixed(3)})`);
      cg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(488, 128, 92, 0, TAU); ctx.fill();
      ctx.restore();
    } else if (anim === "HAT_PLASMA_ORB") {
      // T03: Live crackling violet-cyan plasma bolts inside the OPT A glass orb!
      const tick = Math.floor(t * 18.0);
      const cx = 532, cy = 114;
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, 88, Math.PI * 0.92, TAU + 0.08); ctx.closePath(); ctx.clip();
      ctx.globalCompositeOperation = "screen";
      for (let b = 0; b < 4; b++) {
        const ang = -Math.PI * 0.85 + (b / 3) * (Math.PI * 0.72) + Math.sin(tick * 0.7 + b * 2.1) * 0.25;
        const ex = cx + Math.cos(ang) * 86;
        const ey = cy + Math.sin(ang) * 84;
        ctx.shadowColor = b % 2 === 0 ? "#00f2ff" : "#cc38ff";
        ctx.shadowBlur = 12;
        ctx.strokeStyle = b % 2 === 0 ? "#44f6ff" : "#e268ff";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        for (let s = 0; s <= 6; s++) {
          const u = s / 6.0;
          const j = (s === 0 || s === 6) ? 0 : Math.sin(tick * 4.3 + s * 3.9 + b * 2.7) * 11;
          const px = cx + (ex - cx) * u - Math.sin(ang) * j;
          const py = cy + (ey - cy) * u + Math.cos(ang) * j;
          if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.2; ctx.stroke();
      }
      ctx.restore();
    } else if (anim === "HAT_MINER_HELMET") {
      // T05: Volumetric sweeping warm-gold crypto miner headlamp searchlight beam!
      const ph = (t / 4.0) * TAU;
      const sway = Math.sin(ph * 2) * 0.08;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.translate(612, 128);
      ctx.rotate(-0.12 + sway);
      const bg = ctx.createLinearGradient(0, 0, 320, 0);
      bg.addColorStop(0, "rgba(255, 245, 190, 0.72)");
      bg.addColorStop(0.45, "rgba(255, 215, 95, 0.24)");
      bg.addColorStop(1, "rgba(255, 215, 95, 0)");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(0, -14); ctx.lineTo(320, -92); ctx.lineTo(320, 92); ctx.lineTo(0, 14);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  /**
   * LAYER 6 — BACK ARTIFACTS (K01–K04): Drawn BEHIND torso & head, riding `pose.torso` FK!
   * Breaks the rectangular silhouette with giant staffs, rotating brass astrolabes, tentacles & plasma katanas.
   */
  drawBackLayer(ctx, backImg, backMeta, pose, tSec, speed, active, backExtraImgs = null) {
    if (!backMeta || backMeta.anim === "NONE") return;
    const S = this.size;
    const anim = backMeta.anim || "";
    const t = active ? tSec * speed : 0;
    const TAU = Math.PI * 2;
    const ph = (t / 4.0) * TAU;

    ctx.save();
    if (pose) {
      ctx.translate(pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy);
      ctx.rotate(pose.torso.rot);
      ctx.scale(pose.torso.sx, pose.torso.sy);
      ctx.translate(-pose.wp[0], -pose.wp[1]);
    }

    if (anim === "BACK_ASTROLABE") {
      // K02: Giant Celestial Brass Astrolabe Halo rotating LIVE at 60fps in MATHEMATICALLY EXACT 24-DEG Camera3D PERSPECTIVE!
      const spinImg = backExtraImgs && backExtraImgs.spinImg;
      const quad = backMeta.quad;
      const cx = 505, cy = 345;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const p = 0.72 + 0.28 * Math.sin(ph * 2);
      const hg = ctx.createRadialGradient(cx, cy, 110, cx, cy, 360);
      hg.addColorStop(0, `rgba(255, 212, 95, ${(0.26 * p).toFixed(3)})`);
      hg.addColorStop(0.65, `rgba(255, 165, 35, ${(0.11 * p).toFixed(3)})`);
      hg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.arc(cx, cy, 360, 0, TAU); ctx.fill();
      ctx.restore();

      if (spinImg && quad) {
        // Rotate flat circular astrolabe onto offscreen buffer -> projectively warp onto true 24-deg Camera3D `quad`!
        if (!this.astrolabeCanvas) {
          this.astrolabeCanvas = document.createElement("canvas");
          this.astrolabeCanvas.width = 512;
          this.astrolabeCanvas.height = 512;
          this.astrolabeCtx = this.astrolabeCanvas.getContext("2d");
        }
        const actx = this.astrolabeCtx;
        actx.clearRect(0, 0, 512, 512);
        actx.save();
        actx.translate(256, 256);
        actx.rotate(active ? ph * 0.25 : 0);
        actx.drawImage(spinImg, -256, -256, 512, 512);
        actx.restore();
        this.drawImageProjectiveQuad(ctx, this.astrolabeCanvas, quad, 8);
      } else if (backImg) {
        ctx.drawImage(backImg, 0, 0, S, S);
      }
    } else if (anim === "BACK_AMETHYST_STAFF") {
      // K01: Form-fitted 24-deg receding Amethyst Necro-Staff + subtle volumetric violet crystal aura!
      if (active) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const tx = 875, ty = 175;
        const p = 0.75 + 0.25 * Math.sin(ph * 4);
        const ag = ctx.createRadialGradient(tx, ty, 16, tx, ty, 145);
        ag.addColorStop(0, `rgba(235, 160, 255, ${(0.52 * p).toFixed(3)})`);
        ag.addColorStop(0.45, `rgba(175, 42, 255, ${(0.30 * p).toFixed(3)})`);
        ag.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = ag;
        ctx.beginPath(); ctx.arc(tx, ty, 145, 0, TAU); ctx.fill();
        ctx.restore();
      }
      if (backImg) ctx.drawImage(backImg, 0, 0, S, S);
    } else if (anim === "BACK_TENTACLES") {
      // K03: Twin Abyssal Iridescent Octopus Tentacles with gentle organic sinuous breathing sway!
      if (backImg) {
        ctx.save();
        const sway = active ? Math.sin(ph * 2) * 0.022 : 0;
        ctx.translate(512, 620);
        ctx.rotate(sway);
        ctx.scale(1.0 + (active ? Math.sin(ph * 2 - 0.5) * 0.018 : 0), 1.0);
        ctx.drawImage(backImg, -512, -620, S, S);
        ctx.restore();
      }
    } else if (anim === "BACK_PLASMA_KATANA") {
      // K04: Cyber-Baroque Plasma Katana + blazing electric-cyan energy edge aura & drifting golden sparks!
      if (backImg) ctx.drawImage(backImg, 0, 0, S, S);
      if (active) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const p = 0.72 + 0.28 * Math.sin(ph * 6);
        const kg = ctx.createRadialGradient(880, 280, 12, 880, 280, 145);
        kg.addColorStop(0, `rgba(110, 250, 255, ${(0.38 * p).toFixed(3)})`);
        kg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = kg;
        ctx.beginPath(); ctx.arc(880, 280, 145, 0, TAU); ctx.fill();
        for (let k = 0; k < 6; k++) {
          const u = ((t / 2.0) + k / 6.0) % 1.0;
          const sx = 945 - u * 160 + Math.sin(u * TAU + k) * 14;
          const sy = 165 + u * 290 - u * 35;
          ctx.globalAlpha = Math.sin(u * Math.PI) * 0.92;
          ctx.fillStyle = k % 2 === 0 ? "#9cfcff" : "#ffe078";
          ctx.beginPath(); ctx.arc(sx, sy, 2.8, 0, TAU); ctx.fill();
        }
        ctx.restore();
      }
    } else if (backImg) {
      ctx.drawImage(backImg, 0, 0, S, S);
    }
    ctx.restore();
  }

  /**
   * LAYER 7 — SHOULDERS & COLLAR GEAR (G01–G03): Split cleanly by FK bone (`armL`, `armR`, `torso`)!
   * Includes billowing cursed purple smoke on Left Pauldron & live dripping neon acid slime on Right Pauldron!
   */
  drawGearArmL(ctx, gearImgs, gearMeta, tSec, speed, active) {
    if (!gearMeta || !gearImgs || !gearImgs.armL) return;
    const S = this.size;
    const t = active ? tSec * speed : 0;
    const TAU = Math.PI * 2;
    const ph = (t / 4.0) * TAU;

    // Billowing cursed purple-magenta shoulder smoke curling UPWARD from behind spiked left pauldron!
    if (active && (gearMeta.anim === "GEAR_NECRO_PAULDRONS" || gearMeta.anim === "GEAR_FULL_WARLORD")) {
      ctx.save();
      for (let k = 0; k < 7; k++) {
        const u = ((t / 2.6) + k / 7.0) % 1.0;
        const sx = 148 - u * 54 + Math.sin(u * TAU * 1.4 + k * 1.3 + ph) * (18 + u * 24);
        const sy = 558 - u * 270;
        const rad = 22 + u * 44;
        const al = (u < 0.16 ? u / 0.16 : (1 - u) / 0.84) * 0.44;
        const g = ctx.createRadialGradient(sx, sy, 3, sx, sy, rad);
        g.addColorStop(0, `rgba(218, 108, 255, ${(al * 1.15).toFixed(3)})`);
        g.addColorStop(0.55, `rgba(142, 34, 215, ${(al * 0.72).toFixed(3)})`);
        g.addColorStop(1, "rgba(80, 10, 150, 0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(sx, sy, rad, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    ctx.drawImage(gearImgs.armL, 0, 0, S, S);
  }

  drawGearArmR(ctx, gearImgs, gearMeta, tSec, speed, active) {
    if (!gearMeta || !gearImgs || !gearImgs.armR) return;
    const S = this.size;
    const t = active ? tSec * speed : 0;
    const TAU = Math.PI * 2;

    ctx.drawImage(gearImgs.armR, 0, 0, S, S);

    // Live dripping neon toxic acid-green slime beads falling from form-fitted right pauldron ooze tips!
    if (active && (gearMeta.anim === "GEAR_NECRO_PAULDRONS" || gearMeta.anim === "GEAR_FULL_WARLORD")) {
      ctx.save();
      const drips = [[822, 760, 0.0], [866, 725, 0.37], [886, 745, 0.71]];
      drips.forEach(([dx, dy, off], idx) => {
        const u = ((t / 2.0) + off) % 1.0;
        const y = dy + u * u * 135;
        const al = u < 0.1 ? u / 0.1 : (u > 0.82 ? (1 - u) / 0.18 : 1.0);
        const r = 6.2 * (1 - u * 0.35);
        ctx.globalAlpha = Math.max(0, al * 0.94);
        ctx.shadowColor = "#88ff18";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#8cff1c";
        ctx.beginPath(); ctx.ellipse(dx, y, r * 0.78, r * 1.35, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = "#e8ffaa";
        ctx.beginPath(); ctx.arc(dx - r * 0.22, y - r * 0.32, r * 0.28, 0, TAU); ctx.fill();

        // Rising toxic green spore bubbles near right pauldron!
        const bu = ((t / 2.4) + idx * 0.33) % 1.0;
        const bx = dx + 18 + Math.sin(bu * TAU + idx) * 16;
        const by = dy - 10 - bu * 95;
        ctx.globalAlpha = Math.sin(bu * Math.PI) * 0.78;
        ctx.strokeStyle = "#b8ff44";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, 4 + idx * 1.4, 0, TAU); ctx.stroke();
      });
      ctx.restore();
    }
  }

  drawGearTorso(ctx, gearImgs, gearMeta, tSec, speed, active) {
    if (!gearMeta || !gearImgs || !gearImgs.torso) return;
    const S = this.size;
    ctx.drawImage(gearImgs.torso, 0, 0, S, S);
    if (active) {
      // Travelling golden star glint over the central antique gold Bitcoin-Skull medallion!
      const u = ((tSec * speed) / 2.0) % 1.0;
      if (u < 0.38) {
        const s = Math.sin((u / 0.38) * Math.PI);
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.translate(556, 616);
        ctx.rotate(tSec * 2.0);
        ctx.strokeStyle = `rgba(255, 244, 185, ${(0.92 * s).toFixed(3)})`;
        ctx.shadowColor = "#ffca3a";
        ctx.shadowBlur = 14;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-22 * s, 0); ctx.lineTo(22 * s, 0);
        ctx.moveTo(0, -22 * s); ctx.lineTo(0, 22 * s);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  /**
   * LAYER 8A — CINEMATIC VOLUMETRIC 3D PERSPECTIVE EYE-ENERGY WISPS (Rides `pose.head` FK!)
   * Soft layered drifting plasma smoke plumes & luminous embers receding naturally along the 24-deg head plane
   * (foreground left eye larger & sweeping further left; background right eye foreshortened receding back-right — ZERO flat 2D squiggles!)
   */
  drawAuraHeadTrails(ctx, auraMeta, tSec, speed, active) {
    if (!auraMeta || auraMeta.anim === "NONE") return;
    const anim = auraMeta.anim || "";
    const t = active ? tSec * speed : 0.35;
    const TAU = Math.PI * 2;
    const ph = (t / 4.0) * TAU;

    const pal = anim === "AURA_NECRO_FLAMES"
      ? { out: [148, 28, 245], mid: [220, 95, 255], core: "#fff0ff" }
      : (anim === "AURA_SOLAR_TRAILS"
        ? { out: [255, 130, 20], mid: [255, 220, 90], core: "#fffce0" }
        : { out: [0, 198, 255], mid: [208, 72, 255], core: "#e8ffff" });

    // Volumetric wispy ember-smoke plumes emitting from exact 3D eye sockets with 24-deg foreshortening!
    const drawVolumetricPlume = (x0, y0, dirX, scale3D, seed) => {
      ctx.save();
      for (let k = 0; k < 10; k++) {
        const u = ((t / 1.8) + k / 10.0 + seed * 0.17) % 1.0;
        const reach = (18 + u * 165) * scale3D;
        const driftY = -Math.pow(u, 1.25) * (76 * scale3D) + Math.sin(u * TAU * 1.5 - ph * 2.0 + k + seed) * (14 * u * scale3D);
        const px = x0 + dirX * reach;
        const py = y0 + driftY;
        const rad = (14 + u * 26) * scale3D;
        const fade = u < 0.12 ? u / 0.12 : Math.pow(1.0 - u, 1.35);
        const g = ctx.createRadialGradient(px, py, 1, px, py, rad);
        g.addColorStop(0, `rgba(${pal.mid[0]}, ${pal.mid[1]}, ${pal.mid[2]}, ${(0.52 * fade).toFixed(3)})`);
        g.addColorStop(0.52, `rgba(${pal.out[0]}, ${pal.out[1]}, ${pal.out[2]}, ${(0.30 * fade).toFixed(3)})`);
        g.addColorStop(1, `rgba(${pal.out[0]}, ${pal.out[1]}, ${pal.out[2]}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(px, py, rad, 0, TAU); ctx.fill();
      }
      // Crisp floating glowing energy sparks receding along the 24-deg plane!
      for (let e = 0; e < 7; e++) {
        const eu = ((t / 1.5) + e / 7.0 + seed * 0.23) % 1.0;
        const ex = x0 + dirX * (22 + eu * 190) * scale3D;
        const ey = y0 - eu * 92 * scale3D + Math.sin(eu * TAU * 2.0 + e) * 18 * scale3D;
        ctx.globalAlpha = Math.sin(eu * Math.PI) * 0.92;
        ctx.fillStyle = e % 2 === 0 ? pal.core : `rgb(${pal.mid[0]},${pal.mid[1]},${pal.mid[2]})`;
        ctx.beginPath(); ctx.arc(ex, ey, (2.6 * scale3D) * (1 - eu * 0.45), 0, TAU); ctx.fill();
      }
      ctx.restore();
    };

    // Foreground Left Eye (1.0x scale sweeping out-left); Foreshortened Back-Right Eye (0.76x scale receding back-right!)
    drawVolumetricPlume(472, 348, -1.0, 1.0, 0.5);
    drawVolumetricPlume(654, 350, 1.0, 0.76, 2.1);
  }

  /**
   * LAYER 8B — FLOATING SURREAL FAMILIARS & ORBITING ZERO-G RELICS (Independent orbital physics!)
   */
  drawAuraForeground(ctx, auraMeta, auraImgs, tSec, speed, active) {
    if (!auraMeta || auraMeta.anim === "NONE") return;
    const anim = auraMeta.anim || "";
    const t = active ? tSec * speed : 0.35;
    const TAU = Math.PI * 2;
    const ph = (t / 4.0) * TAU;

    if (anim === "AURA_NECRO_FLAMES") {
      // Hovering Winged Skeleton-Bat Familiar balanced cleanly in open upper-left sky opposite diagonal staff!
      const fx = 162 + Math.cos(ph * 2) * 16;
      const fy = 286 + Math.sin(ph * 2) * 20;
      const flap = 1.0 + Math.sin(ph * 8) * 0.08;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      // Swirling purple familiar trail behind bat
      const tg = ctx.createRadialGradient(fx, fy, 8, fx, fy, 92);
      tg.addColorStop(0, "rgba(215, 95, 255, 0.48)");
      tg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = tg;
      ctx.beginPath(); ctx.arc(fx, fy, 92, 0, TAU); ctx.fill();
      ctx.restore();

      if (auraImgs && auraImgs.familiar) {
        const im = auraImgs.familiar;
        const w = 202, h = Math.round(w * (im.height / im.width));
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(Math.sin(ph * 2) * 0.10);
        ctx.scale(-flap, 1.0 / Math.sqrt(flap));
        ctx.drawImage(im, -w * 0.5, -h * 0.5, w, h);
        ctx.restore();
      }

      // Floating glowing neon-green & violet cursed bubbles drifting upward across open edges!
      ctx.save();
      const bubs = [
        [118, 290, 11, "#98ff38", 0.0], [88, 430, 8, "#d455ff", 0.28],
        [192, 210, 7, "#98ff38", 0.55], [935, 320, 9, "#d455ff", 0.18],
        [956, 635, 8, "#98ff38", 0.68], [134, 710, 6, "#d455ff", 0.82],
      ];
      bubs.forEach(([bx, by, r, col, off]) => {
        const u = ((t / 3.0) + off) % 1.0;
        const y = by - u * 90;
        const x = bx + Math.sin(u * TAU + off * 6) * 14;
        ctx.globalAlpha = Math.sin(u * Math.PI) * 0.88;
        ctx.fillStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.28, 0, TAU); ctx.fill();
      });
      ctx.restore();

    } else if (anim === "AURA_SOLAR_TRAILS") {
      // Orbiting antique golden celestial spheres & drifting gold-leaf sparkles!
      ctx.save();
      const orbs = [
        [152, 310, 18, 0.0], [895, 290, 15, 1.8],
        [140, 560, 13, 3.2], [905, 555, 17, 4.9],
      ];
      orbs.forEach(([ox, oy, r, off]) => {
        const x = ox + Math.cos(ph * 2 + off) * 14;
        const y = oy + Math.sin(ph * 2 + off) * 18;
        const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 2, x, y, r);
        g.addColorStop(0, "#fff8d6");
        g.addColorStop(0.45, "#e6b43c");
        g.addColorStop(1, "#5c3808");
        ctx.shadowColor = "#ffca44";
        ctx.shadowBlur = 16;
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      });
      ctx.restore();

    } else if (anim === "AURA_ABYSSAL_PLASMA") {
      // Hovering Bioluminescent Deep-Sea Jellyfish Familiar drifting gracefully beside the head!
      const jx = 892 + Math.cos(ph * 2) * 16;
      const jy = 368 + Math.sin(ph * 2) * 24;
      const pulse = 1.0 + Math.sin(ph * 4) * 0.07;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const jg = ctx.createRadialGradient(jx, jy, 10, jx, jy, 105);
      jg.addColorStop(0, "rgba(0, 245, 255, 0.45)");
      jg.addColorStop(0.55, "rgba(215, 45, 255, 0.24)");
      jg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = jg;
      ctx.beginPath(); ctx.arc(jx, jy, 105, 0, TAU); ctx.fill();
      ctx.restore();

      if (auraImgs && auraImgs.familiar) {
        const im = auraImgs.familiar;
        const w = 175, h = Math.round(w * (im.height / im.width));
        ctx.save();
        ctx.translate(jx, jy);
        ctx.rotate(Math.sin(ph * 2 - 0.5) * 0.12);
        ctx.scale(pulse, 1.0 / pulse);
        ctx.drawImage(im, -w * 0.5, -h * 0.5, w, h);
        ctx.restore();
      }
    }
  }

  /**
   * Draw Layer 3C-FX: Bespoke 60FPS Live Body/Torso Motion FX (B13–B18+)
   * Runs inside the waist-pivot torso transform right on top of `torso` so all shimmer,
   * sunbeams, ticking watchmaker dial, sea bubbles, neon flicker, and firefly spores stay
   * 100% locked to breathing/sway and naturally occluded by foreground `armL` & `head`!
   */
  drawBodyFxLayer(ctx, bodyMeta, tSec, speed, active, bodyFxImgs = null) {
    if (!bodyMeta || !bodyMeta.anim || bodyMeta.anim === "NONE") return;
    const S = this.size;
    const anim = bodyMeta.anim;
    const fx = bodyMeta.fx || {};
    const imgs = bodyFxImgs || {};
    const t = active ? tSec * speed : 0.35;
    const TAU = Math.PI * 2;

    if (anim === "BODY_GOLD_SHIMMER") {
      // B13: Travelling 24k gold bullion sheen beam strictly across gold piping & bezel + diamond sparkles!
      const gm = imgs.goldMask;
      if (gm) {
        const fctx = this.headFxCtx;
        fctx.clearRect(220, 515, 595, 515);
        fctx.save();
        fctx.drawImage(gm, 0, 0, S, S);
        fctx.globalCompositeOperation = "source-in";
        const u = (t / 4.0) % 1.0;
        const sx = 160 + u * 780;
        const grad = fctx.createLinearGradient(sx - 110, 520, sx + 110, 680);
        grad.addColorStop(0, "rgba(255, 232, 140, 0.12)");
        grad.addColorStop(0.45, "rgba(255, 245, 190, 0.92)");
        grad.addColorStop(0.55, "rgba(255, 255, 238, 1.0)");
        grad.addColorStop(1, "rgba(255, 232, 140, 0.12)");
        fctx.fillStyle = grad;
        fctx.fillRect(220, 515, 595, 515);
        fctx.globalCompositeOperation = "source-over";
        fctx.restore();

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.68;
        ctx.drawImage(this.headFxCanvas, 220, 515, 595, 515, 220, 515, 595, 515);
        ctx.restore();
      }
      // 4 warm 24k diamond glints sparkling along the gold bullion piping & bezel
      const pts = [[314, 548], [662, 606], [478, 814], [792, 690]];
      pts.forEach(([gx, gy], idx) => {
        const s = Math.max(0, Math.sin((((t / 2.0) + idx * 0.25) % 1.0) * TAU - 1.1));
        if (s > 0.18) {
          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(t * 1.4 + idx);
          ctx.shadowColor = "#ffd962";
          ctx.shadowBlur = 11;
          ctx.fillStyle = `rgba(255, 252, 220, ${(0.92 * s).toFixed(3)})`;
          const rOut = 13 * s, rIn = 2.2 * s;
          ctx.beginPath();
          for (let j = 0; j < 8; j++) {
            const a = (j * Math.PI) / 4;
            const r = j % 2 === 0 ? rOut : rIn;
            if (j === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });

    } else if (anim === "BODY_STAINED_GLASS") {
      // B14: Sweeping diagonal cathedral sunbeam shafts lighting up ONLY colored glass panels (lead stays pitch-black!)
      const gm = imgs.glassMask;
      if (gm) {
        const fctx = this.headFxCtx;
        fctx.clearRect(220, 515, 595, 515);
        fctx.save();
        fctx.drawImage(gm, 0, 0, S, S);
        fctx.globalCompositeOperation = "source-in";
        const u = (t / 4.0) % 1.0;
        const base = 0.22 + 0.14 * Math.sin(u * TAU);
        fctx.fillStyle = `rgba(255, 232, 180, ${base.toFixed(3)})`;
        fctx.fillRect(220, 515, 595, 515);
        for (let b = 0; b < 2; b++) {
          const bu = (u + b * 0.5) % 1.0;
          const sx = 120 + bu * 860;
          const grad = fctx.createLinearGradient(sx - 120, 520, sx + 120, 660);
          grad.addColorStop(0, "rgba(255, 244, 210, 0)");
          grad.addColorStop(0.45, "rgba(255, 240, 190, 0.80)");
          grad.addColorStop(0.55, "rgba(255, 255, 245, 0.96)");
          grad.addColorStop(1, "rgba(255, 244, 210, 0)");
          fctx.fillStyle = grad;
          fctx.beginPath();
          fctx.moveTo(sx - 150, 515);
          fctx.lineTo(sx + 150, 515);
          fctx.lineTo(sx - 20, 1040);
          fctx.lineTo(sx - 320, 1040);
          fctx.closePath();
          fctx.fill();
        }
        fctx.globalCompositeOperation = "source-over";
        fctx.restore();

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.58;
        ctx.drawImage(this.headFxCanvas, 220, 515, 595, 515, 220, 515, 595, 515);
        ctx.restore();
      }

    } else if (anim === "BODY_CLOCKWORK_VALVE") {
      // B15: Live ticking antique brass pressure-gauge needle & micro-gear inside lower-left porcelain dial!
      const [dcx, dcy, dr] = fx.dial || [410.2, 885.6, 38.9];
      ctx.save();
      ctx.beginPath();
      ctx.arc(dcx, dcy, dr * 0.92, 0, TAU);
      ctx.clip();

      // Subtle ivory-gold radial tick marks around dark antique dial
      for (let k = 0; k < 12; k++) {
        const ang = (k / 12) * TAU - Math.PI / 2;
        const r0 = dr * (k % 3 === 0 ? 0.62 : 0.72);
        const r1 = dr * 0.86;
        ctx.strokeStyle = k % 3 === 0 ? "rgba(246, 212, 128, 0.88)" : "rgba(220, 192, 130, 0.52)";
        ctx.lineWidth = k % 3 === 0 ? 2.2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(dcx + Math.cos(ang) * r0, dcy + Math.sin(ang) * r0);
        ctx.lineTo(dcx + Math.cos(ang) * r1, dcy + Math.sin(ang) * r1);
        ctx.stroke();
      }

      // Miniature spinning antique brass gear behind needle
      const ph = (t / 4.0) * TAU;
      ctx.save();
      ctx.translate(dcx, dcy);
      ctx.rotate(-ph * 2.0);
      ctx.fillStyle = "rgba(195, 145, 55, 0.65)";
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a0 = (i / 10) * TAU;
        const a1 = a0 + 0.25;
        const ro = dr * 0.42, ri = dr * 0.30;
        if (i === 0) ctx.moveTo(Math.cos(a0) * ri, Math.sin(a0) * ri);
        else ctx.lineTo(Math.cos(a0) * ri, Math.sin(a0) * ri);
        ctx.lineTo(Math.cos(a0 + 0.08) * ro, Math.sin(a0 + 0.08) * ro);
        ctx.lineTo(Math.cos(a1) * ro, Math.sin(a1) * ro);
        ctx.lineTo(Math.cos(a1 + 0.08) * ri, Math.sin(a1 + 0.08) * ri);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Live swinging & micro-ticking antique brass/crimson pressure needle!
      const needleAng = -2.1 + 1.85 * (0.5 + 0.5 * Math.sin((t / 2.0) * TAU)) + Math.sin((t / 4.0) * TAU * 16.0) * 0.04;
      ctx.save();
      ctx.translate(dcx, dcy);
      ctx.rotate(needleAng);
      ctx.shadowColor = "rgba(0,0,0,0.75)";
      ctx.shadowBlur = 4;
      ctx.fillStyle = "#f7d478";
      ctx.beginPath();
      ctx.moveTo(-dr * 0.22, -2.2);
      ctx.lineTo(dr * 0.78, 0);
      ctx.lineTo(-dr * 0.22, 2.2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#d41e3a";
      ctx.beginPath();
      ctx.arc(0, 0, 5.2, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#ffe8a3";
      ctx.beginPath();
      ctx.arc(-1.2, -1.2, 2.0, 0, TAU);
      ctx.fill();
      ctx.restore();

      // Soft curved glass watch-crystal gleam
      const glGrad = ctx.createLinearGradient(dcx - dr, dcy - dr, dcx + dr * 0.4, dcy + dr * 0.3);
      glGrad.addColorStop(0, "rgba(255,255,255,0.28)");
      glGrad.addColorStop(0.45, "rgba(255,255,255,0.06)");
      glGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glGrad;
      ctx.beginPath();
      ctx.arc(dcx, dcy, dr * 0.90, 0, TAU);
      ctx.fill();
      ctx.restore();

    } else if (anim === "BODY_DEEP_SEA_BUBBLES") {
      // B16: Shimmering underwater turquoise caustics across weathered brass hull + 12 rising ocean air bubbles!
      ctx.save();
      // Clip to front torso face (excluding hollow chest portal!)
      ctx.beginPath();
      ctx.moveTo(314, 541); ctx.lineTo(798, 532); ctx.lineTo(798, 1024); ctx.lineTo(314, 1024); ctx.closePath();
      ctx.moveTo(480, 610); ctx.lineTo(480, 813); ctx.lineTo(659, 797); ctx.lineTo(659, 604); ctx.closePath();
      ctx.clip("evenodd");

      const ph = (t / 4.0) * TAU;
      ctx.globalCompositeOperation = "screen";
      for (let k = 0; k < 5; k++) {
        const cx = 360 + ((k * 108) % 410) + Math.sin(ph + k * 1.4) * 38;
        const cy = 570 + k * 95 + Math.cos(ph * 2 + k) * 20;
        const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 95);
        grad.addColorStop(0, "rgba(80, 245, 240, 0.22)");
        grad.addColorStop(0.6, "rgba(20, 195, 215, 0.08)");
        grad.addColorStop(1, "rgba(0, 160, 190, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 95, 36, Math.sin(ph + k) * 0.3, 0, TAU);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      // 12 glistening ocean bubbles rising upward from the coral & rivets
      for (let k = 0; k < 12; k++) {
        const bu = ((t / 4.0) + k / 12.0) % 1.0;
        const bx = 342 + ((k * 67) % 430) + Math.sin(bu * TAU * 2.0 + k * 1.3) * 14;
        const by = 1015 - bu * 465;
        const br = 2.8 + (k % 4) * 1.6;
        const alpha = (bu < 0.12 ? bu / 0.12 : (bu > 0.86 ? (1.0 - bu) / 0.14 : 1.0)) * 0.82;
        ctx.fillStyle = `rgba(170, 248, 255, ${(alpha * 0.22).toFixed(3)})`;
        ctx.strokeStyle = `rgba(210, 255, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU); ctx.fill(); ctx.stroke();
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(bx - br * 0.32, by - br * 0.32, br * 0.28, 0, TAU); ctx.fill();
      }
      ctx.restore();

    } else if (anim === "BODY_NEON_FLICKER") {
      // B17: Authentic neon gas-tube hum + brief realistic electric starter flicker + neon rain streaks on wet steel!
      const nm = imgs.neonMask;
      const u = (t / 4.0) % 1.0;
      let flicker = 0.72 + 0.16 * Math.sin((t / 2.0) * TAU * 2.0);
      // Realistic brief electric starter stutter around u in [0.76..0.85]
      if (u > 0.76 && u < 0.785) flicker = 0.12;
      else if (u > 0.80 && u < 0.82) flicker = 0.22;
      else if (u > 0.82 && u < 0.86) flicker = 1.08;

      if (nm) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = Math.max(0.08, Math.min(1.0, flicker * 0.78));
        ctx.drawImage(nm, 0, 0, S, S);
        ctx.restore();
      }
      // 14 glistening neon-tinted rain streaks sliding down wet corrugated dark steel
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(314, 541); ctx.lineTo(798, 532); ctx.lineTo(798, 1024); ctx.lineTo(314, 1024); ctx.closePath();
      ctx.moveTo(480, 610); ctx.lineTo(480, 813); ctx.lineTo(659, 797); ctx.lineTo(659, 604); ctx.closePath();
      ctx.clip("evenodd");
      for (let k = 0; k < 14; k++) {
        const ru = ((t / 2.0) + (k * 0.137)) % 1.0;
        const rx = 330 + ((k * 73) % 455);
        const ry = 535 + ru * 510;
        const len = 18 + (k % 3) * 14;
        const isPink = k % 2 === 0;
        const col = isPink ? "255, 120, 225" : "110, 245, 255";
        const g = ctx.createLinearGradient(rx, ry - len, rx, ry);
        g.addColorStop(0, `rgba(${col}, 0)`);
        g.addColorStop(1, `rgba(${col}, 0.58)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(rx, ry - len); ctx.lineTo(rx, ry); ctx.stroke();
      }
      ctx.restore();

    } else if (anim === "BODY_FIREFLY_SPORES") {
      // B18: Breathing cyan-chartreuse bioluminescent mushroom glow + 14 floating golden-teal firefly spores!
      const sm = imgs.shroomMask;
      const pulse = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin((t / 4.0) * TAU));
      if (sm) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = pulse * 0.85;
        ctx.drawImage(sm, 0, 0, S, S);
        ctx.restore();
      }
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(314, 541); ctx.lineTo(798, 532); ctx.lineTo(798, 1024); ctx.lineTo(314, 1024); ctx.closePath();
      ctx.moveTo(480, 610); ctx.lineTo(480, 813); ctx.lineTo(659, 797); ctx.lineTo(659, 604); ctx.closePath();
      ctx.clip("evenodd");
      for (let k = 0; k < 14; k++) {
        const fu = ((t / 4.0) + k / 14.0) % 1.0;
        const fxP = 340 + ((k * 61) % 435) + Math.sin(fu * TAU * 1.5 + k * 1.7) * 20;
        const fyP = 1005 - fu * 455;
        const tw = 0.5 + 0.5 * Math.sin((t / 1.0) * TAU + k * 1.9);
        const alpha = (fu < 0.14 ? fu / 0.14 : (fu > 0.84 ? (1.0 - fu) / 0.16 : 1.0)) * (0.45 + 0.55 * tw);
        const rad = 2.2 + (k % 3) * 1.2;
        ctx.shadowColor = k % 3 === 0 ? "#ffe866" : "#4cffc8";
        ctx.shadowBlur = 10;
        ctx.fillStyle = k % 3 === 0
          ? `rgba(255, 246, 165, ${alpha.toFixed(3)})`
          : `rgba(140, 255, 220, ${alpha.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(fxP, fyP, rad, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
  }

  /**
   * Draw Layer 4B: Bespoke 60FPS Native Motion Head Effects (H21–H26+)
   * Runs inside the neck-pivot transform so every live effect tracks head bob/tilt in 100% lockstep!
   */
  drawHeadLayer(ctx, headImg, headMeta, tSec, speed, active, headFxImgs = null) {
    const S = this.size;
    if (headImg) {
      ctx.drawImage(headImg, 0, 0, S, S);
    }
    if (!headMeta || !headMeta.anim || headMeta.anim === "NONE") return;

    const anim = headMeta.anim;
    const fx = headMeta.fx || {};
    const imgs = headFxImgs || {};
    const t = active ? tSec * speed : 0.35;
    const TAU = Math.PI * 2;

    if (anim === "HEAD_AQUARIUM_KOI") {
      // H21: Live swimming calico koi + rising translucent bubbles + underwater caustics clipped strictly inside broken glass corner!
      const wm = imgs.waterMask;
      const koi = imgs.koiSprite;
      const gs = imgs.glassSpec;
      const box = fx.waterBox || [575, 168, 715, 328];
      const [wx0, wy0, wx1, wy1] = box;
      const wcx = (wx0 + wx1) * 0.5;
      const wcy = (wy0 + wy1) * 0.5;

      if (wm) {
        const fctx = this.headFxCtx;
        fctx.clearRect(wx0 - 20, wy0 - 20, (wx1 - wx0) + 40, (wy1 - wy0) + 40);
        fctx.save();

        // 1. Shimmering underwater caustic light waves
        const ph = (t / 4.0) * TAU;
        for (let k = 0; k < 4; k++) {
          const cx = wcx + Math.sin(ph + k * 1.65) * 34;
          const cy = wy0 + 18 + k * 28 + Math.cos(ph * 2 + k) * 9;
          const grad = fctx.createRadialGradient(cx, cy, 4, cx, cy, 44);
          grad.addColorStop(0, "rgba(130, 255, 255, 0.28)");
          grad.addColorStop(0.6, "rgba(25, 215, 235, 0.12)");
          grad.addColorStop(1, "rgba(0, 180, 210, 0)");
          fctx.fillStyle = grad;
          fctx.beginPath();
          fctx.ellipse(cx, cy, 46, 20, Math.sin(ph + k) * 0.25, 0, TAU);
          fctx.fill();
        }

        // 2. Real animated swimming calico koi tracing a graceful seamless 4.0s figure-8 inside the glass tank!
        if (koi) {
          const u = (t / 4.0) * TAU;
          const fxPos = wcx + Math.sin(u) * 34.0;
          const fyPos = wcy + 2.0 + Math.sin(u * 2.0) * 18.0;
          const vx = Math.cos(u) * 34.0;
          const vy = Math.cos(u * 2.0) * 36.0;
          const facingLeft = vx < 0;
          const pitch = Math.atan2(vy, Math.abs(vx) + 18.0) * 0.36;
          const tailWag = Math.sin(t * 11.5) * 0.075;

          fctx.save();
          fctx.translate(fxPos, fyPos);
          fctx.rotate((facingLeft ? -pitch : pitch) + tailWag);
          if (facingLeft) fctx.scale(-1, 1);
          // Subtle live fish body swim stretch
          const wagSx = 1.0 + Math.sin(t * 11.5) * 0.035;
          const fw = 76 * wagSx;
          const fh = (fw * koi.height) / Math.max(1, koi.width);
          // Soft underwater turquoise shadow beneath koi
          fctx.shadowColor = "rgba(0, 48, 64, 0.55)";
          fctx.shadowBlur = 7;
          fctx.shadowOffsetY = 4;
          fctx.drawImage(koi, -fw * 0.5, -fh * 0.5, fw, fh);
          fctx.restore();
        }

        // 3. 7 rising crystalline air bubbles drifting up from the sunken shells!
        for (let k = 0; k < 7; k++) {
          const bu = ((t / 2.0) + k / 7.0) % 1.0;
          const bx = wx0 + 18 + ((k * 37) % Math.max(20, (wx1 - wx0) - 34)) + Math.sin(bu * TAU * 1.5 + k) * 5.5;
          const by = wy1 - 12 - bu * (wy1 - wy0 - 16);
          const br = 2.2 + (k % 3) * 1.55;
          const alpha = (bu < 0.14 ? bu / 0.14 : (bu > 0.85 ? (1.0 - bu) / 0.15 : 1.0)) * 0.85;
          fctx.fillStyle = `rgba(185, 252, 255, ${(alpha * 0.25).toFixed(3)})`;
          fctx.strokeStyle = `rgba(215, 255, 255, ${alpha.toFixed(3)})`;
          fctx.lineWidth = 1.3;
          fctx.beginPath();
          fctx.arc(bx, by, br, 0, TAU);
          fctx.fill();
          fctx.stroke();
          fctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          fctx.beginPath();
          fctx.arc(bx - br * 0.32, by - br * 0.32, br * 0.28, 0, TAU);
          fctx.fill();
        }

        // 4. Mask strictly inside the jagged broken aquarium water cavity!
        fctx.globalCompositeOperation = "destination-in";
        fctx.drawImage(wm, 0, 0, S, S);
        fctx.globalCompositeOperation = "source-over";
        fctx.restore();

        ctx.drawImage(this.headFxCanvas, wx0 - 20, wy0 - 20, (wx1 - wx0) + 40, (wy1 - wy0) + 40,
          wx0 - 20, wy0 - 20, (wx1 - wx0) + 40, (wy1 - wy0) + 40);
      }

      // 5. Crisp fractured glass specular overlay ON TOP so koi genuinely swims behind the glass!
      if (gs) {
        ctx.save();
        ctx.globalAlpha = 0.78 + 0.16 * Math.sin((t / 2.0) * TAU);
        ctx.drawImage(gs, 0, 0, S, S);
        ctx.restore();
      }

    } else if (anim === "HEAD_STAINED_GLASS") {
      // H22: Drifting golden cathedral sunbeam shafts lighting up ONLY the translucent colored glass panes (lead stays pitch black!)
      const gm = imgs.glassMask;
      if (gm) {
        const fctx = this.headFxCtx;
        fctx.clearRect(275, 140, 505, 420);
        fctx.save();
        fctx.drawImage(gm, 0, 0, S, S);
        fctx.globalCompositeOperation = "source-in";

        // Ambient cathedral backlight breathing + 2 sweeping diagonal sunbeam shafts (seamless 4.0s loop!)
        const u = (t / 4.0) % 1.0;
        const pulse = 0.32 + 0.18 * Math.sin(u * TAU);
        fctx.fillStyle = `rgba(255, 232, 180, ${pulse.toFixed(3)})`;
        fctx.fillRect(275, 140, 505, 420);

        for (let b = 0; b < 2; b++) {
          const bu = (u + b * 0.5) % 1.0;
          const sx = 220 + bu * 680;
          const grad = fctx.createLinearGradient(sx - 95, 160, sx + 95, 280);
          grad.addColorStop(0, "rgba(255, 244, 210, 0)");
          grad.addColorStop(0.42, "rgba(255, 240, 195, 0.78)");
          grad.addColorStop(0.54, "rgba(255, 255, 245, 0.96)");
          grad.addColorStop(0.68, "rgba(180, 235, 255, 0.45)");
          grad.addColorStop(1, "rgba(255, 244, 210, 0)");
          fctx.fillStyle = grad;
          fctx.beginPath();
          fctx.moveTo(sx - 120, 140);
          fctx.lineTo(sx + 120, 140);
          fctx.lineTo(sx - 20, 560);
          fctx.lineTo(sx - 260, 560);
          fctx.closePath();
          fctx.fill();
        }
        fctx.globalCompositeOperation = "source-over";
        fctx.restore();

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.62;
        ctx.drawImage(this.headFxCanvas, 275, 140, 505, 420, 275, 140, 505, 420);
        ctx.restore();
      }

      // Subtle sunlit cathedral dust motes floating in front of the glowing rose window
      ctx.save();
      for (let k = 0; k < 7; k++) {
        const mu = ((t / 4.0) + k / 7.0) % 1.0;
        const mx = 405 + ((k * 53) % 320) + Math.sin(mu * TAU + k) * 14;
        const my = 505 - mu * 315;
        const ma = Math.sin(mu * Math.PI) * 0.52;
        ctx.fillStyle = `rgba(255, 246, 205, ${ma.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(mx, my, 1.8 + (k % 2) * 1.1, 0, TAU);
        ctx.fill();
      }
      ctx.restore();

    } else if (anim === "HEAD_MAGMA_CRACKS") {
      // H23: Breathing incandescent molten lava fissures + travelling heat wave + drifting micro-embers + amethyst sparkles!
      const lm = imgs.lavaMask;
      if (lm) {
        const fctx = this.headFxCtx;
        fctx.clearRect(275, 140, 505, 420);
        fctx.save();
        fctx.drawImage(lm, 0, 0, S, S);
        fctx.globalCompositeOperation = "source-in";

        const u = (t / 2.0) % 1.0;
        const baseGlow = 0.48 + 0.36 * Math.sin(u * TAU);
        const waveY = 550 - u * 430;
        const grad = fctx.createLinearGradient(300, waveY + 120, 745, waveY - 120);
        grad.addColorStop(0, `rgba(255, 70, 10, ${(baseGlow * 0.55).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(255, 225, 110, ${Math.min(1, baseGlow + 0.32).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255, 95, 20, ${(baseGlow * 0.55).toFixed(3)})`);
        fctx.fillStyle = grad;
        fctx.fillRect(275, 140, 505, 420);
        fctx.globalCompositeOperation = "source-over";
        fctx.restore();

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.85;
        ctx.drawImage(this.headFxCanvas, 275, 140, 505, 420, 275, 140, 505, 420);
        ctx.restore();
      }

      // Rising glowing embers floating off lava fissures
      const pts = fx.emberPts || [[500, 210], [630, 250], [480, 470], [360, 440]];
      ctx.save();
      for (let k = 0; k < Math.min(12, pts.length); k++) {
        const [ex0, ey0] = pts[k];
        const eu = ((t / 2.0) + k / 12.0) % 1.0;
        const ex = ex0 + Math.sin(eu * TAU * 1.5 + k * 1.3) * 11.0;
        const ey = ey0 - eu * 68.0;
        const ea = (eu < 0.15 ? eu / 0.15 : (1.0 - eu) / 0.85) * 0.92;
        const er = (2.2 + (k % 3) * 0.9) * (1.0 - eu * 0.45);
        ctx.shadowColor = "#ff6a00";
        ctx.shadowBlur = 8;
        ctx.fillStyle = `rgba(255, ${Math.floor(225 - eu * 130)}, 80, ${ea.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ex, ey, Math.max(0.8, er), 0, TAU);
        ctx.fill();
      }
      // Subtle violet-white amethyst crystal facet glints on lower-right geode & left vein
      const gemPts = fx.gemPts || [[690, 468], [714, 490], [332, 290], [328, 412]];
      gemPts.forEach(([gx, gy], idx) => {
        const s = Math.max(0, Math.sin((((t / 2.0) + idx * 0.27) % 1.0) * Math.PI * 2.0 - 1.2));
        if (s > 0.15) {
          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(idx * 0.5 + t * 0.6);
          ctx.shadowColor = "#d080ff";
          ctx.shadowBlur = 10;
          ctx.fillStyle = `rgba(248, 225, 255, ${(0.9 * s).toFixed(3)})`;
          const rOut = 9.5 * s, rIn = 1.8 * s;
          ctx.beginPath();
          for (let j = 0; j < 8; j++) {
            const a = (j * Math.PI) / 4;
            const r = j % 2 === 0 ? rOut : rIn;
            if (j === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });
      ctx.restore();

    } else if (anim === "HEAD_CRT_TELETEXT") {
      // H24: Perspective-warped rolling phosphor scanbar, live scrolling teletext header/footer & pulsing green power LED!
      const sq = fx.screenQuad || [[446, 198], [692, 215], [692, 476], [446, 482]];
      const pctx = this.portalCtx;
      const PS = this.portalSize;
      pctx.clearRect(0, 0, PS, PS);

      // Subtle CRT phosphor scanlines
      pctx.fillStyle = "rgba(80, 255, 210, 0.06)";
      for (let y = 0; y < PS; y += 4) {
        pctx.fillRect(0, y, PS, 1.5);
      }

      // Rolling luminous phosphor refresh scanbar (seamless 2.0s loop)
      const barY = ((t / 2.0) % 1.0) * (PS + 70) - 35;
      const barGrad = pctx.createLinearGradient(0, barY - 28, 0, barY + 28);
      barGrad.addColorStop(0, "rgba(60, 255, 220, 0)");
      barGrad.addColorStop(0.5, "rgba(110, 255, 225, 0.28)");
      barGrad.addColorStop(1, "rgba(60, 255, 220, 0)");
      pctx.fillStyle = barGrad;
      pctx.fillRect(0, barY - 28, PS, 56);

      // Crisp retro Teletext header bar (kept strictly above middle eye band!)
      pctx.fillStyle = "rgba(0, 28, 24, 0.42)";
      pctx.fillRect(8, 8, PS - 16, 22);
      const blinkOn = Math.floor(t * 2.0) % 2 === 0;
      if (blinkOn) {
        pctx.fillStyle = "#ff3b52";
        pctx.beginPath();
        pctx.arc(20, 19, 4.5, 0, TAU);
        pctx.fill();
      }
      pctx.font = "bold 13px Consolas, monospace";
      pctx.fillStyle = "rgba(135, 255, 215, 0.92)";
      pctx.fillText("CH-03  LIVE", 31, 23);
      pctx.fillStyle = "rgba(255, 218, 92, 0.90)";
      pctx.fillText("1111", PS - 46, 23);

      // Continuous seamless scrolling retro broadcast ticker along bottom bezel!
      pctx.fillStyle = "rgba(0, 28, 24, 0.48)";
      pctx.fillRect(8, PS - 30, PS - 16, 22);
      pctx.save();
      pctx.beginPath();
      pctx.rect(12, PS - 30, PS - 24, 22);
      pctx.clip();
      const msg = "SURREAL FUDS V2 // SIGNAL LOCKED // FLOOR IS ART // ";
      pctx.font = "bold 12px Consolas, monospace";
      const tw = pctx.measureText(msg).width;
      const scrollX = -(((t / 4.0) % 1.0) * tw);
      pctx.fillStyle = "rgba(145, 255, 220, 0.88)";
      pctx.fillText(msg + msg, 12 + scrollX, PS - 15);
      pctx.restore();

      // Subtle brief analog horizontal glitch line every 2.0s
      const glU = (t / 2.0) % 1.0;
      if (glU > 0.86 && glU < 0.94) {
        const gy = 36 + Math.floor(((glU - 0.86) / 0.08) * 180);
        pctx.fillStyle = "rgba(190, 255, 245, 0.35)";
        pctx.fillRect(0, gy, PS, 3);
      }

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      this.drawImageProjectiveQuad(ctx, this.portalCanvas, sq, 6);
      ctx.restore();

      // Pulsing green CRT power LED halo on lower-right bezel
      const led = fx.ledPt || [689, 503];
      const ledPulse = 0.65 + 0.35 * Math.sin((t / 1.0) * TAU);
      ctx.save();
      ctx.shadowColor = "#42ff5a";
      ctx.shadowBlur = 12 * ledPulse;
      ctx.fillStyle = `rgba(110, 255, 130, ${(0.85 * ledPulse).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(led[0], led[1], 3.8, 0, TAU);
      ctx.fill();
      ctx.restore();

    } else if (anim === "HEAD_RAIN_CLOUDS") {
      // H25: Drifting Magritte cumulus cloud wisps + glistening perspective-locked raindrops trickling down museum glass!
      const vq = fx.vitrineQuad || [[433, 173], [705, 189], [705, 514], [433, 522]];
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(vq[0][0], vq[0][1]);
      for (let i = 1; i < 4; i++) ctx.lineTo(vq[i][0], vq[i][1]);
      ctx.closePath();
      ctx.clip();

      // 1. Soft painterly drifting surreal cumulus cloud wisps in upper & lower bands (eye band kept serene!)
      const bilerp = (u, v) => {
        const tx = vq[0][0] * (1 - u) + vq[1][0] * u;
        const ty = vq[0][1] * (1 - u) + vq[1][1] * u;
        const bx = vq[3][0] * (1 - u) + vq[2][0] * u;
        const by = vq[3][1] * (1 - u) + vq[2][1] * u;
        return [tx * (1 - v) + bx * v, ty * (1 - v) + by * v];
      };

      const wisps = [
        { v: 0.17, off: 0.0, s: 22, a: 0.30 },
        { v: 0.25, off: 0.55, s: 17, a: 0.24 },
        { v: 0.80, off: 0.25, s: 24, a: 0.28 },
        { v: 0.88, off: 0.72, s: 18, a: 0.22 },
      ];
      for (const w of wisps) {
        const u = (((t / 4.0) + w.off) % 1.0) * 1.4 - 0.2;
        const [cx, cy] = bilerp(u, w.v);
        const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, w.s * 1.6);
        grad.addColorStop(0, `rgba(255, 255, 255, ${w.a})`);
        grad.addColorStop(0.55, `rgba(235, 245, 255, ${(w.a * 0.55).toFixed(3)})`);
        grad.addColorStop(1, "rgba(235, 245, 255, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, w.s * 1.8, w.s * 0.72, 0.04, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx + w.s * 0.7, cy - w.s * 0.2, w.s * 1.1, w.s * 0.65, 0.04, 0, TAU);
        ctx.fill();
      }

      // 2. 16 glistening 3D raindrops sliding down the 24-deg glass pane with wet trails & crisp specular highlights!
      for (let k = 0; k < 16; k++) {
        const speedMul = (k % 3 === 0) ? 1.0 : 2.0; // exact integer harmonic of 4.0s loop!
        const du = ((t / (4.0 / speedMul)) + (k * 0.193)) % 1.0;
        const u = 0.06 + ((k * 0.371) % 0.88);
        const v = du * 1.12 - 0.06;
        const [rx, ry] = bilerp(u, v);
        const [tx, ty] = bilerp(u, Math.max(0, v - 0.095));
        const rad = 2.0 + (k % 3) * 1.15;
        const alpha = (du < 0.08 ? du / 0.08 : (du > 0.90 ? (1.0 - du) / 0.10 : 1.0));

        // Faint glistening wet glass trail behind drop
        const tGrad = ctx.createLinearGradient(tx, ty, rx, ry);
        tGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
        tGrad.addColorStop(1, `rgba(225, 244, 255, ${(0.38 * alpha).toFixed(3)})`);
        ctx.strokeStyle = tGrad;
        ctx.lineWidth = Math.max(1.0, rad * 0.55);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(rx, ry);
        ctx.stroke();

        // Droplet dark sky-refraction shadow rim
        ctx.fillStyle = `rgba(22, 48, 86, ${(0.42 * alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(rx + 0.6, ry + 1.2, rad, rad * 1.32, 0, 0, TAU);
        ctx.fill();

        // Droplet luminous glass body
        ctx.fillStyle = `rgba(218, 240, 255, ${(0.62 * alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(rx, ry, rad * 0.92, rad * 1.22, 0, 0, TAU);
        ctx.fill();

        // Razor-sharp white specular glint dot on top-left of droplet
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.96 * alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(rx - rad * 0.28, ry - rad * 0.36, Math.max(0.8, rad * 0.34), 0, TAU);
        ctx.fill();
      }

      // 3. Delicate sweeping diagonal museum-glass reflection sheen (every 4.0s)
      const gu = (t / 4.0) % 1.0;
      if (gu < 0.45) {
        const gp = gu / 0.45;
        const gx = 340 + gp * 500;
        const gGrad = ctx.createLinearGradient(gx - 40, 170, gx + 40, 210);
        gGrad.addColorStop(0, "rgba(255,255,255,0)");
        gGrad.addColorStop(0.5, "rgba(255,255,255,0.20)");
        gGrad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gGrad;
        ctx.beginPath();
        ctx.moveTo(gx - 35, 165);
        ctx.lineTo(gx + 35, 165);
        ctx.lineTo(gx - 85, 535);
        ctx.lineTo(gx - 155, 535);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

    } else if (anim === "HEAD_CLOCKWORK_GEARS") {
      // H26: 3 real interlocking antique Swiss brass & steel watchmaker gears + ruby jewel bearings spinning INSIDE the porcelain forehead recess!
      const cm = imgs.cavityMask;
      const box = fx.cavityBox || [519, 212, 625, 269];
      const [cx0, cy0, cx1, cy1] = box;
      const mcx = (cx0 + cx1) * 0.5;
      const mcy = (cy0 + cy1) * 0.5;

      const drawGear = (gctx, gx, gy, rOuter, rInner, teeth, rot, metalStyle, ruby = true) => {
        gctx.save();
        gctx.translate(gx, gy);
        gctx.rotate(rot);

        // Soft cast depth shadow onto velvet backing plate
        gctx.shadowColor = "rgba(0, 0, 0, 0.82)";
        gctx.shadowBlur = 5;
        gctx.shadowOffsetX = 2;
        gctx.shadowOffsetY = 3;

        // Metallic radial bevel gradient
        const grad = gctx.createLinearGradient(-rOuter, -rOuter, rOuter, rOuter);
        if (metalStyle === "brass") {
          grad.addColorStop(0, "#ffe48f");
          grad.addColorStop(0.35, "#c99636");
          grad.addColorStop(0.75, "#785014");
          grad.addColorStop(1, "#e5bc5c");
        } else if (metalStyle === "gold") {
          grad.addColorStop(0, "#fff2b2");
          grad.addColorStop(0.4, "#dfa83e");
          grad.addColorStop(0.8, "#8a5a18");
          grad.addColorStop(1, "#f2ce6e");
        } else {
          grad.addColorStop(0, "#eef3f9");
          grad.addColorStop(0.4, "#929ca8");
          grad.addColorStop(0.8, "#464d58");
          grad.addColorStop(1, "#cfd7e2");
        }

        // Crisp gear tooth profile
        gctx.beginPath();
        const step = TAU / teeth;
        for (let i = 0; i < teeth; i++) {
          const a0 = i * step;
          const a1 = a0 + step * 0.18;
          const a2 = a0 + step * 0.44;
          const a3 = a0 + step * 0.62;
          if (i === 0) gctx.moveTo(Math.cos(a0) * rInner, Math.sin(a0) * rInner);
          else gctx.lineTo(Math.cos(a0) * rInner, Math.sin(a0) * rInner);
          gctx.lineTo(Math.cos(a1) * rOuter, Math.sin(a1) * rOuter);
          gctx.lineTo(Math.cos(a2) * rOuter, Math.sin(a2) * rOuter);
          gctx.lineTo(Math.cos(a3) * rInner, Math.sin(a3) * rInner);
        }
        gctx.closePath();
        gctx.fillStyle = grad;
        gctx.fill();
        gctx.shadowBlur = 0;
        gctx.strokeStyle = "rgba(32, 20, 6, 0.72)";
        gctx.lineWidth = 1.0;
        gctx.stroke();

        // Dark watchmaker cutout spokes (4 curved cutouts)
        const rRim = rInner * 0.78;
        const rHub = rInner * 0.34;
        gctx.fillStyle = "#171419";
        for (let s = 0; s < 4; s++) {
          const sa = s * (Math.PI / 2) + 0.18;
          const sb = sa + (Math.PI / 2) - 0.36;
          gctx.beginPath();
          gctx.arc(0, 0, rRim, sa, sb);
          gctx.arc(0, 0, rHub, sb, sa, true);
          gctx.closePath();
          gctx.fill();
        }

        // Hub collar & glowing crimson Swiss watchmaker ruby jewel bearing!
        gctx.fillStyle = metalStyle === "steel" ? "#d5dde8" : "#f2cf72";
        gctx.beginPath();
        gctx.arc(0, 0, rHub * 0.85, 0, TAU);
        gctx.fill();
        if (ruby) {
          gctx.fillStyle = "#b80e34";
          gctx.beginPath();
          gctx.arc(0, 0, rHub * 0.52, 0, TAU);
          gctx.fill();
          gctx.fillStyle = "#ff9bb5";
          gctx.beginPath();
          gctx.arc(-rHub * 0.16, -rHub * 0.18, rHub * 0.18, 0, TAU);
          gctx.fill();
        }
        gctx.restore();
      };

      if (cm) {
        const fctx = this.headFxCtx;
        fctx.clearRect(cx0 - 20, cy0 - 20, (cx1 - cx0) + 40, (cy1 - cy0) + 40);
        fctx.save();

        // Deep brushed brass watchmaker backplate hint inside velvet cavity
        const bgGrad = fctx.createRadialGradient(mcx, mcy, 4, mcx, mcy, 62);
        bgGrad.addColorStop(0, "rgba(38, 30, 22, 0.75)");
        bgGrad.addColorStop(1, "rgba(8, 8, 12, 0.94)");
        fctx.fillStyle = bgGrad;
        fctx.fillRect(cx0 - 10, cy0 - 10, (cx1 - cx0) + 20, (cy1 - cy0) + 20);

        // Seamless 4.0s interlocking gear ratios: 12-tooth (1 rev/4s) -> 8-tooth (-1.5 -> 3/2 rev -> use 2 rev/4s) -> 16-tooth (1 rev/4s)!
        const ph = (t / 4.0) * TAU;
        // Subtle Swiss watch escapement micro-tick (8 ticks/sec blended smoothly)
        const tick = Math.sin(ph * 16.0) * 0.018;
        // Back small steel bridge gear
        drawGear(fctx, mcx + 12, mcy - 18, 16, 12.5, 10, -ph * 2.0 + tick, "steel", false);
        // Main left antique brass wheel (14 teeth, CW)
        drawGear(fctx, mcx - 26, mcy + 4, 27, 22.5, 14, ph + tick, "brass", true);
        // Center steel escapement pinion (10 teeth, CCW, meshed cleanly!)
        drawGear(fctx, mcx + 4, mcy + 9, 17, 13.5, 10, -ph * 2.0 + 0.32 - tick, "steel", true);
        // Right gold balance wheel (12 teeth, CW, meshed cleanly!)
        drawGear(fctx, mcx + 33, mcy - 1, 24, 19.5, 12, ph + 0.14 + tick, "gold", true);

        // Subtle recessed inner vignette shadow so gears feel deep inside the porcelain skull!
        const innerV = fctx.createRadialGradient(mcx, mcy + 4, 22, mcx, mcy, 64);
        innerV.addColorStop(0, "rgba(0,0,0,0)");
        innerV.addColorStop(0.75, "rgba(0,0,0,0.38)");
        innerV.addColorStop(1, "rgba(0,0,0,0.82)");
        fctx.fillStyle = innerV;
        fctx.fillRect(cx0 - 10, cy0 - 10, (cx1 - cx0) + 20, (cy1 - cy0) + 20);

        // Mask strictly to the forehead porcelain cutout cavity!
        fctx.globalCompositeOperation = "destination-in";
        fctx.drawImage(cm, 0, 0, S, S);
        fctx.globalCompositeOperation = "source-over";
        fctx.restore();

        ctx.drawImage(this.headFxCanvas, cx0 - 20, cy0 - 20, (cx1 - cx0) + 40, (cy1 - cy0) + 40,
          cx0 - 20, cy0 - 20, (cx1 - cx0) + 40, (cy1 - cy0) + 40);

        // Crisp golden glint flashing off the moving brass wheel once every 2.0s
        const gu = (t / 2.0) % 1.0;
        if (gu < 0.35) {
          const s = Math.sin((gu / 0.35) * Math.PI);
          ctx.save();
          ctx.translate(mcx - 16, mcy - 8);
          ctx.rotate(t * 2.2);
          ctx.shadowColor = "#ffd966";
          ctx.shadowBlur = 10;
          ctx.fillStyle = `rgba(255, 250, 215, ${(0.88 * s).toFixed(3)})`;
          const rOut = 10 * s, rIn = 1.8 * s;
          ctx.beginPath();
          for (let j = 0; j < 8; j++) {
            const a = (j * Math.PI) / 4;
            const r = j % 2 === 0 ? rOut : rIn;
            if (j === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }
    }
  }

  computeV3Pose(state, tSec) {
    const spec = (state.skinMeta && state.skinMeta.rigSpec) || state.rigSpec || {};
    const wp = spec.waistPivot || [509.8, 785.7];
    const ls = spec.leftShoulder || [258.7, 608.0];
    const rs = spec.rightShoulder || [749.7, 610.0];
    const armLScale = spec.armLScale ?? 1.0;
    const armRScale = spec.armRScale ?? 1.0;

    const mode = state.idleMode || "BREATH";
    const speed = state.speed ?? 1.0;
    const inten = state.fxBreath && mode !== "STATIC" ? (state.rigIntensity ?? 1.0) : 0;
    const armMul = state.fxBreath && mode !== "STATIC" ? (state.armSwing ?? 1.15) : 0;
    const DEG = Math.PI / 180;
    const TAU = Math.PI * 2;

    let tAnim = tSec * speed;
    if (mode === "DADA") {
      tAnim = Math.floor(tAnim * 12) / 12;
    }

    let tDx = 0, tDy = 0, tRot = 0, tSx = 1, tSy = 1;
    let alDx = 0, alDy = 0, alRot = 0;
    let arDx = 0, arDy = 0, arRot = 0;
    let bustDy = 0, bustPhase = 0;

    if (inten > 0) {
      if (mode === "LEVITATE") {
        // Mystical Cabal full-body zero-G levitation with figure-8 sway & buoyant hovering arms!
        const ph = (tAnim / 4.0) * TAU;
        const lev = Math.sin(ph);
        const fig8 = Math.sin(ph * 2.0);
        tSy = 1 + 0.014 * lev * inten;
        tSx = 1 + 0.008 * lev * inten;
        tDy = (-24 - 16 * lev) * inten;
        tDx = 12 * Math.cos(ph) * inten;
        tRot = (2.4 * Math.sin(ph) + 0.8 * fig8) * DEG * inten;
        alDy = (-4 * Math.sin(ph - 0.45)) * armMul;
        arDy = (-4 * Math.sin(ph - 0.65)) * armMul;
        alRot = (10.5 * Math.sin(ph - 0.4) + 5.5) * DEG * armMul;
        arRot = (-10.5 * Math.sin(ph - 0.6) - 5.5) * DEG * armMul;
        bustPhase = ph - 0.72;
        bustDy = (8.5 * Math.sin(bustPhase) + 3.0 * Math.sin(bustPhase * 2.0 - 0.4)) * inten;
      } else if (mode === "PUMP") {
        // Energetic 120 BPM Crypto Bull-Run rhythmic chest pump & hyped arm bounce!
        const ph = (tAnim / 0.5) * TAU; // 120 BPM = 2 beats/sec!
        const beat = Math.pow(Math.max(0, Math.sin(ph)), 1.6);
        const sway = Math.sin((tAnim / 2.0) * TAU);
        tSy = 1 + (0.036 * beat - 0.012) * inten;
        tSx = 1 - (0.018 * beat - 0.006) * inten;
        tDy = (-14 * beat + 4) * inten;
        tDx = 7.5 * sway * inten;
        tRot = (2.2 * sway + 1.1 * Math.cos(ph)) * DEG * inten;
        alDy = (-6 * beat) * armMul;
        arDy = (-6 * beat) * armMul;
        alRot = (9.5 * Math.sin(ph - 0.25) + 3.0 * sway) * DEG * armMul;
        arRot = (-9.5 * Math.sin(ph - 0.25) + 3.0 * sway) * DEG * armMul;
        bustPhase = ph - 0.72;
        bustDy = (12.0 * Math.sin(bustPhase) - 3.2 * Math.cos(bustPhase * 2.0 - 0.3)) * inten;
      } else if (mode === "FIGHTER") {
        const ph = (tAnim / 1.0) * TAU;
        const b = -Math.cos(ph);
        const sway = Math.sin(ph * 0.5);
        tSy = 1 + 0.032 * b * inten;
        tSx = 1 - 0.014 * b * inten;
        tDy = -11 * b * inten;
        tDx = 6 * sway * inten;
        tRot = 1.6 * sway * DEG * inten;
        alRot = (6.8 * Math.sin(ph - 0.3) + 1.5 * sway) * DEG * armMul;
        arRot = (-6.4 * Math.sin(ph - 0.45) + 1.2 * sway) * DEG * armMul;
        bustPhase = ph - 0.75;
        bustDy = (-11.0 * Math.cos(bustPhase) + 2.8 * Math.sin(bustPhase * 2.0 - 0.3)) * inten;
      } else if (mode === "FLOAT") {
        const ph = (tAnim / 4.0) * TAU;
        const b = Math.sin(ph);
        const sway = Math.cos(ph);
        tSy = 1 + 0.016 * b * inten;
        tSx = 1 + 0.010 * b * inten;
        tDy = (-15 * b - 5) * inten;
        tDx = 9 * sway * inten;
        tRot = 2.0 * sway * DEG * inten;
        alRot = (7.2 * Math.sin(ph - 0.5) + 2.2) * DEG * armMul;
        arRot = (-7.0 * Math.sin(ph - 0.7) - 2.0) * DEG * armMul;
        bustPhase = ph - 0.70;
        bustDy = (8.2 * Math.sin(bustPhase) + 2.8 * Math.sin(bustPhase * 2.0 - 0.4)) * inten;
      } else {
        // Canonical 4.0s BREATH × ZERO-G (and DADA 12fps quantized variant)
        const ph = (tAnim / 4.0) * TAU;
        const b = -Math.cos(ph) - 0.18 * Math.sin(ph * 2);
        const bL = -Math.cos(ph - 0.34) - 0.15 * Math.sin(2 * (ph - 0.34));
        const bR = -Math.cos(ph - 0.48) - 0.15 * Math.sin(2 * (ph - 0.48));
        const sway = Math.sin(ph);
        tSy = 1 + 0.024 * b * inten;
        tSx = 1 + 0.014 * b * inten;
        tDy = (-7.5 * b - 2.0) * inten;
        tDx = 4.5 * sway * inten;
        tRot = (1.15 * sway + 0.35 * Math.sin(ph)) * DEG * inten;
        alDx = -1.2 * bL * armMul;
        alDy = -2.0 * bL * armMul;
        alRot = (5.0 * bL + 1.1 * sway) * DEG * armMul;
        arDx = 1.0 * bR * armMul;
        arDy = -1.8 * bR * armMul;
        arRot = (-4.8 * bR + 0.9 * sway) * DEG * armMul;
        // Springy Pixar-style elastic jiggle with secondary harmonic recoil!
        bustPhase = ph - 0.65;
        bustDy = (8.8 * Math.sin(bustPhase) + 3.6 * Math.sin(bustPhase * 2.0 - 0.45) + 1.4 * Math.sin(bustPhase * 3.0)) * inten;
      }
    }

    alDx *= armLScale; alDy *= armLScale; alRot *= armLScale;
    arDx *= armRScale; arDy *= armRScale; arRot *= armRScale;

    // Anti-clip headroom guard: keep tall headgear (T01+) and tall skins (S13) strictly inside y >= 0 across ALL idle modes!
    const hasTallTop = Boolean(
      (state.hatMeta && state.hatMeta.id && state.hatMeta.id !== "T00") ||
      (state.skinMeta && state.skinMeta.id === "S13")
    );
    if (hasTallTop && inten > 0) {
      const topLift = (tSy - 1) * 760 - tDy;
      const maxSafeLift = 8.0;
      if (topLift > maxSafeLift) {
        tDy += (topLift - maxSafeLift);
      }
    }

    const cT = Math.cos(tRot), sT = Math.sin(tRot);
    const xform = (pt) => {
      const vx = (pt[0] - wp[0]) * tSx;
      const vy = (pt[1] - wp[1]) * tSy;
      return [wp[0] + tDx + vx * cT - vy * sT, wp[1] + tDy + vx * sT + vy * cT];
    };

    return {
      wp, ls, rs,
      lsW: xform(ls),
      rsW: xform(rs),
      torso: { dx: tDx, dy: tDy, rot: tRot, sx: tSx, sy: tSy },
      armL: { dx: alDx, dy: alDy, rot: tRot + alRot, sx: 1, sy: 1 },
      armR: { dx: arDx, dy: arDy, rot: tRot + arRot, sx: 1, sy: 1 },
      bustDy,
      bustPhase,
    };
  }

  /** Adaptive cinema lighting palette harmonized to the active Skin + Portal + Aura */
  getV3HeroPalette(state) {
    const sid = (state.skinMeta && state.skinMeta.id) || "S01";
    const pid = state.portalId || "P03";
    const portalColors = {
      P01: [0, 235, 255],
      P02: [165, 255, 45],
      P03: [255, 68, 128],
      P04: [255, 206, 86],
      P05: [175, 110, 255],
      P06: [175, 255, 40],
      P07: [255, 44, 82],
      P08: [40, 255, 130],
      P09: [64, 150, 255],
      P10: [255, 178, 40],
      P11: [255, 42, 72],
      P12: [255, 208, 72],
      P13: [0, 245, 95],
      P14: [195, 255, 24],
    };
    const pCol = portalColors[pid] || [0, 235, 255];
    if (state.skinMeta && state.skinMeta.palette) {
      return { ...state.skinMeta.palette, portal: pCol };
    }
    const skins = {
      S01: { key: [64, 245, 200], rim: [225, 255, 246], kicker: [72, 220, 255] },
      S02: { key: pCol, rim: [215, 242, 255], kicker: pCol },
      S03: { key: [255, 202, 68], rim: [255, 246, 205], kicker: [255, 165, 42] },
      S04: { key: [246, 210, 132], rim: [255, 248, 226], kicker: [235, 188, 95] },
      S05: { key: [255, 92, 26], rim: [255, 212, 148], kicker: [255, 62, 18] },
      S06: { key: [86, 162, 255], rim: [236, 246, 255], kicker: [110, 190, 255] },
      S07: { key: [60, 226, 255], rim: [232, 252, 255], kicker: [168, 120, 255] },
      S08: { key: [88, 255, 44], rim: [210, 255, 155], kicker: [42, 255, 158] },
    };
    const base = skins[sid] || skins.S01;
    return { ...base, portal: pCol };
  }

  /**
   * 60FPS PIXAR-GRADE SINGLE-CANVAS CONTINUOUS 2D C² BILINEAR SOFT-BODY BUST BOUNCE
   * Writes warped pixels via exact 1:1 integer putImageData into a unified 1024×1024 work canvas,
   * then draws ONE single image onto the rotated/scaled hero canvas -> MATHEMATICALLY ZERO
   * tile boundary seams/hairlines anywhere!
   */
  _getBustWarpCache(img) {
    if (this._bustWarpCache && this._bustWarpCache.img === img) return this._bustWarpCache;
    const S = this.size;
    const x0 = 336, y0 = 616, x1 = 788, y1 = 762;
    const w = x1 - x0;
    const h = y1 - y0;
    const pad = 20; // Generous margin so even max-intensity spring bounce never clips
    const sw = w + pad * 2;
    const sh = h + pad * 2;

    // Unified 1024×1024 work canvas initialized once with full rig.body -> drawn as ONE single texture!
    const workCv = document.createElement("canvas");
    workCv.width = S;
    workCv.height = S;
    const wctx = workCv.getContext("2d");
    wctx.drawImage(img, 0, 0, S, S);

    const srcCv = document.createElement("canvas");
    srcCv.width = sw;
    srcCv.height = sh;
    const sctx = srcCv.getContext("2d");
    sctx.drawImage(img, x0 - pad, y0 - pad, sw, sh, 0, 0, sw, sh);
    const srcData = sctx.getImageData(0, 0, sw, sh).data;

    const outImg = wctx.getImageData(x0, y0, w, h);
    const outData = outImg.data;

    const lobe = (x, y, cx, cy, rx, ry) => {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      const r2 = dx * dx + dy * dy;
      if (r2 >= 1.0) return 0.0;
      const t = 1.0 - r2;
      return t * t;
    };

    const activeIdx = [];
    const activeW = [];
    const activeDxFactor = [];
    const cxMid = 576.0;

    for (let ly = 0; ly < h; ly++) {
      const gy = y0 + ly;
      let topG = Math.max(0, Math.min(1, (gy - 618.0) / 18.0));
      topG = topG * topG * (3.0 - 2.0 * topG);
      let botG = Math.max(0, Math.min(1, (754.0 - gy) / 20.0));
      botG = botG * botG * (3.0 - 2.0 * botG);

      const hrY = Math.max(0, Math.min(1, (644.0 - gy) / 20.0));
      const bklY = Math.max(0, Math.min(1, (gy - 722.0) / 18.0));

      for (let lx = 0; lx < w; lx++) {
        const gx = x0 + lx;
        const gL = lobe(gx, gy, 474.0, 686.0, 124.0, 62.0);
        const gR = lobe(gx, gy, 682.0, 684.0, 108.0, 56.0);
        const gC = lobe(gx, gy, 582.0, 684.0, 78.0, 48.0) * 0.78;
        let W = 1.0 - (1.0 - gL) * (1.0 - gR) * (1.0 - gC);
        if (W <= 0.001) continue;

        const hrX = Math.max(0, Math.min(1, 1.0 - Math.abs(gx - 708.0) / 50.0));
        const hrMask = 1.0 - (hrX * hrX) * (hrY * hrY);
        const bklX = Math.max(0, Math.min(1, 1.0 - Math.abs(gx - 578.0) / 44.0));
        const bklMask = 1.0 - (bklX * bklX) * (bklY * bklY);

        W *= topG * botG * hrMask * bklMask;
        if (W > 0.002) {
          activeIdx.push(ly * w + lx);
          activeW.push(W);
          activeDxFactor.push((gx - cxMid) * 0.0042 * W);
        }
      }
    }

    this._bustWarpCache = {
      img, x0, y0, w, h, pad, sw, sh,
      workCv, wctx, srcData, outImg, outData,
      activeIdx: new Int32Array(activeIdx),
      activeW: new Float32Array(activeW),
      activeDxFactor: new Float32Array(activeDxFactor),
    };
    return this._bustWarpCache;
  }

  drawBodyWithSoftBustBounce(ctx, img, bustZone, bustDy, bustPhase) {
    const S = this.size;
    let cache = null;
    try {
      cache = this._getBustWarpCache(img);
    } catch (_) {
      ctx.drawImage(img, 0, 0, S, S);
      return;
    }

    const { x0, y0, w, pad, sw, sh, workCv, wctx, srcData, outImg, outData, activeIdx, activeW, activeDxFactor } = cache;
    const clampedDy = Math.max(-18.0, Math.min(18.0, bustDy));
    const maxSx = sw - 2.001;
    const maxSy = sh - 2.001;
    const n = activeIdx.length;

    // Fast continuous bilinear inverse warp over active soft-body pixels ONLY
    for (let i = 0; i < n; i++) {
      const p = activeIdx[i];
      const ly = (p / w) | 0;
      const lx = p - ly * w;
      const sx = Math.max(0, Math.min(maxSx, lx + pad - activeDxFactor[i] * clampedDy));
      const sy = Math.max(0, Math.min(maxSy, ly + pad - activeW[i] * clampedDy));
      const xi = sx | 0;
      const yi = sy | 0;
      const fx = sx - xi;
      const fy = sy - yi;
      const omx = 1.0 - fx;
      const omy = 1.0 - fy;
      const w00 = omx * omy;
      const w10 = fx * omy;
      const w01 = omx * fy;
      const w11 = fx * fy;

      const i00 = (yi * sw + xi) << 2;
      const i10 = i00 + 4;
      const i01 = i00 + (sw << 2);
      const i11 = i01 + 4;
      const o = p << 2;

      outData[o]     = (srcData[i00]     * w00 + srcData[i10]     * w10 + srcData[i01]     * w01 + srcData[i11]     * w11 + 0.5) | 0;
      outData[o + 1] = (srcData[i00 + 1] * w00 + srcData[i10 + 1] * w10 + srcData[i01 + 1] * w01 + srcData[i11 + 1] * w11 + 0.5) | 0;
      outData[o + 2] = (srcData[i00 + 2] * w00 + srcData[i10 + 2] * w10 + srcData[i01 + 2] * w01 + srcData[i11 + 2] * w11 + 0.5) | 0;
      outData[o + 3] = (srcData[i00 + 3] * w00 + srcData[i10 + 3] * w10 + srcData[i01 + 3] * w01 + srcData[i11 + 3] * w11 + 0.5) | 0;
    }

    // 1:1 exact integer pixel update into the unified 1024×1024 texture -> ONE single drawImage = ZERO SEAMS!
    wctx.putImageData(outImg, x0, y0);
    ctx.drawImage(workCv, 0, 0, S, S);
  }

  /** S14 AQUARIUM OF DOUBT: 60FPS Live Swimming 3D F, U, D Tropical Fish INSIDE the Crystal Glass Water Tank! */
  drawS14SwimmingFish(ctx, fxImgs, t) {
    if (!fxImgs) return;
    const fishes = [
      { img: fxImgs.fishF, cx: 525, rx: 165, cy: 365, ry: 48, spd: 0.42, ph: 0.2, size: 118, bobSpd: 1.55 },
      { img: fxImgs.fishU, cx: 550, rx: 155, cy: 430, ry: 38, spd: 0.34, ph: 2.4, size: 108, bobSpd: 1.25 },
      { img: fxImgs.fishD, cx: 535, rx: 175, cy: 315, ry: 36, spd: 0.48, ph: 4.3, size: 112, bobSpd: 1.75 },
    ];
    ctx.save();
    // Evenodd clip: strictly inside crystal tank water volume, EXCLUDING the hollow chest monitor frame!
    ctx.beginPath();
    ctx.roundRect(242, 246, 526, 506, 26);
    ctx.rect(460, 522, 262, 240);
    ctx.clip("evenodd");

    fishes.forEach((f, idx) => {
      if (!f.img) return;
      const ang = t * f.spd + f.ph;
      const x = f.cx + Math.sin(ang) * f.rx;
      const vx = Math.cos(ang) * f.rx * f.spd; // Velocity X determines swim facing direction!
      const y = f.cy + Math.sin(t * f.bobSpd + f.ph * 1.7) * f.ry + Math.cos(ang * 2.0) * 10;
      const vy = Math.cos(t * f.bobSpd + f.ph * 1.7) * f.ry * f.bobSpd;
      const facing = vx >= 0 ? 1 : -1;
      // Smooth perspective turnaround squeeze near glass walls
      const turnEase = Math.max(0.28, Math.min(1.0, Math.abs(Math.cos(ang)) * 3.2));
      const wag = 1.0 + 0.055 * Math.sin(t * (7.2 + idx * 1.1) + f.ph);
      const pitch = Math.max(-0.22, Math.min(0.22, (vy / 190) * facing));

      // Subtle trailing bubbles behind each swimming fish!
      for (let b = 0; b < 2; b++) {
        const bp = (t * 0.65 + idx * 0.33 + b * 0.5) % 1.0;
        const bx = x - facing * (f.size * 0.36 + bp * 26);
        const by = y - bp * 44;
        const ba = Math.sin(bp * Math.PI) * 0.45;
        ctx.strokeStyle = `rgba(225, 255, 255, ${ba.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(bx, by, 2.2 + b * 1.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(pitch);
      ctx.scale(facing * turnEase * wag, 1.0 / Math.sqrt(wag));
      ctx.globalAlpha = 0.90;
      ctx.drawImage(f.img, -f.size * 0.5, -f.size * 0.5, f.size, f.size);
      ctx.restore();
    });

    // Subtle translucent aqua-glass sheen over the fish so they look physically submerged behind the front glass!
    const glassSheen = ctx.createLinearGradient(320, 240, 720, 560);
    glassSheen.addColorStop(0, "rgba(180, 245, 255, 0.14)");
    glassSheen.addColorStop(0.45, "rgba(120, 225, 242, 0.05)");
    glassSheen.addColorStop(1, "rgba(215, 252, 255, 0.12)");
    ctx.fillStyle = glassSheen;
    ctx.fillRect(242, 246, 526, 506);
    ctx.restore();
  }

  /** Helper: Jagged 60FPS midpoint-displaced electric lightning bolt renderer */
  drawElectricArc(ctx, x1, y1, x2, y2, seed, jitter, alpha, width = 2.6, col = "140, 232, 255") {
    if (alpha <= 0.02) return;
    const pts = [[x1, y1], [x2, y2]];
    let s = seed >>> 0;
    const rnd = () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return (s / 4294967296) - 0.5;
    };
    let amp = jitter;
    for (let iter = 0; iter < 4; iter++) {
      const next = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i];
        const [bx, by] = pts[i + 1];
        const mx = (ax + bx) * 0.5 + rnd() * amp;
        const my = (ay + by) * 0.5 + rnd() * amp * 0.65;
        next.push([mx, my], [bx, by]);
      }
      pts.length = 0;
      next.forEach((p) => pts.push(p));
      amp *= 0.54;
    }
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    // Outer electric cyan glow
    ctx.strokeStyle = `rgba(${col}, ${(alpha * 0.45).toFixed(3)})`;
    ctx.lineWidth = width * 4.0;
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.stroke();
    // Mid bright electric core
    ctx.strokeStyle = `rgba(195, 244, 255, ${(alpha * 0.85).toFixed(3)})`;
    ctx.lineWidth = width * 1.65;
    ctx.stroke();
    // Razor white-hot filament
    ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.1).toFixed(3)})`;
    ctx.lineWidth = Math.max(1.0, width * 0.72);
    ctx.stroke();
    ctx.restore();
  }

  /** Delicate curling hot coffee steam wisps rising from 1/1 Carol's "NO." mug */
  drawCarolMugSteam(ctx, pose, mugTop, t) {
    const [mx, my] = mugTop;
    ctx.save();
    ctx.translate(pose.rsW[0] + pose.armR.dx, pose.rsW[1] + pose.armR.dy);
    ctx.rotate(pose.armR.rot);
    ctx.translate(-pose.rs[0], -pose.rs[1]);
    for (let i = 0; i < 4; i++) {
      const life = (t * 0.42 + i * 0.25) % 1.0;
      const sx = mx + (i - 1.5) * 9 + Math.sin(t * 2.2 + i * 1.9 + life * 4.5) * (6 + life * 12);
      const sy = my - 4 - life * 74;
      const r = 7 + life * 20;
      const a = Math.sin(life * Math.PI) * 0.22;
      const g = ctx.createRadialGradient(sx, sy, 1, sx, sy, r);
      g.addColorStop(0, `rgba(255, 252, 244, ${a.toFixed(3)})`);
      g.addColorStop(0.55, `rgba(245, 240, 228, ${(a * 0.45).toFixed(3)})`);
      g.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /** Crisp 4-point cinema anamorphic star glint helper */
  drawCinemaStarGlint(ctx, x, y, radius, alpha, col = "255, 246, 212", rot = 0) {
    if (alpha <= 0.02 || radius <= 0.5) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalCompositeOperation = "lighter";
    // Soft core halo
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.55);
    g.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, alpha * 1.1).toFixed(3)})`);
    g.addColorStop(0.35, `rgba(${col}, ${(alpha * 0.65).toFixed(3)})`);
    g.addColorStop(1, `rgba(${col}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.55, 0, Math.PI * 2);
    ctx.fill();
    // Horizontal & vertical razor diamond spikes
    for (let k = 0; k < 2; k++) {
      ctx.save();
      if (k === 1) ctx.rotate(Math.PI / 2);
      const len = k === 0 ? radius : radius * 0.72;
      const sg = ctx.createLinearGradient(-len, 0, len, 0);
      sg.addColorStop(0, `rgba(${col}, 0)`);
      sg.addColorStop(0.45, `rgba(${col}, ${(alpha * 0.65).toFixed(3)})`);
      sg.addColorStop(0.5, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
      sg.addColorStop(0.55, `rgba(${col}, ${(alpha * 0.65).toFixed(3)})`);
      sg.addColorStop(1, `rgba(${col}, 0)`);
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(-len, 0);
      ctx.quadraticCurveTo(0, -1.6, len, 0);
      ctx.quadraticCurveTo(0, 1.6, -len, 0);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  /** PRO GALLERY FIGURE-GROUND DEPTH SEPARATION + ADAPTIVE VOLUMETRIC BACKLIGHT */
  drawV3BackdropCinemaGrade(ctx, state, pal, t) {
    const S = this.size;
    const [kr, kg, kb] = pal.key;
    const [rr, rg, rb] = pal.rim;
    ctx.save();

    // 1. Controlled atmospheric depth veil — lowers busy BG peak contrast by ~24% so hero POPS effortlessly!
    ctx.fillStyle = "rgba(6, 9, 17, 0.25)";
    ctx.fillRect(0, 0, S, S);

    // 2. Dramatic radial cinema gallery vignette — frames composition & pulls eye straight to the FUD monolith!
    const vig = ctx.createRadialGradient(S * 0.50, S * 0.49, S * 0.24, S * 0.50, S * 0.50, S * 0.74);
    vig.addColorStop(0, "rgba(0, 0, 0, 0)");
    vig.addColorStop(0.58, "rgba(4, 7, 14, 0.24)");
    vig.addColorStop(1, "rgba(2, 4, 10, 0.66)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, S, S);

    // 3. Adaptive Volumetric Studio Backlight Halo directly behind the 3D hero silhouette!
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const pulse = 1.0 + 0.045 * Math.sin(t * 1.55);
    const halo = ctx.createRadialGradient(512, 490, 40, 512, 495, 425 * pulse);
    halo.addColorStop(0, `rgba(${kr}, ${kg}, ${kb}, 0.34)`);
    halo.addColorStop(0.42, `rgba(${kr}, ${kg}, ${kb}, 0.16)`);
    halo.addColorStop(0.78, `rgba(${kr}, ${kg}, ${kb}, 0.04)`);
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, S, S);

    // Subtle editorial cathedral top-left studio light beam sloping onto hero
    const beam = ctx.createLinearGradient(110, 0, 690, 760);
    beam.addColorStop(0, `rgba(${rr}, ${rg}, ${rb}, 0.11)`);
    beam.addColorStop(0.45, `rgba(${kr}, ${kg}, ${kb}, 0.05)`);
    beam.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(430, 0);
    ctx.lineTo(860, S);
    ctx.lineTo(250, S);
    ctx.closePath();
    ctx.fill();

    // 4. Midground soft-focus atmospheric studio dust motes floating behind hero
    for (let i = 0; i < 16; i++) {
      const s = this.vfxSeeds[i];
      const mx = (s.u * S + Math.sin(t * 0.45 * s.spd + s.ph) * 42 + S) % S;
      const my = (S - ((s.v * S + t * 14 * s.spd) % S));
      const mr = 1.8 + s.r * 3.4;
      const ma = 0.12 + 0.18 * (0.5 + 0.5 * Math.sin(t * 1.8 + s.ph));
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, mr * 2.2);
      mg.addColorStop(0, `rgba(${rr}, ${rg}, ${rb}, ${ma.toFixed(3)})`);
      mg.addColorStop(1, `rgba(${kr}, ${kg}, ${kb}, 0)`);
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mx, my, mr * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 5. Grounded studio contact shadow pool anchoring legs in 3D space
    const fl = ctx.createRadialGradient(512, 958, 24, 512, 958, 255);
    fl.addColorStop(0, "rgba(2, 4, 10, 0.58)");
    fl.addColorStop(0.55, "rgba(2, 4, 10, 0.24)");
    fl.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = fl;
    ctx.save();
    ctx.translate(512, 958);
    ctx.scale(1.0, 0.28);
    ctx.beginPath();
    ctx.arc(0, 0, 260, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  /**
   * 60FPS SKIN-SURFACE LIVING MATERIAL VFX — DRAWN STRICTLY ON THE SKIN LAYER (AFTER rig.body,
   * STRICTLY BEFORE outImgs.torso, eyeImg, mouthImg, hatImg & padImgs so Hats/Outfits/Eyes/Pads
   * ALWAYS physically occlude every skin effect with 100% real 3D depth order!)
   */
  drawV3SkinSurfaceVfx(ctx, state, t) {
    const skinId = (state.skinMeta && state.skinMeta.id) || "S01";
    const hatId = (state.hatMeta && state.hatMeta.id) || "T00";
    const outId = (state.outfitMeta && state.outfitMeta.id) || "O00";

    if (skinId === "S14" && state.skinFxImgs) {
      this.drawS14SwimmingFish(ctx, state.skinFxImgs, t);
    }

    if (skinId === "S08") {
      // TOXIC ACID SLIME: Internal rising translucent bubbles strictly on skin layer!
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(248, 195, 522, 560, 48);
      ctx.clip();
      for (let i = 0; i < 18; i++) {
        const s = this.vfxSeeds[i];
        const bx = 278 + s.u * 468 + Math.sin(t * 1.9 * s.spd + s.ph) * 10;
        const by = 745 - ((s.v * 520 + t * (28 + s.spd * 26)) % 530);
        if (bx > 452 && bx < 722 && by > 516 && by < 762) continue;
        const br = 2.6 + s.r * 5.2;
        const ba = 0.28 + 0.25 * Math.sin(t * 2.4 + s.ph);
        ctx.fillStyle = `rgba(185, 255, 110, ${(ba * 0.45).toFixed(3)})`;
        ctx.strokeStyle = `rgba(225, 255, 185, ${(ba * 1.15).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = `rgba(255, 255, 245, ${(ba * 1.35).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(bx - br * 0.32, by - br * 0.32, Math.max(1.0, br * 0.26), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (skinId === "S05") {
      // OBSIDIAN MAGMA: Warm volcanic fissure glow pulse + rising embers strictly on skin!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const gp = 0.14 + 0.07 * Math.sin(t * 2.4);
      const mg = ctx.createRadialGradient(512, 420, 60, 512, 440, 340);
      mg.addColorStop(0, `rgba(255, 92, 18, ${gp.toFixed(3)})`);
      mg.addColorStop(1, "rgba(255, 40, 0, 0)");
      ctx.fillStyle = mg;
      ctx.fillRect(180, 120, 680, 680);
      for (let i = 0; i < 16; i++) {
        const s = this.vfxSeeds[i + 6];
        const life = ((t * 0.22 * s.spd + s.v) % 1.0);
        const ex = 235 + s.u * 555 + Math.sin(t * 2.8 + s.ph) * 26;
        const ey = 680 - life * 590;
        const ea = Math.sin(life * Math.PI) * 0.88;
        const er = (1.6 + s.r * 2.2) * (1.0 - life * 0.45);
        ctx.fillStyle = i % 3 === 0 ? `rgba(255, 232, 130, ${ea.toFixed(3)})` : `rgba(255, 96, 22, ${ea.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ex, ey, er, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (skinId === "S03" || skinId === "S07") {
      const col = skinId === "S03" ? "255, 232, 145" : "210, 248, 255";
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 1.9 + 0.4), 5);
      const p2 = Math.pow(0.5 + 0.5 * Math.sin(t * 1.5 + 3.1), 5);
      this.drawCinemaStarGlint(ctx, 355, 204, 34 * (0.4 + p1), 0.25 + 0.72 * p1, col, 0.15);
      this.drawCinemaStarGlint(ctx, 764, 214, 28 * (0.4 + p2), 0.18 + 0.65 * p2, col, -0.2);
    } else if (skinId === "S04") {
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 1.6 + 1.1), 4);
      this.drawCinemaStarGlint(ctx, 385, 236, 24 * (0.4 + p1), 0.20 + 0.58 * p1, "255, 224, 128", 0.25);
    } else if (skinId === "S09") {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const flk = 0.22 + 0.14 * Math.sin(t * 11.5) + 0.08 * Math.sin(t * 23.0);
      [[782, 235, 42], [790, 680, 56]].forEach(([fx, fy, fr]) => {
        const fg = ctx.createRadialGradient(fx, fy, 4, fx, fy, fr);
        fg.addColorStop(0, `rgba(255, 195, 75, ${(flk * 1.15).toFixed(3)})`);
        fg.addColorStop(0.5, `rgba(255, 92, 18, ${(flk * 0.55).toFixed(3)})`);
        fg.addColorStop(1, "rgba(255, 40, 0, 0)");
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(fx, fy, fr, 0, Math.PI * 2); ctx.fill();
      });
      for (let i = 0; i < 4; i++) {
        const life = (t * 0.28 + i * 0.25) % 1.0;
        const dx = 516 + (i - 1.5) * 14;
        const dy = 490 + life * 270;
        const da = Math.sin(life * Math.PI) * 0.52;
        ctx.fillStyle = `rgba(210, 245, 255, ${da.toFixed(3)})`;
        ctx.beginPath(); ctx.ellipse(dx, dy, 2.2, 4.4, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      const ig = Math.pow(0.5 + 0.5 * Math.sin(t * 2.1), 4);
      this.drawCinemaStarGlint(ctx, 362, 228, 26 * (0.4 + ig), 0.20 + 0.65 * ig, "205, 245, 255", 0.2);
    } else if (skinId === "S10") {
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 1.8 + 0.4), 4);
      const p2 = Math.pow(0.5 + 0.5 * Math.sin(t * 1.5 + 2.8), 4);
      this.drawCinemaStarGlint(ctx, 376, 330, 28 * (0.4 + p1), 0.22 + 0.66 * p1, "115, 215, 255", 0.15);
      this.drawCinemaStarGlint(ctx, 438, 610, 26 * (0.4 + p2), 0.20 + 0.62 * p2, "255, 195, 78", -0.2);
    } else if (skinId === "S11") {
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 2.0 + 0.6), 4);
      this.drawCinemaStarGlint(ctx, 372, 232, 30 * (0.4 + p1), 0.24 + 0.72 * p1, "255, 195, 205", 0.2);
    } else if (skinId === "S12") {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(560, 185, 234, 588, 28);
      ctx.clip();
      const sy = 190 + ((t * 115) % 580);
      const sg = ctx.createLinearGradient(560, sy - 24, 560, sy + 24);
      sg.addColorStop(0, "rgba(120, 240, 255, 0)");
      sg.addColorStop(0.5, "rgba(180, 255, 248, 0.22)");
      sg.addColorStop(1, "rgba(120, 240, 255, 0)");
      ctx.fillStyle = sg;
      ctx.fillRect(560, sy - 24, 234, 48);
      ctx.restore();
    } else if (skinId === "S13") {
      if (hatId === "T00") {
        const pv = state.pvfxSheets || {};
        const amberImg = pv.candle_amber && pv.candle_amber.img;
        const flick = 0.86 + 0.16 * Math.sin(t * 14.2) + 0.08 * Math.sin(t * 29.7);
        const sway = Math.sin(t * 4.8) * 0.22 + Math.sin(t * 11.4) * 0.10 + Math.cos(t * 18.2) * 0.04;
        const sy = 0.90 + 0.16 * Math.sin(t * 7.6);
        const fx = 519 + sway * 16;
        const fy = 114;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const fg = ctx.createRadialGradient(fx, fy, 4, fx, fy, 88 * flick);
        fg.addColorStop(0, `rgba(255, 248, 210, ${(0.48 * flick).toFixed(3)})`);
        fg.addColorStop(0.38, `rgba(255, 175, 52, ${(0.30 * flick).toFixed(3)})`);
        fg.addColorStop(1, "rgba(255, 95, 10, 0)");
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(fx, fy, 88 * flick, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        if (amberImg) {
          ctx.save();
          ctx.translate(519, 152);
          ctx.transform(1.0 / Math.sqrt(sy), 0, sway, sy, 0, 0);
          ctx.drawImage(amberImg, -44, -108, 88, 112);
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.52 * flick;
          ctx.drawImage(amberImg, -44, -108, 88, 112);
          ctx.restore();
        }
      }
    } else if (skinId === "S14") {
      // AQUARIUM OF DOUBT: Rising underwater air bubbles strictly INSIDE glass tank (under Eyes/Mouth/Outfit!)
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(334, 238, 434, 514, 34);
      ctx.clip();
      for (let i = 0; i < 14; i++) {
        const s = this.vfxSeeds[i + 3];
        const bx = 360 + s.u * 384 + Math.sin(t * 2.1 * s.spd + s.ph) * 8;
        const by = 742 - ((s.v * 480 + t * (26 + s.spd * 22)) % 490);
        if (bx > 452 && bx < 722 && by > 516 && by < 762) continue;
        const br = 2.0 + s.r * 4.2;
        const ba = 0.24 + 0.22 * Math.sin(t * 2.5 + s.ph);
        ctx.fillStyle = `rgba(195, 248, 255, ${(ba * 0.42).toFixed(3)})`;
        ctx.strokeStyle = `rgba(235, 255, 255, ${(ba * 1.15).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    } else if (skinId === "S15") {
      // NEON TATTOO LATEX: Buzzing/flickering glass neon tubes STRICTLY ON THE LATEX SKIN (occluded by Hats/Eyes/Outfits!)
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(224, 170, 576, 616, 44);
      ctx.rect(466, 526, 254, 234);
      ctx.clip("evenodd");
      const neonSignal = (time, period, phase, offWindow) => {
        const cyc = ((time + phase) % period) / period;
        if (cyc < offWindow * 0.35) return 0.14;
        if (cyc < offWindow * 0.52) return 1.28;
        if (cyc < offWindow * 0.82) return 0.10;
        if (cyc < offWindow) return 1.42;
        return 0.96 + 0.08 * Math.sin(time * 24.0 + phase * 5.0);
      };
      const tubes = [
        { cx: 472, cy: 260, rx: 86, ry: 44, col: "55, 240, 255", v: neonSignal(t, 4.1, 0.4, 0.11) },
        { cx: 585, cy: 260, rx: 34, ry: 44, col: "255, 68, 200", v: neonSignal(t, 3.2, 1.7, 0.13) },
        { cx: 694, cy: 260, rx: 84, ry: 44, col: "55, 240, 255", v: neonSignal(t, 5.3, 2.9, 0.09) },
        { cx: 270, cy: 405, rx: 56, ry: 112, col: "255, 58, 205", v: neonSignal(t, 3.7, 0.9, 0.14) },
        { cx: 402, cy: 645, rx: 40, ry: 102, col: "255, 165, 92", v: neonSignal(t, 4.7, 2.1, 0.12) },
      ];
      tubes.forEach((tb) => {
        if (tb.v < 0.75) {
          ctx.save();
          const dim = (1.0 - tb.v) * 0.68;
          const dg = ctx.createRadialGradient(tb.cx, tb.cy, 8, tb.cx, tb.cy, Math.max(tb.rx, tb.ry));
          dg.addColorStop(0, `rgba(214, 208, 198, ${dim.toFixed(3)})`);
          dg.addColorStop(0.75, `rgba(214, 208, 198, ${(dim * 0.55).toFixed(3)})`);
          dg.addColorStop(1, "rgba(214, 208, 198, 0)");
          ctx.fillStyle = dg;
          ctx.beginPath();
          ctx.ellipse(tb.cx, tb.cy, tb.rx, tb.ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const boost = tb.v > 1.1 ? 0.36 : 0.16 + 0.06 * Math.sin(t * 9.0 + tb.cx);
          const rMax = Math.max(tb.rx, tb.ry) * (tb.v > 1.1 ? 1.45 : 1.18);
          const ng = ctx.createRadialGradient(tb.cx, tb.cy, 6, tb.cx, tb.cy, rMax);
          ng.addColorStop(0, `rgba(${tb.col}, ${boost.toFixed(3)})`);
          ng.addColorStop(0.55, `rgba(${tb.col}, ${(boost * 0.38).toFixed(3)})`);
          ng.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = ng;
          ctx.beginPath();
          ctx.ellipse(tb.cx, tb.cy, tb.rx * 1.35, tb.ry * 1.35, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const dLife = (t * 0.34) % 1.0;
      const dy = 430 + dLife * 115;
      const da = Math.sin(dLife * Math.PI) * 0.90;
      ctx.fillStyle = `rgba(95, 238, 255, ${da.toFixed(3)})`;
      ctx.beginPath(); ctx.ellipse(374, dy, 3.2, 6.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.restore();
    } else if (skinId === "S16") {
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 1.7 + 0.5), 4);
      const p2 = Math.pow(0.5 + 0.5 * Math.sin(t * 1.4 + 2.5), 4);
      this.drawCinemaStarGlint(ctx, 272, 430, 24 * (0.4 + p1), 0.22 + 0.65 * p1, "255, 224, 138", 0.2);
      this.drawCinemaStarGlint(ctx, 738, 256, 22 * (0.4 + p2), 0.20 + 0.60 * p2, "255, 218, 125", -0.15);
    } else if (skinId === "S18") {
      // STORM CLOUD COTTON: Crackling left-side lightning + forehead "BAD NEWS" flash STRICTLY ON CLOUD SKIN (occluded by Hats/Pads/Outfits!)
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(212, 162, 600, 636, 48);
      ctx.rect(466, 526, 254, 234);
      ctx.clip("evenodd");
      const step18 = Math.floor(t * 18);
      const strikeEnv = Math.pow(0.5 + 0.5 * Math.sin(t * 2.6), 3) * 0.55
        + Math.pow(0.5 + 0.5 * Math.sin(t * 11.3 + 0.7), 8) * 0.65;
      const sideAlpha = Math.min(1.0, 0.28 + strikeEnv * 0.85);
      const travel = (t * 1.65) % 1.0;
      const p0 = [322, 312];
      const p1 = [284 + Math.sin(step18 * 2.1) * 8, 396];
      const p2 = [258 + Math.cos(step18 * 3.3) * 9, 468];
      const p3 = [286 + Math.sin(step18 * 1.7) * 7, 536];
      const p4 = [330, 598];
      this.drawElectricArc(ctx, p0[0], p0[1], p1[0], p1[1], step18 * 17 + 1, 22, sideAlpha, 2.2);
      this.drawElectricArc(ctx, p1[0], p1[1], p2[0], p2[1], step18 * 31 + 2, 24, sideAlpha, 2.4);
      this.drawElectricArc(ctx, p2[0], p2[1], p3[0], p3[1], step18 * 47 + 3, 22, sideAlpha * 0.95, 2.2);
      this.drawElectricArc(ctx, p3[0], p3[1], p4[0], p4[1], step18 * 61 + 4, 20, sideAlpha * 0.85, 1.9);
      this.drawElectricArc(ctx, 222, 342, p1[0], p1[1], step18 * 73 + 5, 18, sideAlpha * 0.75, 1.6);
      this.drawElectricArc(ctx, p2[0], p2[1], 216, 534, step18 * 89 + 6, 18, sideAlpha * 0.72, 1.5);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const chargeY = 312 + travel * 285;
      const chargeX = 278 + Math.sin(travel * Math.PI * 3.0) * 26;
      const cg = ctx.createRadialGradient(chargeX, chargeY, 4, chargeX, chargeY, 68);
      cg.addColorStop(0, `rgba(235, 252, 255, ${(0.55 * sideAlpha).toFixed(3)})`);
      cg.addColorStop(0.45, `rgba(95, 205, 255, ${(0.28 * sideAlpha).toFixed(3)})`);
      cg.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(chargeX, chargeY, 68, 0, Math.PI * 2); ctx.fill();

      const bolt = Math.pow(0.5 + 0.5 * Math.sin(t * 2.8), 5) * 0.34 + strikeEnv * 0.28;
      if (bolt > 0.03) {
        const lg = ctx.createRadialGradient(545, 240, 18, 545, 240, 175);
        lg.addColorStop(0, `rgba(205, 244, 255, ${bolt.toFixed(3)})`);
        lg.addColorStop(0.5, `rgba(90, 185, 255, ${(bolt * 0.45).toFixed(3)})`);
        lg.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.arc(545, 240, 175, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      ctx.restore();

      ctx.save();
      [[248, 792], [285, 818], [768, 788], [802, 814]].forEach(([rx, ry], idx) => {
        const u = (t * 0.85 + idx * 0.27) % 1.0;
        const dy = ry + u * 135;
        const da = Math.sin(u * Math.PI) * 0.46;
        ctx.fillStyle = `rgba(198, 232, 255, ${da.toFixed(3)})`;
        ctx.beginPath(); ctx.ellipse(rx, dy, 1.8, 5.2, 0, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    } else if (skinId === "S20") {
      // PANIC WALL: Anti-Gravity Glossy Crimson Spray-Paint Drips creeping UPWARD STRICTLY ON THE CONCRETE SKIN
      // (100% physically occluded by Hats, Eyes, Mouths, Outfits & Shoulderpads!)
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(226, 174, 570, 606, 40);
      ctx.rect(466, 526, 254, 234);
      ctx.clip("evenodd");

      const drips = [
        { x: 392, y0: 230, len: 52, w: 4.2, spd: 0.24, ph: 0.05 },
        { x: 454, y0: 234, len: 46, w: 3.8, spd: 0.20, ph: 0.32 },
        { x: 526, y0: 232, len: 50, w: 4.0, spd: 0.26, ph: 0.58 },
        { x: 642, y0: 228, len: 48, w: 4.2, spd: 0.22, ph: 0.81 },
        { x: 746, y0: 232, len: 44, w: 3.6, spd: 0.25, ph: 0.19 },
        { x: 242, y0: 368, len: 138, w: 4.4, spd: 0.18, ph: 0.12 },
        { x: 274, y0: 356, len: 145, w: 4.6, spd: 0.16, ph: 0.48 },
        { x: 306, y0: 360, len: 122, w: 4.0, spd: 0.21, ph: 0.74 },
        { x: 366, y0: 576, len: 108, w: 4.2, spd: 0.19, ph: 0.25 },
        { x: 416, y0: 562, len: 125, w: 4.8, spd: 0.17, ph: 0.62 },
      ];

      drips.forEach((d, idx) => {
        const u = (t * d.spd + d.ph) % 1.0;
        const grow = u < 0.82 ? Math.pow(u / 0.82, 0.78) : 1.0;
        const fade = u < 0.08 ? (u / 0.08) : (u > 0.84 ? (1.0 - (u - 0.84) / 0.16) : 1.0);
        const curLen = grow * d.len;
        if (curLen < 3 || fade <= 0.02) return;
        const topY = d.y0 - curLen;
        const wobbleX = Math.sin(idx * 3.1 + grow * 4.5) * 1.8;

        ctx.save();
        ctx.globalAlpha = fade * 0.92;
        ctx.strokeStyle = "rgba(58, 4, 8, 0.45)";
        ctx.lineWidth = d.w + 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(d.x, d.y0);
        ctx.quadraticCurveTo(d.x + wobbleX, d.y0 - curLen * 0.5, d.x + wobbleX * 0.5, topY);
        ctx.stroke();

        const pg = ctx.createLinearGradient(d.x, d.y0, d.x, topY);
        pg.addColorStop(0, "rgba(155, 8, 18, 0.35)");
        pg.addColorStop(0.28, "rgba(182, 12, 24, 0.92)");
        pg.addColorStop(1, "rgba(218, 18, 30, 0.98)");
        ctx.strokeStyle = pg;
        ctx.lineWidth = d.w * 0.78;
        ctx.stroke();

        const bx = d.x + wobbleX * 0.5;
        const br = d.w * (0.82 + 0.22 * grow);
        const bg = ctx.createRadialGradient(bx - br * 0.25, topY - br * 0.2, 0.5, bx, topY, br * 1.3);
        bg.addColorStop(0, "#ff4852");
        bg.addColorStop(0.45, "#c90e1c");
        bg.addColorStop(1, "#6b040c");
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.ellipse(bx, topY, br, br * 1.28, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 225, 228, 0.85)";
        ctx.beginPath();
        ctx.arc(bx - br * 0.28, topY - br * 0.32, Math.max(0.9, br * 0.28), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      ctx.restore();
    } else if (skinId === "S02") {
      // OBSIDIAN MATTE: Sleek studio obsidian-bevel specular sheen gliding softly along the monolith!
      ctx.save();
      ctx.beginPath(); ctx.roundRect(226, 174, 572, 610, 42); ctx.clip();
      ctx.globalCompositeOperation = "lighter";
      const sw = ((t * 0.24) % 1.4) - 0.2;
      const sx = 220 + sw * 600;
      const g = ctx.createLinearGradient(sx - 55, 170, sx + 55, 780);
      g.addColorStop(0, "rgba(180, 220, 255, 0)");
      g.addColorStop(0.5, "rgba(180, 220, 255, 0.055)");
      g.addColorStop(1, "rgba(180, 220, 255, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(220, 170, 585, 620);
      ctx.restore();
    } else if (skinId === "S06") {
      // DELFT PORCELAIN: Subtle glazed kiln-ceramic specular sparkles on the blue & white porcelain bevels!
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 1.9), 5);
      const p2 = Math.pow(0.5 + 0.5 * Math.sin(t * 1.6 + 2.3), 5);
      this.drawCinemaStarGlint(ctx, 355, 214, 24 * (0.35 + p1), 0.16 + 0.52 * p1, "205, 236, 255", 0.15);
      this.drawCinemaStarGlint(ctx, 744, 515, 20 * (0.35 + p2), 0.14 + 0.45 * p2, "180, 220, 255", -0.2);
    } else if (skinId === "S17") {
      // RECEIPT GHOST: Subtle spectral thermal-paper shimmer & rising ghostly wisps along body edges!
      ctx.save();
      ctx.beginPath(); ctx.roundRect(222, 170, 580, 650, 34); ctx.clip();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.28 + i / 6.0) % 1.0;
        const gx = 252 + ((i * 89) % 520) + Math.sin(t * 2.0 + i) * 10;
        const gy = 760 - u * 540;
        const ga = Math.sin(u * Math.PI) * 0.14;
        const gr = ctx.createRadialGradient(gx, gy, 2, gx, gy, 26);
        gr.addColorStop(0, `rgba(195, 252, 255, ${ga.toFixed(3)})`);
        gr.addColorStop(1, "rgba(160, 235, 255, 0)");
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(gx, gy, 26, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (skinId === "S19") {
      // SWISS CHEESE CONSPIRACY: Pulsing crimson conspiracy-board thumbtack glints on the left & top wall!
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 2.5), 4);
      const p2 = Math.pow(0.5 + 0.5 * Math.sin(t * 2.5 + 2.1), 4);
      this.drawCinemaStarGlint(ctx, 272, 274, 20 * (0.35 + p1), 0.20 + 0.65 * p1, "255, 95, 110", 0.2);
      this.drawCinemaStarGlint(ctx, 738, 248, 18 * (0.35 + p2), 0.18 + 0.58 * p2, "255, 224, 115", -0.2);
    }
  }

  /** LIVING PER-TRAIT 60FPS VFX ENGINE (Headgear, Eyes, Mouth, Back Relics, Shoulderpads!) */
  drawV3TraitVfx(ctx, state, pose, pal, t) {
    const hatId = (state.hatMeta && state.hatMeta.id) || "T00";
    const mouthId = (state.mouthMeta && state.mouthMeta.id) || "M00";
    const eyeId = (state.eyeMeta && state.eyeMeta.id) || "E00";
    const skinId = (state.skinMeta && state.skinMeta.id) || "S01";
    const outId = (state.outfitMeta && state.outfitMeta.id) || "O00";
    const padId = (state.padMeta && state.padMeta.id) || "SP00";
    const backId = (state.backMeta && state.backMeta.id) || "K00";
    const [pr, pg, pb] = pal.portal;

    // All torso-mounted trait VFX ride the EXACT 2.5D breathing FK matrix!
    ctx.save();
    ctx.translate(pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy);
    ctx.rotate(pose.torso.rot);
    ctx.scale(pose.torso.sx, pose.torso.sy);
    ctx.translate(-pose.wp[0], -pose.wp[1]);

    // 1. CHEST MONITOR VOLUMETRIC AMBIENT LIGHT SPILL (P01-P14 — skipped on noPortal surreal bodies!)
    if (state.fxPortal !== false && !(state.skinMeta && state.skinMeta.noPortal)) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const flicker = 0.22 + 0.045 * Math.sin(t * 6.5) + 0.02 * Math.sin(t * 17.3);
      const sg = ctx.createRadialGradient(582, 640, 52, 582, 640, 205);
      sg.addColorStop(0, `rgba(${pr}, ${pg}, ${pb}, ${flicker.toFixed(3)})`);
      sg.addColorStop(0.55, `rgba(${pr}, ${pg}, ${pb}, ${(flicker * 0.42).toFixed(3)})`);
      sg.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(582, 640, 205, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // (Skin-surface material VFX now run strictly on the Skin layer inside renderFrameV3 BEFORE Outfits/Eyes/Hats/Pads!)

    // 3. HEADGEAR LIVING VFX (T01-T07)
    if (hatId === "T07") {
      // BRAIN JAR (V5 NB3 Panoramic Tank): SUBMERGED AIR BUBBLES STRICTLY INSIDE MEASURED INNER LIQUID CAVITY (x=[246..772], y=[104..198])!
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(246, 198);
      ctx.lineTo(256, 134);
      ctx.bezierCurveTo(268, 108, 315, 104, 509, 104);
      ctx.bezierCurveTo(705, 104, 754, 108, 766, 134);
      ctx.lineTo(772, 198);
      ctx.quadraticCurveTo(509, 194, 246, 198);
      ctx.closePath();
      ctx.clip();

      // Subtle neural synapse micro-pulses deep inside the pink brain lobes (x=[380..640], y=[122..188])
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let n = 0; n < 3; n++) {
        const np = Math.pow(Math.max(0, Math.sin(t * (2.8 + n * 0.9) + n * 2.1)), 9);
        if (np > 0.08) {
          const nx = 415 + n * 95 + Math.sin(t + n) * 16;
          const ny = 154 + (n % 2) * 18;
          const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, 22);
          ng.addColorStop(0, `rgba(255, 170, 235, ${(np * 0.56).toFixed(3)})`);
          ng.addColorStop(0.5, `rgba(70, 235, 245, ${(np * 0.28).toFixed(3)})`);
          ng.addColorStop(1, "rgba(70, 235, 245, 0)");
          ctx.fillStyle = ng;
          ctx.beginPath();
          ctx.arc(nx, ny, 22, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // 22 Physically submerged aqua micro-bubbles rising from brass floor (y=196) to exact liquid meniscus (y=108)!
      for (let i = 0; i < 22; i++) {
        const s = this.vfxSeeds[i];
        const prog = ((t * (0.20 + s.spd * 0.14) + s.v) % 1.0);
        const bx = 262 + s.u * 494 + Math.sin(t * (2.1 + s.spd) + s.ph) * (3.5 + s.r * 3.0);
        const by = 195 - prog * 85;
        const br = (1.6 + s.r * 3.6) * (0.80 + prog * 0.28);
        const depthMul = (i % 3 === 0) ? 0.55 : 0.88;
        const fade = (prog < 0.12 ? prog / 0.12 : (prog > 0.86 ? (1.0 - prog) / 0.14 : 1.0)) * depthMul;
        if (fade <= 0.02) continue;

        ctx.fillStyle = `rgba(4, 62, 74, ${(0.34 * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(bx + br * 0.14, by + br * 0.18, br * 1.02, 0, Math.PI * 2);
        ctx.fill();

        const bg = ctx.createRadialGradient(bx - br * 0.32, by - br * 0.32, br * 0.08, bx, by, br);
        bg.addColorStop(0, `rgba(225, 255, 255, ${(0.52 * fade).toFixed(3)})`);
        bg.addColorStop(0.55, `rgba(72, 224, 232, ${(0.16 * fade).toFixed(3)})`);
        bg.addColorStop(1, `rgba(18, 138, 152, ${(0.42 * fade).toFixed(3)})`);
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(180, 252, 255, ${(0.58 * fade).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();

        ctx.fillStyle = `rgba(240, 255, 255, ${(0.88 * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(bx - br * 0.34, by - br * 0.34, Math.max(0.75, br * 0.25), 0, Math.PI * 2);
        ctx.fill();

        if (prog > 0.84) {
          const rp = (prog - 0.84) / 0.16;
          ctx.strokeStyle = `rgba(170, 250, 255, ${((1 - rp) * 0.45 * depthMul).toFixed(3)})`;
          ctx.lineWidth = 0.95;
          ctx.beginPath();
          ctx.ellipse(bx, Math.max(108, by), br * (1 + rp * 1.3), br * 0.36 * (1 + rp * 0.7), 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // FRONT CURVED GLASS LAYER DRAWN *ON TOP* OF BUBBLES -> LOCKS BUBBLES VISUALLY BEHIND THE GLASS!
      const glassTint = ctx.createLinearGradient(246, 150, 772, 150);
      glassTint.addColorStop(0, "rgba(0, 120, 135, 0.24)");
      glassTint.addColorStop(0.14, "rgba(40, 215, 225, 0.06)");
      glassTint.addColorStop(0.86, "rgba(40, 215, 225, 0.06)");
      glassTint.addColorStop(1, "rgba(0, 120, 135, 0.26)");
      ctx.fillStyle = glassTint;
      ctx.fillRect(244, 102, 532, 98);

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const gx = 285 + ((t * 38) % 445);
      const gl = ctx.createLinearGradient(gx - 34, 102, gx + 34, 198);
      gl.addColorStop(0, "rgba(255,255,255,0)");
      gl.addColorStop(0.5, "rgba(210,252,255,0.16)");
      gl.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gl;
      ctx.fillRect(244, 102, 532, 98);
      ctx.restore();
      ctx.restore();
    } else if (hatId === "T06") {
      // CRT ANTENNAS: Live crackling Tesla plasma arcs between roof-seated tips (371, 29) <-> (649, 47) + signal rings!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const ax0 = 371, ay0 = 29, ax1 = 649, ay1 = 47;
      const step = Math.floor(t * 16);
      // Expanding subtle radio signal rings on both antenna tips
      [[ax0, ay0], [ax1, ay1]].forEach(([tx, ty], ti) => {
        const rp = (t * 0.85 + ti * 0.5) % 1.0;
        ctx.strokeStyle = `rgba(0, 240, 255, ${((1 - rp) * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(tx, ty, 8 + rp * 48, 0, Math.PI * 2);
        ctx.stroke();
        const orb = ctx.createRadialGradient(tx, ty, 0, tx, ty, 18);
        orb.addColorStop(0, "rgba(255,255,255,0.92)");
        orb.addColorStop(0.4, "rgba(0,240,255,0.58)");
        orb.addColorStop(1, "rgba(0,240,255,0)");
        ctx.fillStyle = orb;
        ctx.beginPath(); ctx.arc(tx, ty, 18, 0, Math.PI * 2); ctx.fill();
      });
      // Dual crackling electric arcs
      for (let b = 0; b < 2; b++) {
        ctx.strokeStyle = b === 0 ? "rgba(0, 245, 255, 0.90)" : "rgba(255, 180, 255, 0.72)";
        ctx.shadowColor = b === 0 ? "#00f0ff" : "#ff44cc";
        ctx.shadowBlur = 12;
        ctx.lineWidth = b === 0 ? 2.6 : 1.5;
        ctx.beginPath();
        const segs = 12;
        for (let s = 0; s <= segs; s++) {
          const u = s / segs;
          const arch = -Math.sin(u * Math.PI) * 14;
          const jit = (s === 0 || s === segs) ? 0 : Math.sin(step * 19.7 + b * 41 + s * 11.3) * 14;
          const px = ax0 + (ax1 - ax0) * u;
          const py = ay0 + (ay1 - ay0) * u + arch + jit;
          if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    } else if (hatId === "T03") {
      // MOLTEN CROWN: Viscous 24K liquid gold micro-drops beading & dripping + diamond glints!
      const drips = [292, 438, 608, 738];
      drips.forEach((dx, di) => {
        const dp = (t * 0.42 + di * 0.27) % 1.0;
        const dy = 236 + Math.pow(dp, 2.2) * 58;
        const dr = dp < 0.35 ? 2.5 + dp * 8.5 : Math.max(1.8, 5.2 * (1 - (dp - 0.35) * 0.65));
        const da = dp > 0.82 ? (1 - dp) / 0.18 : 0.92;
        ctx.save();
        const dg = ctx.createRadialGradient(dx - 1, dy - 1, 0.5, dx, dy, dr * 1.4);
        dg.addColorStop(0, `rgba(255, 250, 200, ${da.toFixed(3)})`);
        dg.addColorStop(0.55, `rgba(255, 196, 54, ${da.toFixed(3)})`);
        dg.addColorStop(1, `rgba(170, 108, 12, ${(da * 0.5).toFixed(3)})`);
        ctx.fillStyle = dg;
        ctx.beginPath();
        ctx.ellipse(dx, dy, dr * 0.78, dr * 1.15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      const g1 = Math.pow(0.5 + 0.5 * Math.sin(t * 2.4 + 0.3), 4);
      const g2 = Math.pow(0.5 + 0.5 * Math.sin(t * 2.1 + 2.5), 4);
      this.drawCinemaStarGlint(ctx, 355, 58, 32 * (0.4 + g1), 0.25 + 0.72 * g1, "255, 232, 130");
      this.drawCinemaStarGlint(ctx, 680, 62, 28 * (0.4 + g2), 0.20 + 0.68 * g2, "255, 232, 130");
    } else if (hatId === "T04") {
      // TIN-FOIL -99% FUD: Crisp scanning LED shimmer + static peak sparks!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const sx = 370 + ((t * 155) % 410);
      const lg = ctx.createLinearGradient(sx - 28, 165, sx + 28, 220);
      lg.addColorStop(0, "rgba(255, 48, 82, 0)");
      lg.addColorStop(0.5, "rgba(255, 195, 120, 0.28)");
      lg.addColorStop(1, "rgba(204, 255, 0, 0)");
      ctx.fillStyle = lg;
      ctx.fillRect(360, 155, 420, 66);
      // Tin-foil peak radio glint
      const gp = Math.pow(0.5 + 0.5 * Math.sin(t * 3.8), 5);
      this.drawCinemaStarGlint(ctx, 514, 34, 36 * (0.35 + gp), 0.2 + 0.78 * gp, "210, 255, 255", t * 0.4);
      ctx.restore();
    } else if (hatId === "T05") {
      // DALI DOME: Sweeping curved glass dome sheen + pocket-watch gold sparkle!
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(514, 168, 260, 132, 0, Math.PI, Math.PI * 2);
      ctx.clip();
      ctx.globalCompositeOperation = "screen";
      const gx = 280 + ((t * 38) % 460);
      const gg = ctx.createLinearGradient(gx - 42, 30, gx + 42, 165);
      gg.addColorStop(0, "rgba(255,255,255,0)");
      gg.addColorStop(0.5, "rgba(255,252,240,0.22)");
      gg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gg;
      ctx.fillRect(240, 28, 550, 145);
      ctx.restore();
      const wp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.2), 4);
      this.drawCinemaStarGlint(ctx, 738, 212, 26 * (0.4 + wp), 0.22 + 0.70 * wp, "255, 232, 148");
    } else if (hatId === "T01") {
      // MAGRITTE BOWLER & FLOATING APPLE: Synchronized emerald specular catchlight riding the 60FPS levitating green apple!
      const appleDy = Math.sin(t * 2.15) * 14.0 + 6.0;
      const appleDx = Math.cos(t * 1.35) * 4.0;
      const ap = Math.pow(0.5 + 0.5 * Math.sin(t * 2.0), 3);
      this.drawCinemaStarGlint(ctx, 704 + appleDx, 55 + appleDy, 24 * (0.42 + ap), 0.24 + 0.66 * ap, "175, 255, 115");
      // Subtle surreal levitation shimmer motes rising softly beneath the floating apple
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 4; i++) {
        const u = (t * 0.42 + i * 0.25) % 1.0;
        const mx = 714 + appleDx * 0.6 + Math.sin(t * 2.5 + i * 1.9) * 20;
        const my = 166 - u * 44;
        const ma = Math.sin(u * Math.PI) * 0.48;
        ctx.fillStyle = `rgba(185, 255, 120, ${ma.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(mx, my, 1.5 + (1 - u) * 1.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (hatId === "T02") {
      // BAROQUE LAUREL CROWN: Golden leaf glints
      const bp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.3 + 0.7), 4);
      this.drawCinemaStarGlint(ctx, 415, 92, 28 * (0.4 + bp), 0.25 + 0.70 * bp, "255, 232, 140");
      this.drawCinemaStarGlint(ctx, 645, 96, 24 * (0.4 + (1 - bp)), 0.20 + 0.60 * (1 - bp), "255, 232, 140");
    } else if (hatId === "T08") {
      // SHERWOOD ARCHER CAP: Shimmering Robinhood neon-emerald feather sparkle dust!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const fp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.8), 3);
      this.drawCinemaStarGlint(ctx, 736, 76, 30 * (0.4 + fp), 0.28 + 0.72 * fp, "90, 255, 140", 0.4);
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.45 + i / 6.0) % 1.0;
        const sx = 720 + u * 54 + Math.sin(t * 3 + i * 2) * 10;
        const sy = 96 - u * 48;
        const a = Math.sin(u * Math.PI) * 0.75;
        ctx.fillStyle = `rgba(180, 255, 60, ${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(sx, sy, 2.2 + (1 - u) * 2.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (hatId === "T09") {
      // CABAL FLOATING PYRAMID: Emerald levitation tractor beam + glowing capstone star-glint!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const pulse = 0.55 + 0.35 * Math.sin(t * 3.4);
      const beam = ctx.createLinearGradient(512, 185, 512, 48);
      beam.addColorStop(0, `rgba(20, 255, 110, ${(0.42 * pulse).toFixed(3)})`);
      beam.addColorStop(0.55, `rgba(204, 255, 40, ${(0.28 * pulse).toFixed(3)})`);
      beam.addColorStop(1, "rgba(255, 215, 80, 0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(458, 182); ctx.lineTo(566, 182); ctx.lineTo(532, 48); ctx.lineTo(492, 48); ctx.closePath();
      ctx.fill();
      this.drawCinemaStarGlint(ctx, 509, 98, 28 * (0.5 + pulse * 0.5), 0.78, "120, 255, 150", t * 0.6);
      this.drawCinemaStarGlint(ctx, 509, 44, 24, 0.72, "255, 224, 110", -t * 0.4);
      ctx.restore();
    } else if (hatId === "T10") {
      // WAGIE APPLY-NOW FAST-FOOD CAP: Cheeky 24K golden-arches specular twinkle!
      const wp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.6), 4);
      this.drawCinemaStarGlint(ctx, 548, 86, 28 * (0.45 + wp), 0.25 + 0.75 * wp, "255, 224, 96");
    } else if (hatId === "T11") {
      // BUY-REMOVED TRADING HALT SIREN: Spinning 360-deg crimson emergency siren light cones sweeping scene!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const sx = 506, sy = 98;
      const sweep = Math.sin(t * 5.2);
      const flash = 0.45 + 0.55 * Math.abs(Math.cos(t * 5.2));
      // Left & right volumetric rotating strobe beams
      [-1, 1].forEach((dir) => {
        const ang = (dir < 0 ? Math.PI : 0) + sweep * 0.45;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(ang);
        const cg = ctx.createLinearGradient(0, 0, 340, 0);
        cg.addColorStop(0, `rgba(255, 36, 48, ${(0.52 * flash).toFixed(3)})`);
        cg.addColorStop(0.55, `rgba(255, 24, 40, ${(0.20 * flash).toFixed(3)})`);
        cg.addColorStop(1, "rgba(255, 20, 40, 0)");
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.moveTo(0, -10); ctx.lineTo(340, -110); ctx.lineTo(340, 110); ctx.lineTo(0, 10); ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
      this.drawCinemaStarGlint(ctx, sx, sy, 44 * (0.55 + flash * 0.55), 0.88, "255, 70, 75", t * 1.4);
      ctx.restore();
    } else if (hatId === "T12") {
      // LIQUIDATION GUILLOTINE FRAME: Gleaming angled steel blade specular sweep + red LONG 100x brow plaque flash!
      const u = (t * 0.52) % 1.0;
      const bx = 435 + u * 165;
      const by = 112 - u * 18;
      this.drawCinemaStarGlint(ctx, bx, by, 30, Math.sin(u * Math.PI) * 0.90, "230, 248, 255", -0.35);
      const rp = Math.pow(0.5 + 0.5 * Math.sin(t * 3.4), 5);
      this.drawCinemaStarGlint(ctx, 565, 224, 22 * (0.35 + rp), 0.22 + 0.72 * rp, "255, 75, 85");
    } else if (hatId === "T13") {
      // NUCLEAR COOLING TOWERS: Live billowing radioactive neon-green steam plumes rising from BOTH twin stacks!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const gp = 0.55 + 0.45 * Math.sin(t * 2.9);
      [[422, 66], [622, 68]].forEach(([tx, ty], idx) => {
        const rg = ctx.createRadialGradient(tx, ty, 4, tx, ty, 52);
        rg.addColorStop(0, `rgba(175, 255, 85, ${(0.48 * gp).toFixed(3)})`);
        rg.addColorStop(1, "rgba(60, 225, 40, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(tx, ty, 52, 0, Math.PI * 2); ctx.fill();
        for (let k = 0; k < 6; k++) {
          const u = (t * 0.44 + k / 6.0 + idx * 0.23) % 1.0;
          const sx = tx + Math.sin(t * 2.3 + k * 1.8 + idx) * (7 + u * 22);
          const sy = Math.max(8, ty - 4 - u * 54);
          const sr = 10 + u * 24;
          const sa = Math.sin(u * Math.PI) * 0.26;
          const sg = ctx.createRadialGradient(sx, sy, 1, sx, sy, sr);
          sg.addColorStop(0, `rgba(180, 255, 115, ${sa.toFixed(3)})`);
          sg.addColorStop(1, "rgba(90, 220, 60, 0)");
          ctx.fillStyle = sg;
          ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.restore();
    } else if (hatId === "T14") {
      // SURREAL MELT-CANDLE CHANDELIER: REAL MOVING, SWAYING, DANCING PHOTOGRAPHIC CANDLE FLAMES ON ALL 3 WICKS!
      const pv = state.pvfxSheets || {};
      const amberImg = pv.candle_amber && pv.candle_amber.img;
      const greenImg = pv.candle_green && pv.candle_green.img;
      const candles = [
        { x: 349, y: 80, img: amberImg, col: "255, 185, 65", w: 54, h: 72, ph: 0.2, spd: 1.05 },
        { x: 583, y: 66, img: greenImg, col: "135, 255, 72", w: 52, h: 64, ph: 2.1, spd: 0.92 },
        { x: 777, y: 98, img: amberImg, col: "255, 185, 65", w: 54, h: 72, ph: 4.3, spd: 1.15 },
      ];
      candles.forEach((c, i) => {
        // Real organic air-draft candle physics: blue base cup stays LOCKED directly around dark charred wick while flame dances!
        const sway = Math.sin(t * 5.2 * c.spd + c.ph) * 0.22 + Math.sin(t * 11.4 * c.spd + c.ph * 2.1) * 0.10 + Math.cos(t * 18.7 + i * 3) * 0.05;
        const stretchY = 0.90 + 0.16 * Math.sin(t * 7.8 * c.spd + c.ph) + 0.08 * Math.sin(t * 16.5 + i);
        const squashX = 1.0 / Math.sqrt(stretchY);
        const glow = 0.72 + 0.28 * Math.sin(t * 9.5 + c.ph);
        // Warm soft ambient halo around the live moving flame
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const fg = ctx.createRadialGradient(c.x + sway * 16, c.y - 34, 3, c.x + sway * 16, c.y - 34, 48 * glow);
        fg.addColorStop(0, `rgba(255, 252, 220, ${(0.40 * glow).toFixed(3)})`);
        fg.addColorStop(0.45, `rgba(${c.col}, ${(0.26 * glow).toFixed(3)})`);
        fg.addColorStop(1, `rgba(${c.col}, 0)`);
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(c.x + sway * 16, c.y - 34, 48 * glow, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        // Real photographic flame sprite with affine wind-shear anchored strictly at wick tip!
        if (c.img) {
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.transform(squashX, 0, sway, stretchY, 0, 0);
          ctx.drawImage(c.img, -c.w * 0.5, -c.h + 4, c.w, c.h);
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.55 * glow;
          ctx.drawImage(c.img, -c.w * 0.5, -c.h + 4, c.w, c.h);
          ctx.restore();
        }
      });
      // Sparkling Baroque crystal teardrop prisms hanging from brass crown!
      const cp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.8), 4);
      this.drawCinemaStarGlint(ctx, 272, 294, 18 * (0.35 + cp), 0.22 + 0.72 * cp, "225, 248, 255");
      this.drawCinemaStarGlint(ctx, 816, 298, 18 * (0.35 + (1 - cp)), 0.22 + 0.72 * (1 - cp), "225, 248, 255");
    } else if (hatId === "T15") {
      // CABAL RADAR SATELLITE DISH: Blinking crimson beacon + glowing emerald brow triangle + occult signal rings!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const blink = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 5.2), 2);
      const bg = ctx.createRadialGradient(545, 36, 1, 545, 36, 22);
      bg.addColorStop(0, `rgba(255, 85, 85, ${(0.95 * blink).toFixed(3)})`);
      bg.addColorStop(1, "rgba(255, 20, 40, 0)");
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(545, 36, 22, 0, Math.PI * 2); ctx.fill();
      // Pulsing emerald occult triangle on front brow
      const eg = ctx.createRadialGradient(575, 222, 2, 575, 222, 26);
      eg.addColorStop(0, `rgba(95, 255, 145, ${(0.55 * blink).toFixed(3)})`);
      eg.addColorStop(1, "rgba(20, 220, 90, 0)");
      ctx.fillStyle = eg;
      ctx.beginPath(); ctx.arc(575, 222, 26, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 3; i++) {
        const u = (t * 0.65 + i / 3.0) % 1.0;
        const rx = 20 + u * 54;
        const ry = 8 + u * 22;
        const sa = Math.sin(u * Math.PI) * 0.48;
        ctx.strokeStyle = `rgba(95, 255, 135, ${sa.toFixed(3)})`;
        ctx.lineWidth = 2.0 * (1 - u * 0.5);
        ctx.beginPath();
        ctx.ellipse(545 + u * 12, Math.max(12, 42 - u * 24), rx, ry, -0.14, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    } else if (hatId === "T16") {
      // BIOHAZARD TERRARIUM DOME: Floating glowing neon-green & amber fungal spores inside full-width glass dome!
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(245, 68, 540, 146, 68);
      ctx.clip();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 14; i++) {
        const u = (t * 0.30 + i / 14.0) % 1.0;
        const sx = 270 + ((i * 41) % 490) + Math.sin(t * 2.4 + i * 1.9) * 16;
        const sy = 204 - u * 122;
        const sa = Math.sin(u * Math.PI) * 0.88;
        ctx.fillStyle = i % 3 === 0 ? `rgba(255, 215, 70, ${sa.toFixed(3)})` : `rgba(145, 255, 85, ${sa.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(sx, sy, 2.4 + (i % 2), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      const gp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.1), 4);
      this.drawCinemaStarGlint(ctx, 382, 92, 26 * (0.35 + gp), 0.22 + 0.68 * gp, "230, 255, 240", 0.2);
    } else if (hatId === "T17") {
      // DUMPSTER FIRE CROWN: REAL MULTI-LAYERED VOLUMETRIC ROARING FIRE BURNING LIVE OUT OF THE DUMPSTER!
      const pv = state.pvfxSheets || {};
      const fireImg = pv.real_fire && pv.real_fire.img;
      // Warm orange firelight flickering across the charred dumpster rim
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const fp = 0.72 + 0.28 * Math.sin(t * 11.5) + 0.12 * Math.cos(t * 19.2);
      const fg = ctx.createRadialGradient(540, 152, 16, 540, 138, 220 * (0.9 + fp * 0.14));
      fg.addColorStop(0, `rgba(255, 225, 115, ${(0.34 * fp).toFixed(3)})`);
      fg.addColorStop(0.45, `rgba(255, 102, 18, ${(0.24 * fp).toFixed(3)})`);
      fg.addColorStop(1, "rgba(255, 36, 0, 0)");
      ctx.fillStyle = fg;
      ctx.beginPath(); ctx.ellipse(540, 145, 235, 120, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      if (fireImg) {
        // Layer 3 overlapping out-of-phase real volumetric fire plates with organic horizontal wind-shear & height dance!
        const layers = [
          { cx: 536, cy: 198, w: 465, h: 215, flip: 1,  spd: 1.0,  ph: 0.0, alpha: 0.94, comp: "source-over" },
          { cx: 518, cy: 202, w: 410, h: 205, flip: -1, spd: 1.38, ph: 2.1, alpha: 0.72, comp: "lighter" },
          { cx: 562, cy: 196, w: 350, h: 195, flip: 1,  spd: 1.75, ph: 4.2, alpha: 0.56, comp: "screen" },
        ];
        layers.forEach((L, idx) => {
          const shear = Math.sin(t * 4.8 * L.spd + L.ph) * 0.12 + Math.cos(t * 10.6 * L.spd + idx * 2) * 0.06;
          const sy = 0.88 + 0.18 * Math.sin(t * 6.9 * L.spd + L.ph) + 0.07 * Math.sin(t * 15.2 + idx);
          const sx = (0.96 + 0.06 * Math.cos(t * 5.4 * L.spd + L.ph)) * L.flip;
          ctx.save();
          ctx.globalCompositeOperation = L.comp;
          ctx.globalAlpha = L.alpha;
          ctx.translate(L.cx, L.cy);
          ctx.transform(sx, 0, shear, sy, 0, 0);
          ctx.drawImage(fireImg, -L.w * 0.5, -L.h, L.w, L.h);
          ctx.restore();
        });
      }
      // Rising glowing incandescent ember sparks flying out of the roaring dumpster fire!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 14; i++) {
        const u = (t * 0.78 + i / 14.0) % 1.0;
        const ex = 355 + ((i * 37) % 360) + Math.sin(t * 5.8 + i * 2.1) * (14 + u * 26);
        const ey = Math.max(6, 165 - u * 145);
        const ea = Math.sin(u * Math.PI) * 0.95;
        ctx.fillStyle = `rgba(255, ${165 + (i % 4) * 28}, 55, ${ea.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(ex, ey, 1.8 + (1 - u) * 2.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (hatId === "T18") {
      // PAPER-HANDS ORIGAMI BOAT: Drifting 1929 newspaper ash motes + crisp "SOLD BOTTOM" pennant flag glint!
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.34 + i / 6.0) % 1.0;
        const px = 330 + ((i * 76) % 390) + Math.sin(t * 2.6 + i * 1.5) * 18;
        const py = Math.max(10, 178 - u * 140);
        ctx.fillStyle = `rgba(242, 224, 182, ${(Math.sin(u * Math.PI) * 0.65).toFixed(3)})`;
        ctx.fillRect(px, py, 3.8, 2.2);
      }
      ctx.restore();
      const fp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.7), 4);
      this.drawCinemaStarGlint(ctx, 644, 41, 20 * (0.35 + fp), 0.22 + 0.68 * fp, "255, 242, 195");
    } else if (hatId === "T19") {
      // TOXIC SLIME HALO & FLIES: Animated falling fluorescent green slime drips (big 3D flies orbit in true 3D depth in renderFrameV3!)
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const drips = [[348, 152], [516, 156], [688, 158]];
      drips.forEach(([dx, dy], i) => {
        const u = (t * 0.44 + i * 0.33) % 1.0;
        const y = dy + (u < 0.42 ? u * 14 : 5.8 + Math.pow((u - 0.42) / 0.58, 2) * 32);
        const a = u < 0.85 ? 0.90 : (1 - u) / 0.15 * 0.90;
        ctx.fillStyle = `rgba(165, 255, 65, ${a.toFixed(3)})`;
        ctx.beginPath(); ctx.ellipse(dx, y, 3.4, 5.2, 0, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    }

    // 4. FACIAL LIVING VFX (ALL 23 EYES E01–E23 — PIXEL-VERIFIED ±1px CENTERS & ZERO MOUTH OVERLAP!)
    if (eyeId === "E06") {
      // CYBER NEON VISOR: Sleek 22-deg sloped cyan/magenta anamorphic cinema lens flare!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(580, 330);
      ctx.rotate(0.036); // exact +2.1deg front cube slope
      const pulse = 0.55 + 0.35 * Math.sin(t * 3.1);
      const fl = ctx.createLinearGradient(-230, 0, 230, 0);
      fl.addColorStop(0, "rgba(0, 240, 255, 0)");
      fl.addColorStop(0.28, `rgba(0, 240, 255, ${(0.34 * pulse).toFixed(3)})`);
      fl.addColorStop(0.5, `rgba(255, 255, 255, ${(0.58 * pulse).toFixed(3)})`);
      fl.addColorStop(0.72, `rgba(255, 40, 175, ${(0.34 * pulse).toFixed(3)})`);
      fl.addColorStop(1, "rgba(255, 40, 175, 0)");
      ctx.fillStyle = fl;
      ctx.fillRect(-230, -3.0, 460, 6);
      // Moving specular glint along visor glass
      const vx = -140 + ((t * 115) % 280);
      this.drawCinemaStarGlint(ctx, vx, -3, 30, 0.70, "120, 248, 255");
      ctx.restore();
    } else if (eyeId === "E07") {
      // FUD PIXEL-LED MATRIX BAR: 22-deg sloped phosphor scan shimmer + smoked glass glare sweep!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(576, 332);
      ctx.rotate(0.032);
      const pulse = 0.48 + 0.32 * Math.sin(t * 4.2);
      const fl = ctx.createLinearGradient(-185, 0, 185, 0);
      fl.addColorStop(0, "rgba(204, 255, 0, 0)");
      fl.addColorStop(0.32, `rgba(204, 255, 0, ${(0.28 * pulse).toFixed(3)})`);
      fl.addColorStop(0.5, `rgba(255, 90, 145, ${(0.36 * pulse).toFixed(3)})`);
      fl.addColorStop(0.68, `rgba(204, 255, 0, ${(0.28 * pulse).toFixed(3)})`);
      fl.addColorStop(1, "rgba(204, 255, 0, 0)");
      ctx.fillStyle = fl;
      ctx.fillRect(-185, -3.0, 370, 6);
      // Sweeping glass catchlight across LED matrix bar
      const gx = -135 + ((t * 95) % 270);
      this.drawCinemaStarGlint(ctx, gx, -10, 26, 0.62, "204, 255, 110");
      ctx.restore();
    } else if (eyeId === "E03") {
      // LEICA SAPPHIRE CAMERA LENSES: Optical sapphire/emerald glass catchlight + pulsing red Leica REC tally dot!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const gp1 = Math.pow(0.5 + 0.5 * Math.sin(t * 2.4), 3);
      const gp2 = Math.pow(0.5 + 0.5 * Math.sin(t * 2.4 + 1.5), 3);
      this.drawCinemaStarGlint(ctx, 496, 326, 28 * (0.4 + gp1), 0.25 + 0.72 * gp1, "115, 255, 225", 0.35);
      this.drawCinemaStarGlint(ctx, 688, 328, 26 * (0.4 + gp2), 0.25 + 0.68 * gp2, "115, 255, 225", 0.35);
      // Blinking Leica red tally REC indicator glow locked onto exact red dots
      const rec = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 5.2));
      [[451, 321], [643, 325]].forEach(([rx, ry]) => {
        const rg = ctx.createRadialGradient(rx, ry, 0.5, rx, ry, 10);
        rg.addColorStop(0, `rgba(255, 48, 62, ${(0.88 * rec).toFixed(3)})`);
        rg.addColorStop(1, "rgba(255, 20, 40, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(rx, ry, 10, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    } else if (eyeId === "E04") {
      // 3D OBSIDIAN-BROW FURIOUS: Subtle warm smoldering volcanic amber-crimson iris shimmer!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const fp = 0.26 + 0.20 * Math.sin(t * 3.6);
      [[490, 348], [683, 351]].forEach(([ex, ey]) => {
        const fg = ctx.createRadialGradient(ex, ey, 2, ex, ey, 25);
        fg.addColorStop(0, `rgba(255, 130, 45, ${fp.toFixed(3)})`);
        fg.addColorStop(0.55, `rgba(255, 48, 22, ${(fp * 0.45).toFixed(3)})`);
        fg.addColorStop(1, "rgba(255, 30, 10, 0)");
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(ex, ey, 25, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    } else if (eyeId === "E08") {
      // CARAVAGGIO OIL COLLAGE: Delicate warm museum chiaroscuro catchlight shimmer on exact oil pupils!
      const p = Math.pow(0.5 + 0.5 * Math.sin(t * 1.8), 4);
      this.drawCinemaStarGlint(ctx, 505, 324, 14 * (0.4 + p), 0.14 + 0.42 * p, "255, 232, 185", 0.15);
      this.drawCinemaStarGlint(ctx, 653, 327, 14 * (0.4 + p), 0.14 + 0.40 * p, "255, 232, 185", 0.15);
    } else if (eyeId === "E09") {
      // MAGRITTE CLOUD COLLAGE: Surreal cerulean sky specular sparkle across exact cloud irises!
      const p = Math.pow(0.5 + 0.5 * Math.sin(t * 2.1 + 0.8), 4);
      this.drawCinemaStarGlint(ctx, 501, 324, 16 * (0.4 + p), 0.16 + 0.48 * p, "170, 230, 255", 0.2);
      this.drawCinemaStarGlint(ctx, 656, 327, 16 * (0.4 + p), 0.16 + 0.48 * p, "170, 230, 255", 0.2);
    } else if (eyeId === "E10") {
      // CABAL EMERALD LASERS: Pulsing luminous emerald energy bloom + crisp star glints over exact laser cores!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const pulse = 0.65 + 0.35 * Math.sin(t * 6.5);
      [[497, 317], [666, 322]].forEach(([ex, ey]) => {
        const g = ctx.createRadialGradient(ex, ey, 4, ex, ey, 44);
        g.addColorStop(0, `rgba(120, 255, 165, ${(0.55 * pulse).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(25, 235, 110, ${(0.28 * pulse).toFixed(3)})`);
        g.addColorStop(1, "rgba(0, 200, 90, 0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(ex, ey, 44, 0, Math.PI * 2); ctx.fill();
        this.drawCinemaStarGlint(ctx, ex, ey, 32 * pulse, 0.82, "120, 255, 165", 0.25);
      });
      ctx.restore();
    } else if (eyeId === "E11") {
      // SHERWOOD 24K MONOCLE & GLITCH SKULL: Rotating emerald HUD reticle dead-center on crosshair (493.5, 326.0) in 22° lens plane + cyan glitch spark on skull!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(493.5, 326.0);
      ctx.scale(0.95, 1.0); // exact 22° monocle lens plane foreshortening
      ctx.rotate(t * 0.95);
      ctx.strokeStyle = "rgba(130, 255, 155, 0.58)";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([10, 9]);
      ctx.beginPath(); ctx.arc(0, 0, 39, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      const gp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.6), 3);
      this.drawCinemaStarGlint(ctx, 454, 286, 22 * (0.4 + gp), 0.22 + 0.68 * gp, "255, 224, 128");
      this.drawCinemaStarGlint(ctx, 684, 327, 20 * (0.35 + gp), 0.18 + 0.58 * gp, "125, 248, 255");
    } else if (eyeId === "E05") {
      // 3D CRYSTAL HYPNO ORBS: Pulsing concentric lime-emerald hypnotic rings from exact spiral centers!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      [[492, 329], [682, 332]].forEach(([ex, ey]) => {
        ctx.save();
        ctx.translate(ex, ey);
        ctx.scale(0.94, 1.0);
        for (let r = 0; r < 2; r++) {
          const rp = (t * 0.75 + r * 0.5) % 1.0;
          ctx.strokeStyle = `rgba(185, 255, 45, ${((1 - rp) * 0.55).toFixed(3)})`;
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.arc(0, 0, 14 + rp * 34, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      });
      ctx.restore();
    } else if (eyeId === "E12") {
      // LIP GAZE: Delicate whispered words ("psst", "it's over", "trust me") drifting softly from the crimson lips!
      const words = ["psst", "it's over", "trust me"];
      ctx.save();
      ctx.font = "italic 600 12px Georgia, serif";
      ctx.textAlign = "center";
      [[496, 328], [686, 329]].forEach(([lx, ly], side) => {
        const u = (t * 0.28 + side * 0.48) % 1.0;
        const wIdx = Math.floor((t * 0.28 + side * 0.48)) % words.length;
        const wx = lx + (side === 0 ? -1 : 1) * (24 + u * 26) + Math.sin(t * 2.2 + side) * 4;
        const wy = ly - 24 - u * 32;
        const wa = Math.sin(u * Math.PI) * 0.74;
        ctx.fillStyle = `rgba(255, 210, 220, ${wa.toFixed(3)})`;
        ctx.shadowColor = "rgba(180, 15, 45, 0.75)";
        ctx.shadowBlur = 6;
        ctx.fillText(words[wIdx], wx, wy);
      });
      ctx.restore();
      const lg = Math.pow(0.5 + 0.5 * Math.sin(t * 2.1), 4);
      this.drawCinemaStarGlint(ctx, 480, 294, 16 * (0.4 + lg), 0.16 + 0.52 * lg, "255, 220, 228");
      this.drawCinemaStarGlint(ctx, 672, 295, 16 * (0.4 + lg), 0.16 + 0.52 * lg, "255, 220, 228");
    } else if (eyeId === "E14") {
      // SQUARE PUPIL STARE: Live 60fps blinking CRT cursor strictly inside each exact 20x20 black square pupil typing "SELL"!
      const cyc = t % 4.6;
      const word = "SELL";
      let shown = "";
      if (cyc > 1.8 && cyc < 3.8) {
        const chars = Math.min(4, Math.floor((cyc - 1.8) / 0.24) + 1);
        shown = word.slice(0, chars);
      }
      const blinkOn = Math.floor(t * 3.0) % 2 === 0;
      [[492, 336], [684, 339]].forEach(([px, py]) => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(px - 9.5, py - 9.5, 19, 19);
        ctx.clip();
        ctx.font = "bold 7.5px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(95, 255, 138, 0.94)";
        ctx.shadowColor = "rgba(0, 255, 100, 0.85)";
        ctx.shadowBlur = 4;
        if (shown) {
          ctx.fillText(shown, px, py + 0.5);
        } else if (blinkOn) {
          ctx.fillRect(px - 2.4, py - 4.2, 4.8, 8.4);
        }
        ctx.restore();
      });
    } else if (eyeId === "E15") {
      // DROWNING WINDOW: Rising underwater air bubbles + shimmering aqua caustics strictly inside both circular glass portholes!
      [[483, 338], [675, 340]].forEach(([gx, gy], side) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(gx, gy, 49, 0, Math.PI * 2);
        ctx.clip();
        // Shimmering aqua water caustic band across lower half of porthole
        ctx.globalCompositeOperation = "lighter";
        const ca = 0.16 + 0.08 * Math.sin(t * 3.2 + side * 1.4);
        const wg = ctx.createLinearGradient(gx - 48, gy + 4, gx + 48, gy + 38);
        wg.addColorStop(0, "rgba(80, 220, 255, 0)");
        wg.addColorStop(0.5, `rgba(135, 242, 255, ${ca.toFixed(3)})`);
        wg.addColorStop(1, "rgba(80, 220, 255, 0)");
        ctx.fillStyle = wg;
        ctx.fillRect(gx - 49, gy + 4 + Math.sin(t * 2.5 + side) * 3, 98, 22);
        // Rising glistening underwater air bubbles inside the porthole!
        for (let k = 0; k < 7; k++) {
          const s = this.vfxSeeds[k + side * 6];
          const u = (t * (0.42 + s.spd * 0.22) + s.v) % 1.0;
          const bx = gx + (s.u - 0.5) * 66 + Math.sin(t * 4.2 + s.ph) * 4;
          const by = gy + 44 - u * 86;
          const br = 1.6 + s.r * 2.4;
          const ba = Math.sin(u * Math.PI) * 0.85;
          ctx.strokeStyle = `rgba(215, 250, 255, ${ba.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = `rgba(255, 255, 255, ${(ba * 0.75).toFixed(3)})`;
          ctx.beginPath(); ctx.arc(bx - br * 0.35, by - br * 0.35, br * 0.3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
        // Wet chrome porthole catchlight glint
        const gp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.3 + side * 1.5), 4);
        this.drawCinemaStarGlint(ctx, gx - 26, gy - 26, 16 * (0.35 + gp), 0.18 + 0.58 * gp, "215, 248, 255");
      });
    } else if (eyeId === "E16") {
      // SATURN RING DOUBT: Tiny glowing mini moon-eyeball orbiting along the exact tilted Saturn letter rings!
      ctx.save();
      [[486, 338, 0], [678, 340, 2.4]].forEach(([cx, cy, ph]) => {
        const a = t * 1.15 + ph;
        const ox = cx + Math.cos(a) * 70;
        const oy = cy + Math.sin(a) * 16 - Math.cos(a) * 21;
        const inFront = Math.sin(a) > -0.15;
        if (inFront) {
          ctx.save();
          ctx.shadowColor = "rgba(255, 224, 130, 0.75)";
          ctx.shadowBlur = 8;
          ctx.fillStyle = "#f4f6fa";
          ctx.beginPath(); ctx.arc(ox, oy, 5.8, 0, Math.PI * 2); ctx.fill();
          const blink = ((t * 0.55 + ph) % 1.0) > 0.92;
          if (!blink) {
            ctx.fillStyle = "#162448";
            ctx.beginPath(); ctx.arc(ox + 1.1, oy, 2.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.beginPath(); ctx.arc(ox + 0.3, oy - 1.0, 0.95, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.strokeStyle = "#3a4052";
            ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(ox - 3.8, oy); ctx.lineTo(ox + 3.8, oy); ctx.stroke();
          }
          ctx.restore();
        }
      });
      ctx.restore();
    } else if (eyeId === "E17") {
      // TRIPLE REPTILE STACK: Sequential amber-emerald reptilian iris glint cascading across exact compacted 3 rows!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const activeRow = Math.floor(t * 2.2) % 3;
      const rows = [
        [[485, 250], [674, 253]],
        [[485, 313], [674, 316]],
        [[485, 376], [674, 379]],
      ];
      rows[activeRow].forEach(([ex, ey]) => {
        const rg = ctx.createRadialGradient(ex, ey, 3, ex, ey, 26);
        rg.addColorStop(0, "rgba(195, 255, 85, 0.40)");
        rg.addColorStop(0.6, "rgba(120, 230, 45, 0.16)");
        rg.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.ellipse(ex, ey, 26, 18, 0, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    } else if (eyeId === "E19") {
      // SPORE LIDS: Delicate glowing bioluminescent spores drifting gently above the mossy eyelid mushrooms (clear of hats)!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 12; i++) {
        const s = this.vfxSeeds[i + 2];
        const life = (t * 0.34 * s.spd + s.v) % 1.0;
        const side = i % 2 === 0 ? 485 : 678;
        const sx = side + (s.u - 0.5) * 96 + Math.sin(t * 2.2 + s.ph) * 10;
        const sy = 270 - life * 46;
        const sa = Math.sin(life * Math.PI) * 0.80;
        ctx.fillStyle = i % 3 === 0 ? `rgba(110, 255, 235, ${sa.toFixed(3)})` : `rgba(255, 224, 125, ${sa.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(sx, sy, 1.5 + s.r * 1.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (eyeId === "E20") {
      // PITCHFORK MOB IRIS: Flickering fiery torch embers strictly inside exact iris mob rings + calm aqua center teardrop glow!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      [[494, 338], [686, 340]].forEach(([cx, cy], side) => {
        for (let k = 0; k < 6; k++) {
          const ang = (k / 6) * Math.PI * 2 + Math.sin(t * 2.0 + k) * 0.12;
          const flick = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 14.0 + k * 2.3 + side));
          const fx = cx + Math.cos(ang) * 20;
          const fy = cy + Math.sin(ang) * 20;
          const tg = ctx.createRadialGradient(fx, fy, 0.5, fx, fy, 8.5);
          tg.addColorStop(0, `rgba(255, 215, 100, ${(0.58 * flick).toFixed(3)})`);
          tg.addColorStop(1, "rgba(255, 95, 15, 0)");
          ctx.fillStyle = tg;
          ctx.beginPath(); ctx.arc(fx, fy, 8.5, 0, Math.PI * 2); ctx.fill();
        }
        // Serene soft aqua glow strictly on the single calm teardrop inside the center pupil
        const cg = ctx.createRadialGradient(cx, cy, 1, cx, cy, 11);
        cg.addColorStop(0, "rgba(130, 235, 255, 0.45)");
        cg.addColorStop(1, "rgba(0, 180, 255, 0)");
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    } else if (eyeId === "E21") {
      // TEAR CITY SNOW GLOBES: Falling teardrop snow strictly inside exact glass domes + disco ball glint at exact top!
      [[485, 339], [676, 341]].forEach(([gx, gy], side) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(gx, gy, 52, 0, Math.PI * 2);
        ctx.clip();
        ctx.globalCompositeOperation = "lighter";
        const au = 0.15 + 0.09 * Math.sin(t * 2.4 + side);
        const ag = ctx.createRadialGradient(gx, gy - 26, 4, gx, gy - 20, 46);
        ag.addColorStop(0, `rgba(85, 255, 190, ${au.toFixed(3)})`);
        ag.addColorStop(0.6, `rgba(180, 85, 255, ${(au * 0.65).toFixed(3)})`);
        ag.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = ag;
        ctx.fillRect(gx - 54, gy - 54, 108, 108);
        for (let k = 0; k < 10; k++) {
          const s = this.vfxSeeds[k + side * 7];
          const u = (t * (0.28 + s.spd * 0.16) + s.v) % 1.0;
          const sx = gx + (s.u - 0.5) * 82 + Math.sin(t * 2.0 + s.ph) * 6;
          const sy = gy - 46 + u * 92;
          const sa = Math.sin(u * Math.PI) * 0.82;
          ctx.fillStyle = `rgba(210, 245, 255, ${sa.toFixed(3)})`;
          ctx.beginPath(); ctx.ellipse(sx, sy, 1.5, 2.6, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
        // Tiny sparkling disco-ball catchlight locked directly onto the mini disco ball!
        const dp = Math.pow(0.5 + 0.5 * Math.sin(t * 4.5 + side * 1.8), 4);
        this.drawCinemaStarGlint(ctx, gx, gy - 35, 15 * (0.35 + dp), 0.22 + 0.72 * dp, "220, 248, 255");
      });
    } else if (eyeId === "E22") {
      // SUNNY-SIDE PANIC: Nervous glistening sweat droplets sliding softly down resized outer egg rims (clear of mouth)!
      ctx.save();
      [[446, 296], [716, 301]].forEach(([sx, sy], i) => {
        const u = (t * 0.50 + i * 0.45) % 1.0;
        const dy = sy + u * 48;
        const da = Math.sin(u * Math.PI) * 0.80;
        ctx.fillStyle = `rgba(235, 250, 255, ${da.toFixed(3)})`;
        ctx.beginPath(); ctx.ellipse(sx, dy, 2.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    } else if (eyeId === "E23") {
      // STITCHED / WIDE OPEN: Seamless frantic micro-jittering pinpoint pupil at exact right iris center (683.7, 333.0) — ZERO double pupil!
      const cx = 683.7, cy = 333.0;
      const jx = Math.sin(t * 47.0) * 1.8 + Math.cos(t * 73.0) * 1.0;
      const jy = Math.cos(t * 53.0) * 1.7 + Math.sin(t * 67.0) * 0.9;
      const px = cx + jx;
      const py = cy + jy;
      ctx.save();
      // Smoothly feathered iris-matched cover (exact sampled RGB 140,150,159) hiding static pupil with ZERO flat circle seam!
      const cover = ctx.createRadialGradient(cx, cy, 4.5, cx, cy, 12.2);
      cover.addColorStop(0.0, "rgba(132, 146, 158, 1.0)");
      cover.addColorStop(0.65, "rgba(140, 150, 159, 0.96)");
      cover.addColorStop(1.0, "rgba(140, 150, 159, 0.0)");
      ctx.fillStyle = cover;
      ctx.beginPath(); ctx.arc(cx, cy, 12.2, 0, Math.PI * 2); ctx.fill();
      // Crisp trembling pinpoint black pupil + specular cornea dot
      ctx.fillStyle = "#06080c";
      ctx.beginPath(); ctx.arc(px, py, 5.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      ctx.beginPath(); ctx.arc(px - 1.7, py - 1.9, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (eyeId === "E01") {
      // 3D CERAMIC GLASS ALERT: Subtle wet-cornea glossy catchlight glints breathing with life!
      const p = Math.pow(0.5 + 0.5 * Math.sin(t * 2.1), 4);
      this.drawCinemaStarGlint(ctx, 485, 326, 16 * (0.4 + p * 0.6), 0.18 + 0.52 * p, "235, 248, 255", 0.2);
      this.drawCinemaStarGlint(ctx, 676, 328, 16 * (0.4 + p * 0.6), 0.18 + 0.52 * p, "235, 248, 255", -0.2);
    } else if (eyeId === "E02") {
      // 3D HEAVY-LIDDED DEADPAN: Slow lazy porcelain-lid specular rim shimmer!
      const p = Math.pow(0.5 + 0.5 * Math.sin(t * 1.4 + 0.8), 5);
      this.drawCinemaStarGlint(ctx, 488, 348, 14 * (0.35 + p * 0.65), 0.14 + 0.45 * p, "225, 242, 255", 0.1);
      this.drawCinemaStarGlint(ctx, 680, 350, 14 * (0.35 + p * 0.65), 0.14 + 0.45 * p, "225, 242, 255", -0.1);
    } else if (eyeId === "E13") {
      // ZIPPER PEEK: Metallic glint sliding along the exact parabolic arc of the top zipper teeth + pull-tab shine!
      const u = 0.5 + 0.5 * Math.sin(t * 1.8);
      const zx = 400 + u * 290;
      const zy = 286 + Math.pow((zx - 545) / 165, 2) * 38;
      this.drawCinemaStarGlint(ctx, zx, zy, 20, 0.62, "235, 244, 255", 0.35);
      const pullP = Math.pow(0.5 + 0.5 * Math.sin(t * 2.6 + 1.2), 4);
      this.drawCinemaStarGlint(ctx, 751, 342, 18 * (0.4 + pullP), 0.22 + 0.62 * pullP, "255, 245, 220");
    } else if (eyeId === "E18") {
      // PANIC SPRINTERS: Tiny cartoon white speed-dust puffs kicking up cleanly behind both resized eyeball sneakers!
      ctx.save();
      [[450, 396], [725, 396]].forEach(([sx, sy], side) => {
        for (let k = 0; k < 3; k++) {
          const u = (t * 1.9 + k / 3.0 + side * 0.4) % 1.0;
          const dx = sx + (side === 0 ? -1 : 1) * (4 + u * 22);
          const dy = sy - u * 14 + Math.sin(t * 8 + k) * 2.5;
          const r = 2.8 + u * 4.8;
          const a = Math.sin(u * Math.PI) * 0.50;
          ctx.fillStyle = `rgba(240, 246, 252, ${a.toFixed(3)})`;
          ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.restore();
    }

    if (mouthId === "M04") {
      // FUD STOGIE GRIN: Glowing breathing orange coal ember + curling volumetric cigarette smoke wisps!
      const cx = 696, cy = 476;
      ctx.save();
      // Pulsing orange coal glow
      ctx.globalCompositeOperation = "lighter";
      const glow = 0.55 + 0.42 * Math.sin(t * 2.6);
      const eg = ctx.createRadialGradient(cx, cy, 1, cx, cy, 24);
      eg.addColorStop(0, `rgba(255, 240, 160, ${(0.92 * glow).toFixed(3)})`);
      eg.addColorStop(0.38, `rgba(255, 92, 20, ${(0.72 * glow).toFixed(3)})`);
      eg.addColorStop(1, "rgba(255, 40, 0, 0)");
      ctx.fillStyle = eg;
      ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // 14 Layered soft curling volumetric wisps of smoke drifting upward from ember!
      ctx.save();
      for (let i = 0; i < 14; i++) {
        const prog = ((t * 0.34 + i / 14.0) % 1.0);
        const sx = cx + 6 + prog * 62 + Math.sin(prog * 6.5 + t * 2.2 + i) * (8 + prog * 22);
        const sy = cy - 4 - prog * 175;
        const sr = 6 + prog * 30;
        const sa = Math.sin(prog * Math.PI) * 0.24;
        const smg = ctx.createRadialGradient(sx, sy, 1, sx, sy, sr);
        smg.addColorStop(0, `rgba(225, 238, 248, ${sa.toFixed(3)})`);
        smg.addColorStop(0.55, `rgba(175, 196, 214, ${(sa * 0.45).toFixed(3)})`);
        smg.addColorStop(1, "rgba(150, 175, 195, 0)");
        ctx.fillStyle = smg;
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (mouthId === "M03") {
      // 24K GOLD GRILL: Crisp sequential 4-point diamond bling twinkle!
      const p = Math.pow(0.5 + 0.5 * Math.sin(t * 2.8), 6);
      const tx = 532 + ((Math.floor(t * 0.85) * 37) % 110);
      this.drawCinemaStarGlint(ctx, tx, 452, 34 * (0.35 + p), 0.15 + 0.85 * p, "255, 240, 155", 0.2);
    } else if (mouthId === "M06") {
      // COPIUM OXYGEN RESPIRATOR: Rhythmic exhaled neon-mint COPIUM vapor puffs!
      ctx.save();
      for (let i = 0; i < 10; i++) {
        const prog = (t * 0.42 + i / 10.0) % 1.0;
        const side = (i % 2 === 0 ? -1 : 1);
        const vx = 582 + side * (14 + prog * 48) + Math.sin(t * 2.4 + i) * 8;
        const vy = 456 + prog * 28 - prog * prog * 46;
        const vr = 7 + prog * 22;
        const va = Math.sin(prog * Math.PI) * 0.28;
        const vg = ctx.createRadialGradient(vx, vy, 1, vx, vy, vr);
        vg.addColorStop(0, `rgba(90, 255, 185, ${va.toFixed(3)})`);
        vg.addColorStop(0.6, `rgba(20, 215, 130, ${(va * 0.45).toFixed(3)})`);
        vg.addColorStop(1, "rgba(0, 180, 100, 0)");
        ctx.fillStyle = vg;
        ctx.beginPath(); ctx.arc(vx, vy, vr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (mouthId === "M07") {
      // CABAL NDA GOLD WAX-SEAL: Pulsing emerald occult eye glint on the 24K wax medallion!
      const p = Math.pow(0.5 + 0.5 * Math.sin(t * 2.4), 3);
      this.drawCinemaStarGlint(ctx, 583, 452, 26 * (0.4 + p), 0.25 + 0.72 * p, "140, 255, 120", 0.3);
    } else if (mouthId === "M08") {
      // VVS DIAMOND-HANDS GRILL: Prismatic cyan-white sequential VVS diamond sparkles!
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 3.4), 5);
      const p2 = Math.pow(0.5 + 0.5 * Math.sin(t * 3.4 + 2.1), 5);
      const x1 = 524 + ((Math.floor(t * 1.1) * 43) % 118);
      const x2 = 524 + ((Math.floor(t * 1.1 + 3) * 31) % 118);
      this.drawCinemaStarGlint(ctx, x1, 444, 34 * (0.35 + p1), 0.20 + 0.85 * p1, "190, 248, 255", 0.25);
      this.drawCinemaStarGlint(ctx, x2, 462, 28 * (0.35 + p2), 0.20 + 0.80 * p2, "255, 225, 255", -0.2);
    } else if (mouthId === "M09") {
      // ROBINHOOD 4663 TICKER TAPE: Neon-lime green arrow pulse on receipt!
      const p = Math.pow(0.5 + 0.5 * Math.sin(t * 3.2), 3);
      this.drawCinemaStarGlint(ctx, 616, 474, 24 * (0.4 + p), 0.25 + 0.70 * p, "204, 255, 60");
    } else if (mouthId === "M10") {
      // FALLOUT TUNNEL: Pulsing radioactive trefoil core + glowing motes sucked inward into the black hole!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const pulse = 0.55 + 0.45 * Math.sin(t * 3.4);
      const rg = ctx.createRadialGradient(578, 468, 2, 578, 468, 52);
      rg.addColorStop(0, `rgba(180, 255, 90, ${(0.42 * pulse).toFixed(3)})`);
      rg.addColorStop(0.5, `rgba(70, 235, 60, ${(0.20 * pulse).toFixed(3)})`);
      rg.addColorStop(1, "rgba(20, 180, 30, 0)");
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(578, 468, 52, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 8; i++) {
        const prog = (t * 0.55 + i / 8.0) % 1.0;
        const ang = i * 0.785 + t * 0.9;
        const rad = (1.0 - prog) * 56;
        const mx = 578 + Math.cos(ang) * rad * 1.45;
        const my = 468 + Math.sin(ang) * rad * 0.55;
        const ma = Math.sin(prog * Math.PI) * 0.82;
        ctx.fillStyle = `rgba(195, 255, 110, ${ma.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(mx, my, 1.5 + (1 - prog) * 1.6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (mouthId === "M11") {
      // ATOMIC DISCO MOUTH: Twinkling silver mirror-ball disco glints + radioactive planet pulse!
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 4.2), 5);
      const p2 = Math.pow(0.5 + 0.5 * Math.sin(t * 3.6 + 1.8), 4);
      this.drawCinemaStarGlint(ctx, 578, 464, 24 * (0.35 + p1), 0.25 + 0.75 * p1, "235, 250, 255", t * 0.5);
      this.drawCinemaStarGlint(ctx, 622, 468, 18 * (0.35 + p2), 0.20 + 0.70 * p2, "145, 255, 95", -0.3);
    } else if (mouthId === "M12") {
      // MUTANT EYE TEETH MAW: Tiny dark flies buzzing & darting around mouth corners!
      ctx.save();
      const corners = [[466, 442], [712, 434], [472, 496], [708, 488]];
      for (let i = 0; i < corners.length; i++) {
        const [bx, by] = corners[i];
        const fx = bx + Math.sin(t * (7.2 + i * 1.1) + i * 2.1) * 9;
        const fy = by + Math.cos(t * (8.5 + i * 0.9) + i) * 6;
        ctx.fillStyle = "rgba(18, 20, 18, 0.85)";
        ctx.beginPath(); ctx.ellipse(fx, fy, 3.2, 2.0, Math.sin(t * 9 + i) * 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(215, 235, 220, 0.55)";
        const wing = Math.sin(t * 46 + i * 3) * 1.8;
        ctx.beginPath(); ctx.ellipse(fx - 1.5, fy - 2.0 + wing * 0.3, 2.6, 1.1, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(fx + 1.5, fy - 2.0 - wing * 0.3, 2.6, 1.1, 0.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (mouthId === "M13") {
      // TOXIC TAPE OCEAN: Rising yellow-green radioactive foam micro-bubbles inside the wave trough!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 7; i++) {
        const prog = (t * 0.48 + i / 7.0) % 1.0;
        const bx = 508 + ((i * 29) % 146) + Math.sin(t * 3.0 + i) * 5;
        const by = 500 - prog * 34;
        const br = 1.6 + Math.sin(prog * Math.PI) * 2.4;
        const ba = Math.sin(prog * Math.PI) * 0.72;
        ctx.fillStyle = `rgba(210, 255, 85, ${ba.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (mouthId === "M14") {
      // FLY SWARM EYE MOUTH: Geiger-green iris pulse + darting miniature buzzing flies!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const gp = 0.45 + 0.55 * Math.sin(t * 3.1);
      const ig = ctx.createRadialGradient(586, 456, 2, 586, 456, 30);
      ig.addColorStop(0, `rgba(170, 255, 80, ${(0.34 * gp).toFixed(3)})`);
      ig.addColorStop(1, "rgba(70, 220, 40, 0)");
      ctx.fillStyle = ig;
      ctx.beginPath(); ctx.arc(586, 456, 30, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.save();
      for (let i = 0; i < 5; i++) {
        const ang = t * (1.8 + (i % 2) * 0.6) + i * 1.25;
        const fx = 586 + Math.cos(ang) * (88 + Math.sin(t * 4.5 + i) * 10);
        const fy = 456 + Math.sin(ang) * (54 + Math.cos(t * 5.2 + i) * 8);
        ctx.fillStyle = "rgba(18, 20, 18, 0.88)";
        ctx.beginPath(); ctx.ellipse(fx, fy, 3.0, 1.9, ang, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(215, 240, 215, 0.50)";
        ctx.beginPath(); ctx.ellipse(fx, fy - 2.2, 2.8, 1.0, 0.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (mouthId === "M15") {
      // MUTANT HAND ESCALATOR: Glossy thick yellow-green pus droplets forming & falling from fingertips!
      ctx.save();
      const tips = [[698, 566], [719, 578], [628, 514]];
      for (let i = 0; i < tips.length; i++) {
        const [tx, ty] = tips[i];
        const prog = (t * 0.44 + i * 0.33) % 1.0;
        const dy = prog < 0.35 ? prog * 14 : 4.9 + Math.pow((prog - 0.35) / 0.65, 2) * 46;
        const da = prog < 0.85 ? 0.88 : (1.0 - prog) / 0.15 * 0.88;
        ctx.fillStyle = `rgba(192, 224, 58, ${da.toFixed(3)})`;
        ctx.beginPath(); ctx.ellipse(tx, ty + dy, 2.8, 4.4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(248, 255, 190, ${(da * 0.75).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(tx - 0.9, ty + dy - 1.3, 1.0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (mouthId === "M16") {
      // HAZARD MEGAPHONE PILE: Pulsing translucent hazard-yellow acoustic shockwave rings!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 3; i++) {
        const prog = (t * 0.75 + i / 3.0) % 1.0;
        const rx = 24 + prog * 42;
        const ry = 28 + prog * 48;
        const sa = Math.sin(prog * Math.PI) * 0.38;
        ctx.strokeStyle = `rgba(255, 225, 48, ${sa.toFixed(3)})`;
        ctx.lineWidth = 2.4 * (1 - prog * 0.5);
        ctx.beginPath();
        ctx.ellipse(638 + prog * 34, 456 + prog * 8, rx * 0.62, ry, -0.18, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    } else if (mouthId === "M17") {
      // OUT-OF-HOPE VOID: Subtle fluorescent vending-window flicker + radiation sticker sheen!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const flk = (Math.sin(t * 23.0) > 0.92) ? 0.22 : (0.06 + 0.04 * Math.sin(t * 4.0));
      ctx.fillStyle = `rgba(230, 255, 245, ${flk.toFixed(3)})`;
      ctx.fillRect(508, 444, 152, 46);
      ctx.restore();
      const sp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.6), 4);
      this.drawCinemaStarGlint(ctx, 694, 492, 18 * (0.35 + sp), 0.18 + 0.62 * sp, "255, 232, 70", 0.2);
    } else if (mouthId === "M18") {
      // ROTTEN BIRTHDAY BALLOON: Live swaying & flickering bright toxic-green real candle flames on the teeth!
      const pv = state.pvfxSheets || {};
      const greenImg = pv.candle_green && pv.candle_green.img;
      const candles = [516, 535, 554, 573, 592, 611, 630];
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < candles.length; i++) {
        const cx = candles[i];
        const cy = 468 + Math.sin(i * 0.8) * 3;
        const sway = Math.sin(t * (7.5 + i * 1.1) + i * 2.1) * 0.28;
        const sy = 0.82 + 0.30 * Math.sin(t * (11.0 + i * 1.7) + i * 2.3);
        if (greenImg) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.transform(1.0, 0, sway, sy, 0, 0);
          ctx.globalAlpha = 0.85;
          ctx.drawImage(greenImg, -9, -22, 18, 24);
          ctx.restore();
        } else {
          const fg = ctx.createRadialGradient(cx, cy - 4, 1, cx, cy - 4, 10 * sy);
          fg.addColorStop(0, "rgba(235, 255, 195, 0.72)");
          fg.addColorStop(0.5, "rgba(110, 255, 70, 0.46)");
          fg.addColorStop(1, "rgba(40, 220, 30, 0)");
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.arc(cx, cy - 4, 10 * sy, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    } else if (mouthId === "M19") {
      // QUARANTINE LETTERBOX: Glowing radioactive green stain pulse + slow toxic drip from envelope corner!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const gp = 0.45 + 0.55 * Math.sin(t * 2.8);
      const sg = ctx.createRadialGradient(692, 502, 2, 692, 502, 26);
      sg.addColorStop(0, `rgba(160, 255, 80, ${(0.38 * gp).toFixed(3)})`);
      sg.addColorStop(1, "rgba(60, 220, 40, 0)");
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(692, 502, 26, 0, Math.PI * 2); ctx.fill();
      const prog = (t * 0.36) % 1.0;
      const dy = prog < 0.45 ? prog * 10 : 4.5 + Math.pow((prog - 0.45) / 0.55, 2) * 28;
      const da = prog < 0.86 ? 0.86 : (1.0 - prog) / 0.14 * 0.86;
      ctx.fillStyle = `rgba(145, 255, 72, ${da.toFixed(3)})`;
      ctx.beginPath(); ctx.ellipse(706, 514 + dy, 2.6, 4.0, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (mouthId === "M20") {
      // RADIOACTIVE CURTAIN CLAM: Breathing theatrical spotlight beam + glowing green pearl aura!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const pp = 0.52 + 0.48 * Math.sin(t * 2.6);
      const pg = ctx.createRadialGradient(581, 466, 2, 581, 466, 30);
      pg.addColorStop(0, `rgba(170, 255, 110, ${(0.50 * pp).toFixed(3)})`);
      pg.addColorStop(0.55, `rgba(60, 235, 80, ${(0.24 * pp).toFixed(3)})`);
      pg.addColorStop(1, "rgba(20, 180, 40, 0)");
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(581, 466, 30, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      this.drawCinemaStarGlint(ctx, 581, 462, 18 * (0.4 + pp * 0.6), 0.22 + 0.55 * pp, "165, 255, 120", 0.1);
    } else if (mouthId === "M21") {
      // PUTRID PACIFIER: Glistening glowing toxic-green teardrop pulse + tiny circling fly!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const dp = 0.5 + 0.5 * Math.sin(t * 2.9);
      const dg = ctx.createRadialGradient(548, 502, 1, 548, 502, 16);
      dg.addColorStop(0, `rgba(165, 255, 80, ${(0.45 * dp).toFixed(3)})`);
      dg.addColorStop(1, "rgba(60, 220, 40, 0)");
      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.arc(548, 502, 16, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.save();
      const fx = 696 + Math.cos(t * 3.8) * 10;
      const fy = 446 + Math.sin(t * 5.4) * 7;
      ctx.fillStyle = "rgba(18, 20, 18, 0.85)";
      ctx.beginPath(); ctx.ellipse(fx, fy, 3.0, 1.9, Math.sin(t * 4) * 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(220, 238, 220, 0.52)";
      ctx.beginPath(); ctx.ellipse(fx, fy - 2.0, 2.8, 1.0, 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (mouthId === "M01") {
      // OG SNAGGLETOOTH: Classic periodic cartoon enamel sparkle on the upper snaggletooth!
      const p = Math.pow(0.5 + 0.5 * Math.sin(t * 2.2), 6);
      this.drawCinemaStarGlint(ctx, 548, 444, 24 * (0.3 + p * 0.7), 0.14 + 0.78 * p, "255, 255, 245", 0.25);
    } else if (mouthId === "M02") {
      // DEADPAN CHROME BAR: Sleek horizontal mirror-chrome specular sweep across the steel bar!
      const u = (t * 0.55) % 1.0;
      const sx = 502 + u * 168;
      const a = Math.sin(u * Math.PI);
      this.drawCinemaStarGlint(ctx, sx, 464, 22 * (0.4 + a * 0.6), 0.75 * a, "220, 248, 255", 0.3);
    } else if (mouthId === "M05") {
      // HEAVY CHROME ZIPPER: Sequential steel zipper-teeth glints + metallic pull-tab shine!
      const u = (t * 0.62) % 1.0;
      const sx = 445 + u * 270;
      const a = Math.sin(u * Math.PI);
      this.drawCinemaStarGlint(ctx, sx, 468, 20, 0.72 * a, "230, 245, 255", 0.4);
      const pp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.4 + 1.0), 4);
      this.drawCinemaStarGlint(ctx, 756, 514, 22 * (0.4 + pp), 0.20 + 0.68 * pp, "240, 250, 255", -0.2);
    }

    // 5. OUTFIT HARDWARE LIVING VFX (O03, O05, O06, O07)
    if (outId === "O03") {
      // CYBER CAUTION: Subtle cyan power-tube electric shimmer + micro spark
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const sp = 0.25 + 0.20 * Math.sin(t * 4.8);
      const tg = ctx.createRadialGradient(738, 608, 8, 738, 608, 68);
      tg.addColorStop(0, `rgba(0, 245, 255, ${sp.toFixed(3)})`);
      tg.addColorStop(1, "rgba(0, 245, 255, 0)");
      ctx.fillStyle = tg;
      ctx.beginPath(); ctx.arc(738, 608, 68, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (outId === "O07") {
      // SERVER RACK: Crisp blinking rack telemetry LEDs!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const blink1 = Math.sin(t * 7.2) > 0.0;
      const blink2 = Math.sin(t * 11.4 + 1.2) > 0.15;
      [[428, 602, blink1 ? "255, 42, 72" : "180, 255, 40"], [428, 622, blink2 ? "45, 255, 165" : "255, 190, 40"]].forEach(([lx, ly, col]) => {
        const lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, 14);
        lg.addColorStop(0, `rgba(${col}, 0.85)`);
        lg.addColorStop(1, `rgba(${col}, 0)`);
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.arc(lx, ly, 14, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    } else if (outId === "O05") {
      // BAROQUE ARMOR: Warm gold filigree star glint
      const bp = Math.pow(0.5 + 0.5 * Math.sin(t * 1.9 + 1.4), 5);
      this.drawCinemaStarGlint(ctx, 438, 540, 28 * (0.4 + bp), 0.18 + 0.68 * bp, "255, 232, 138");
    } else if (outId === "O01") {
      // WALL ST BLAZER: Crisp gold pocket-watch chain & crimson pocket-square specular glints!
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 2.2), 5);
      const p2 = Math.pow(0.5 + 0.5 * Math.sin(t * 2.2 + 2.4), 5);
      this.drawCinemaStarGlint(ctx, 752, 660, 24 * (0.35 + p1), 0.18 + 0.70 * p1, "255, 228, 128", 0.25);
      this.drawCinemaStarGlint(ctx, 742, 578, 18 * (0.35 + p2), 0.16 + 0.58 * p2, "255, 110, 125", -0.2);
    } else if (outId === "O02") {
      // 24K CUBAN CHAIN & RIG: Cascading diamond-cut Cuban link sparkles + $FUD medallion bling!
      const u = (t * 0.48) % 1.0;
      const cx = 250 + u * 520;
      const cy = 508 + Math.sin(u * Math.PI) * 28;
      this.drawCinemaStarGlint(ctx, cx, cy, 26, Math.sin(u * Math.PI) * 0.85, "255, 236, 138", 0.2);
      const mp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.8 + 1.1), 4);
      this.drawCinemaStarGlint(ctx, 402, 566, 28 * (0.35 + mp), 0.22 + 0.74 * mp, "255, 242, 175", -0.15);
    } else if (outId === "O04") {
      // 1929 DADA NEWSPRINT TRENCH: Brass belt-buckle catchlight + subtle vintage newsprint dust motes!
      const bp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.0 + 0.6), 4);
      this.drawCinemaStarGlint(ctx, 594, 756, 24 * (0.4 + bp), 0.20 + 0.68 * bp, "255, 225, 145");
      ctx.save();
      for (let i = 0; i < 4; i++) {
        const u = (t * 0.30 + i * 0.25) % 1.0;
        const px = 290 + ((i * 140) % 450) + Math.sin(t * 1.8 + i) * 12;
        const py = 740 - u * 160;
        ctx.fillStyle = `rgba(245, 226, 185, ${(Math.sin(u * Math.PI) * 0.35).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(px, py, 2.0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (outId === "O06") {
      // 1984 MAC CRT CHASSIS: Blinking green 3.5" floppy drive LED + retro rainbow Apple logo glint!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const on = Math.sin(t * 6.5) > -0.1;
      const lg = ctx.createRadialGradient(342, 686, 1, 342, 686, 14);
      lg.addColorStop(0, on ? "rgba(95, 255, 120, 0.85)" : "rgba(255, 190, 45, 0.35)");
      lg.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.arc(342, 686, 14, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      const ap = Math.pow(0.5 + 0.5 * Math.sin(t * 2.4 + 1.5), 4);
      this.drawCinemaStarGlint(ctx, 354, 752, 18 * (0.35 + ap), 0.20 + 0.65 * ap, "170, 245, 255");
    } else if (outId === "O08") {
      // SHERWOOD OUTLAW EMERALD TUNIC: Glowing gold-and-emerald Robinhood chest brooch pulse!
      const ep = Math.pow(0.5 + 0.5 * Math.sin(t * 2.5), 3);
      this.drawCinemaStarGlint(ctx, 412, 608, 26 * (0.4 + ep), 0.24 + 0.72 * ep, "175, 255, 95", 0.25);
    } else if (outId === "O09") {
      // CABAL VELVET ROBE & GOLD CHAINS: Pulsing emerald occult triangle brooch + golden chain sparkles!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const cp = 0.42 + 0.58 * Math.sin(t * 2.9);
      const cg = ctx.createRadialGradient(428, 566, 2, 428, 566, 26);
      cg.addColorStop(0, `rgba(90, 255, 135, ${(0.58 * cp).toFixed(3)})`);
      cg.addColorStop(1, "rgba(0, 180, 70, 0)");
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(428, 566, 26, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      const gp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.3 + 1.4), 4);
      this.drawCinemaStarGlint(ctx, 366, 650, 22 * (0.4 + gp), 0.22 + 0.68 * gp, "255, 224, 110");
    } else if (outId === "O10") {
      // WAGIE FAST-FOOD APRON (NGMI): Live rising wavy hot french-fry steam wisps + red NGMI badge sheen!
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.42 + i / 6.0) % 1.0;
        const sx = 398 + ((i * 11) % 34) + Math.sin(t * 3.2 + i * 1.4) * 7;
        const sy = 696 - u * 86;
        const sr = 5 + u * 14;
        const sa = Math.sin(u * Math.PI) * 0.22;
        const sg = ctx.createRadialGradient(sx, sy, 1, sx, sy, sr);
        sg.addColorStop(0, `rgba(255, 248, 225, ${sa.toFixed(3)})`);
        sg.addColorStop(1, "rgba(255, 240, 200, 0)");
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      const np = Math.pow(0.5 + 0.5 * Math.sin(t * 3.0), 4);
      this.drawCinemaStarGlint(ctx, 412, 608, 18 * (0.35 + np), 0.18 + 0.60 * np, "255, 110, 110");
    }

    // 6. BACK RELIC LIVING VFX (K01-K04)
    if (backId === "K04") {
      // PLASMA KATANA: Shimmering cyan/magenta plasma blade aura + traveling sparks!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const p = (t * 0.9) % 1.0;
      const kx = 772 + p * 168;
      const ky = 390 - p * 270;
      this.drawCinemaStarGlint(ctx, kx, ky, 32, 0.82, "255, 120, 240", -0.6);
      ctx.restore();
    } else if (backId === "K03") {
      // ABYSSAL TENTACLES: Deep-sea bioluminescent bubbles rising around tentacles
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 8; i++) {
        const s = this.vfxSeeds[i + 18];
        const bx = (i < 4 ? 105 + s.u * 135 : 790 + s.u * 155) + Math.sin(t * 2 + s.ph) * 14;
        const by = 680 - ((t * 36 * s.spd + s.v * 420) % 440);
        const br = 2.5 + s.r * 3.8;
        ctx.strokeStyle = "rgba(110, 245, 255, 0.62)";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    } else if (backId === "K05") {
      // SHERWOOD CYBER-LONGBOW: Glowing neon-emerald fletching shimmer & bow-tip spark!
      const p = Math.pow(0.5 + 0.5 * Math.sin(t * 3.0), 3);
      this.drawCinemaStarGlint(ctx, 146, 156, 30 * (0.45 + p), 0.30 + 0.70 * p, "195, 255, 50");
      this.drawCinemaStarGlint(ctx, 845, 166, 28 * (0.45 + (1 - p)), 0.28 + 0.68 * (1 - p), "60, 255, 130");
    } else if (backId === "K06") {
      // CABAL PUPPETEER STRINGS: Shimmering golden energy beads gliding down the puppet strings!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      [164, 248, 768, 814].forEach((sx, i) => {
        const py = 100 + ((t * 165 + i * 140) % 520);
        this.drawCinemaStarGlint(ctx, sx, py, 20, 0.72, "255, 215, 85");
      });
      ctx.restore();
    } else if (backId === "K07") {
      // DUAL GREEN-CANDLE MOON ROCKETS: Roaring animated lime-emerald rocket thruster plumes + sparks!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      [[156, 738], [848, 735]].forEach(([rx, ry], idx) => {
        const flick = 0.80 + 0.28 * Math.sin(t * 28 + idx * 1.9);
        const flH = 115 * flick;
        const fg = ctx.createLinearGradient(rx, ry, rx, ry + flH);
        fg.addColorStop(0, "rgba(255, 255, 220, 0.95)");
        fg.addColorStop(0.28, "rgba(180, 255, 30, 0.82)");
        fg.addColorStop(0.68, "rgba(0, 235, 95, 0.42)");
        fg.addColorStop(1, "rgba(0, 180, 60, 0)");
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(rx - 22, ry); ctx.lineTo(rx + 22, ry); ctx.lineTo(rx, ry + flH); ctx.closePath();
        ctx.fill();
        // Flying rocket exhaust sparks
        for (let k = 0; k < 5; k++) {
          const u = (t * 1.8 + k * 0.2 + idx * 0.3) % 1.0;
          const px = rx + Math.sin(t * 12 + k * 4) * (10 + u * 26);
          const py = ry + 12 + u * 135;
          ctx.fillStyle = `rgba(204, 255, 40, ${((1 - u) * 0.85).toFixed(3)})`;
          ctx.beginPath(); ctx.arc(px, py, 2.5 + (1 - u) * 2.5, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.restore();
    } else if (backId === "K08") {
      // ILLUMINATI CABAL CIPHER HALO: Sequential golden & emerald occult rune glints around halo!
      const ang = t * 0.9;
      const hx = 490 + Math.cos(ang) * 315;
      const hy = 442 + Math.sin(ang) * 315;
      this.drawCinemaStarGlint(ctx, hx, hy, 30, 0.82, "255, 218, 95");
      this.drawCinemaStarGlint(ctx, 490 - Math.cos(ang) * 315, 442 - Math.sin(ang) * 315, 26, 0.76, "75, 255, 145");
    } else if (backId === "K09") {
      // BIOHAZARD CONTAINMENT TANK PACK: Live rising glowing bubbles inside BOTH glass tanks + gauge glints!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const gp = 0.45 + 0.55 * Math.sin(t * 2.6);
      [[154, 520], [824, 525]].forEach(([tx, ty], side) => {
        const rg = ctx.createRadialGradient(tx, ty, 6, tx, ty, 72);
        rg.addColorStop(0, `rgba(155, 255, 70, ${(0.28 * gp).toFixed(3)})`);
        rg.addColorStop(1, "rgba(40, 210, 30, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(tx, ty, 72, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < 6; i++) {
          const u = (t * 0.52 + i / 6.0 + side * 0.3) % 1.0;
          const bx = tx - 14 + ((i * 13) % 28) + Math.sin(t * 3.2 + i) * 4;
          const by = 635 - u * 215;
          const br = 2.4 + (i % 3) * 1.3;
          const ba = Math.sin(u * Math.PI) * 0.85;
          ctx.fillStyle = `rgba(210, 255, 130, ${ba.toFixed(3)})`;
          ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.restore();
      const m1 = Math.pow(0.5 + 0.5 * Math.sin(t * 2.4), 4);
      this.drawCinemaStarGlint(ctx, 152, 266, 20 * (0.4 + m1), 0.25 + 0.65 * m1, "255, 232, 145");
      this.drawCinemaStarGlint(ctx, 824, 272, 20 * (0.4 + (1 - m1)), 0.25 + 0.65 * (1 - m1), "255, 232, 145");
    } else if (backId === "K10") {
      // SURREAL CLOCKWORK METRONOME GEARS: Sequential brass tooth specular sparks + swinging pendulum glints!
      const p1 = Math.pow(0.5 + 0.5 * Math.sin(t * 3.1), 4);
      const p2 = Math.pow(0.5 + 0.5 * Math.sin(t * 3.1 + 1.9), 4);
      this.drawCinemaStarGlint(ctx, 186, 232, 28 * (0.35 + p1), 0.25 + 0.72 * p1, "255, 224, 120", t * 0.8);
      this.drawCinemaStarGlint(ctx, 836, 258, 28 * (0.35 + p2), 0.25 + 0.72 * p2, "255, 205, 105", -t * 0.8);
      this.drawCinemaStarGlint(ctx, 892, 682, 24 * (0.35 + p1), 0.22 + 0.68 * p1, "255, 236, 155");
    } else if (backId === "K11") {
      // TORN 1929 TICKER-TAPE WINGS: Drifting vintage paper ticker confetti & red crash-strip motes off both wingtips!
      ctx.save();
      for (let i = 0; i < 8; i++) {
        const u = (t * 0.36 + i / 8.0) % 1.0;
        const left = i < 4;
        const px = (left ? 88 + (i * 22) : 842 + ((i - 4) * 24)) + Math.sin(t * 2.8 + i * 2.1) * 18;
        const py = 210 + u * 310;
        const pa = Math.sin(u * Math.PI) * 0.78;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(t * 2.2 + i * 1.4);
        ctx.fillStyle = i % 3 === 0 ? `rgba(232, 56, 62, ${pa.toFixed(3)})` : `rgba(246, 228, 178, ${pa.toFixed(3)})`;
        ctx.fillRect(-4, -2, 8, 4);
        ctx.restore();
      }
      ctx.restore();
      const wp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.2), 4);
      this.drawCinemaStarGlint(ctx, 108, 265, 24 * (0.35 + wp), 0.20 + 0.65 * wp, "255, 225, 130");
      this.drawCinemaStarGlint(ctx, 916, 268, 24 * (0.35 + (1 - wp)), 0.20 + 0.65 * (1 - wp), "255, 225, 130");
    } else if (backId === "K12") {
      // CABAL NEON LASER RAIL-CANNONS: Sequential charging emerald-cyan coil pulses + twin muzzle laser sight glints!
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const u = (t * 1.35) % 1.0;
      // Left angled barrel traveling energy charge
      const lx = 225 - u * 130, ly = 258 - u * 135;
      // Right angled barrel traveling energy charge
      const rx = 776 + u * 118, ry = 254 - u * 124;
      this.drawCinemaStarGlint(ctx, lx, ly, 26, Math.sin(u * Math.PI) * 0.90, "80, 255, 210", -0.78);
      this.drawCinemaStarGlint(ctx, rx, ry, 26, Math.sin(u * Math.PI) * 0.90, "80, 255, 210", 0.78);
      const mp = 0.55 + 0.45 * Math.sin(t * 5.2);
      this.drawCinemaStarGlint(ctx, 84, 114, 34 * (0.4 + mp * 0.6), 0.30 + 0.70 * mp, "120, 255, 175", 0.35);
      this.drawCinemaStarGlint(ctx, 902, 122, 34 * (0.4 + mp * 0.6), 0.30 + 0.70 * mp, "120, 255, 175", -0.35);
      ctx.restore();
    }

    ctx.restore();

    // 7. SHOULDERPAD HARDWARE LIVING VFX (riding damped shoulder pose!)
    if (padId !== "SP00") {
      const drawPadFxAt = (piv, pivW, armPose, isLeft) => {
        ctx.save();
        ctx.translate(pivW[0] + armPose.dx, pivW[1] + armPose.dy);
        ctx.rotate(pose.torso.rot + (armPose.rot - pose.torso.rot) * 0.35);
        ctx.translate(-piv[0], -piv[1]);

        if (padId === "SP06") {
          // SERVER HEAT-SINK: Blinking red telemetry LED + rising cooling-fin heat vapor!
          const lx = isLeft ? 256 : 828, ly = isLeft ? 616 : 618;
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 5.8 + (isLeft ? 0 : 1.7)));
          const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, 22);
          lg.addColorStop(0, `rgba(255, 65, 85, ${(0.92 * pulse).toFixed(3)})`);
          lg.addColorStop(1, "rgba(255, 30, 50, 0)");
          ctx.fillStyle = lg;
          ctx.beginPath(); ctx.arc(lx, ly, 22, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          // Subtle rising heat shimmer mist off fins
          for (let h = 0; h < 4; h++) {
            const hp = (t * 0.38 + h * 0.25 + (isLeft ? 0 : 0.13)) % 1.0;
            const hx = (isLeft ? 185 : 856) + Math.sin(t * 2.5 + h * 2) * 8;
            const hy = 520 - hp * 72;
            const ha = Math.sin(hp * Math.PI) * 0.14;
            const hg = ctx.createRadialGradient(hx, hy, 2, hx, hy, 14 + hp * 16);
            hg.addColorStop(0, `rgba(210, 235, 255, ${ha.toFixed(3)})`);
            hg.addColorStop(1, "rgba(210, 235, 255, 0)");
            ctx.fillStyle = hg;
            ctx.beginPath(); ctx.arc(hx, hy, 14 + hp * 16, 0, Math.PI * 2); ctx.fill();
          }
        } else if (padId === "SP04") {
          // WALL ST BULL-HORNS: Sharp 4-point 24K gold horn-tip specular glints + crimson LED glow!
          const hx = isLeft ? 136 : 898, hy = isLeft ? 434 : 444;
          const gp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.3 + (isLeft ? 0 : 1.9)), 4);
          this.drawCinemaStarGlint(ctx, hx, hy, 34 * (0.4 + gp), 0.22 + 0.78 * gp, "255, 232, 132");
        } else if (padId === "SP03") {
          // CYBER HAZARD: Pulsing electric cyan underglow!
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const cx = isLeft ? 216 : 842, cy = isLeft ? 732 : 728;
          const cp = 0.26 + 0.16 * Math.sin(t * 4.2 + (isLeft ? 0 : 1.0));
          const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 52);
          cg.addColorStop(0, `rgba(0, 245, 255, ${cp.toFixed(3)})`);
          cg.addColorStop(1, "rgba(0, 245, 255, 0)");
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.arc(cx, cy, 52, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        } else if (padId === "SP02") {
          // 1984 MAC: Blinking green/red floppy drive status LEDs!
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const on = Math.sin(t * 5.2 + (isLeft ? 0 : 2.0)) > -0.15;
          const lx = isLeft ? 286 : 815, ly = isLeft ? 616 : 614;
          const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, 16);
          lg.addColorStop(0, on ? "rgba(75, 255, 110, 0.85)" : "rgba(255, 55, 65, 0.72)");
          lg.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = lg;
          ctx.beginPath(); ctx.arc(lx, ly, 16, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        } else if (padId === "SP01") {
          // BAROQUE GOLD: Lion gold crest specular glint!
          const gx = isLeft ? 196 : 856, gy = isLeft ? 556 : 566;
          const gp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.0 + (isLeft ? 0.5 : 2.7)), 5);
          this.drawCinemaStarGlint(ctx, gx, gy, 28 * (0.4 + gp), 0.20 + 0.72 * gp, "255, 232, 138");
        } else if (padId === "SP07") {
          // CABAL PYRAMID PAULDRONS: Pulsing emerald all-seeing eye gem glow!
          const ex = isLeft ? 182 : 842, ey = isLeft ? 616 : 614;
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const ep = 0.45 + 0.45 * Math.sin(t * 3.4 + (isLeft ? 0 : 1.5));
          const eg = ctx.createRadialGradient(ex, ey, 2, ex, ey, 34);
          eg.addColorStop(0, `rgba(55, 255, 125, ${ep.toFixed(3)})`);
          eg.addColorStop(1, "rgba(0, 200, 80, 0)");
          ctx.fillStyle = eg;
          ctx.beginPath(); ctx.arc(ex, ey, 34, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        } else if (padId === "SP08") {
          // SHERWOOD ARCHER PAULDRONS: Robinhood neon-lime chevron energy pulse!
          const ex = isLeft ? 186 : 846, ey = isLeft ? 618 : 614;
          const gp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.8 + (isLeft ? 0 : 1.2)), 3);
          this.drawCinemaStarGlint(ctx, ex, ey, 28 * (0.45 + gp), 0.25 + 0.72 * gp, "195, 255, 45");
        } else if (padId === "SP05") {
          // MARBLE KINTSUGI PAULDRONS: Shimmering molten 24K gold kintsugi crack-vein glints!
          const kx = isLeft ? 204 : 842, ky = isLeft ? 574 : 576;
          const gp = Math.pow(0.5 + 0.5 * Math.sin(t * 2.1 + (isLeft ? 0.3 : 2.2)), 4);
          this.drawCinemaStarGlint(ctx, kx, ky, 26 * (0.4 + gp), 0.22 + 0.72 * gp, "255, 224, 118", isLeft ? 0.25 : -0.25);
        }
        ctx.restore();
      };
      drawPadFxAt(pose.ls, pose.lsW, pose.armL, true);
      drawPadFxAt(pose.rs, pose.rsW, pose.armR, false);
    }
  }

  renderFrameV3(ctx, state, tSec) {
    const S = this.size;
    const tPortal = state.fxPortal ? tSec * state.speed : 0;
    const px = state.fxParallax ? (state.parallaxX || 0) : 0;
    const py = state.fxParallax ? (state.parallaxY || 0) : 0;

    // 1. Backdrop with Interactive 2.5D Holographic Cursor Parallax (scaled 1.03x so edges stay sealed!)
    ctx.save();
    if (px !== 0 || py !== 0) {
      ctx.translate(S * 0.5 - px * 12, S * 0.5 - py * 10);
      ctx.scale(1.035, 1.035);
      ctx.translate(-S * 0.5, -S * 0.5);
    }
    this.drawBackdrop(ctx, state.bgId || "BG00", tPortal, state.bgImg || null);
    ctx.restore();

    const pose = this.computeV3Pose(state, tSec);
    const rig = state.v3RigImgs || {};
    const outImgs = state.outfitImgs || {};
    const padImgs = state.padImgs || {};
    const tFx = tSec * (state.speed || 1.0);
    const auraAnim = (state.auraMeta && state.auraMeta.anim) || "NONE";
    const pal = this.getV3HeroPalette(state);

    // 1A. PRO GALLERY FIGURE-GROUND CONTRAST SEPARATION, VIGNETTE & ADAPTIVE VOLUMETRIC BACKLIGHT!
    this.drawV3BackdropCinemaGrade(ctx, state, pal, tFx);

    // 1B. BEHIND-CHARACTER HOLLYWOOD NB3 VOLUMETRIC AURA VFX!
    if (auraAnim !== "NONE") {
      ctx.save();
      ctx.translate(-px * 6, -py * 5);
      this.drawV3AuraBack(ctx, auraAnim, tFx, state.auraImgs || null);
      this.drawV3AuraMidground(ctx, auraAnim, tFx);
      ctx.restore();
    }

    // =========================================================================
    // COMPOSITE COMPLETE 3D HERO INTO OFFSCREEN BUFFER -> ENABLES EXACT SILHOUETTE
    // DROP SHADOW ONTO BACKGROUND + EXACT OPTICAL TOP-LEFT STUDIO FRESNEL RIM-LIGHT!
    // =========================================================================
    const hctx = this.heroCtx;
    hctx.clearRect(0, 0, S, S);

    const drawLayerAt = (targetCtx, img, pivLocal, pivWorld, xf) => {
      if (!img) return;
      targetCtx.save();
      targetCtx.translate(pivWorld[0] + xf.dx, pivWorld[1] + xf.dy);
      targetCtx.rotate(xf.rot);
      targetCtx.scale(xf.sx, xf.sy);
      targetCtx.translate(-pivLocal[0], -pivLocal[1]);
      targetCtx.drawImage(img, 0, 0, S, S);
      targetCtx.restore();
    };

    // 2. Animated Back Relic (K01-K04) riding torso FK behind legs & slab!
    if (state.backImg) {
      const bAnim = (state.backMeta && state.backMeta.anim) || "NONE";
      hctx.save();
      hctx.translate(pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy);
      hctx.rotate(pose.torso.rot);
      hctx.scale(pose.torso.sx, pose.torso.sy);
      hctx.translate(-pose.wp[0], -pose.wp[1]);

      if (bAnim === "WINGS") {
        const fl = 1.0 + 0.024 * Math.sin(tFx * 2.2);
        hctx.save();
        hctx.translate(514, 430);
        hctx.scale(fl, 1.0 + 0.012 * Math.sin(tFx * 2.2));
        hctx.translate(-514, -430);
        hctx.drawImage(state.backImg, 0, 0, S, S);
        hctx.restore();
      } else if (bAnim === "ASTROLABE") {
        hctx.drawImage(state.backImg, 0, 0, S, S);
        if (state.backSpinImg) {
          hctx.save();
          hctx.translate(514, 435);
          hctx.rotate(-tFx * 0.55);
          hctx.translate(-514, -435);
          hctx.drawImage(state.backSpinImg, 0, 0, S, S);
          hctx.restore();
        }
      } else if (bAnim === "TENTACLES") {
        const sway = Math.sin(tFx * 1.9) * 0.032;
        hctx.save();
        hctx.translate(514, 620);
        hctx.rotate(sway);
        hctx.scale(1 + 0.018 * Math.sin(tFx * 2.7), 1);
        hctx.translate(-514, -620);
        hctx.drawImage(state.backImg, 0, 0, S, S);
        hctx.restore();
      } else if (bAnim === "KATANA") {
        hctx.save();
        hctx.shadowColor = "rgba(0, 240, 255, 0.65)";
        hctx.shadowBlur = 18 + 10 * Math.sin(tFx * 3.2);
        hctx.drawImage(state.backImg, 0, 0, S, S);
        hctx.restore();
      } else if (bAnim === "CABAL_HALO") {
        // Live slow 60fps occult rotation of the Illuminati Cabal Cipher Halo!
        hctx.save();
        hctx.translate(490, 443);
        hctx.rotate(tFx * 0.28);
        hctx.translate(-490, -443);
        hctx.shadowColor = "rgba(255, 205, 65, 0.55)";
        hctx.shadowBlur = 16;
        hctx.drawImage(state.backImg, 0, 0, S, S);
        hctx.restore();
      } else if (bAnim === "PUPPETEER") {
        // Menacing subtle puppet-master bar tilt swaying above the character!
        hctx.save();
        hctx.translate(492, 110);
        hctx.rotate(Math.sin(tFx * 1.45) * 0.026);
        hctx.translate(-492, -110);
        hctx.drawImage(state.backImg, 0, 0, S, S);
        hctx.restore();
      } else if (bAnim === "ROCKETS") {
        // Subtle high-frequency rocket thruster engine vibration!
        hctx.save();
        hctx.translate(0, Math.sin(tFx * 38) * 1.6);
        hctx.shadowColor = "rgba(25, 255, 100, 0.55)";
        hctx.shadowBlur = 16;
        hctx.drawImage(state.backImg, 0, 0, S, S);
        hctx.restore();
      } else if (bAnim === "BIO_TANKS") {
        // Rhythmic pressurized mutagen tank breathing pulse + eerie radioactive rim glow!
        const pulse = 1.0 + 0.012 * Math.sin(tFx * 2.8);
        hctx.save();
        hctx.translate(510, 485);
        hctx.scale(pulse, 1.0 + 0.008 * Math.sin(tFx * 2.8));
        hctx.translate(-510, -485);
        hctx.shadowColor = "rgba(115, 255, 65, 0.42)";
        hctx.shadowBlur = 14 + 6 * Math.sin(tFx * 2.8);
        hctx.drawImage(state.backImg, 0, 0, S, S);
        hctx.restore();
      } else if (bAnim === "CLOCKWORK") {
        // Smooth rhythmic surrealist metronome clockwork oscillation!
        const tick = Math.sin(tFx * 2.2) * 0.022 + Math.sin(tFx * 6.6) * 0.005;
        hctx.save();
        hctx.translate(510, 455);
        hctx.rotate(tick);
        hctx.translate(-510, -455);
        hctx.drawImage(state.backImg, 0, 0, S, S);
        hctx.restore();
      } else if (bAnim === "TICKER_WINGS") {
        // Majestic Dada ticker-tape wing flutter breathing!
        const fl = 1.0 + 0.028 * Math.sin(tFx * 2.1);
        hctx.save();
        hctx.translate(512, 415);
        hctx.scale(fl, 1.0 + 0.014 * Math.sin(tFx * 2.1));
        hctx.translate(-512, -415);
        hctx.drawImage(state.backImg, 0, 0, S, S);
        hctx.restore();
      } else if (bAnim === "RAIL_CANNONS") {
        // Subtle electromagnetic capacitor hum + emerald-cyan energy aura!
        hctx.save();
        hctx.translate(0, Math.sin(tFx * 24) * 1.1);
        hctx.shadowColor = "rgba(55, 255, 185, 0.50)";
        hctx.shadowBlur = 14 + 6 * Math.sin(tFx * 5.2);
        hctx.drawImage(state.backImg, 0, 0, S, S);
        hctx.restore();
      } else {
        hctx.drawImage(state.backImg, 0, 0, S, S);
      }
      hctx.restore();
    }

    // 3. L1: Separated Legs (Grounded normally, or full Zero-G floating during CABAL LEVITATE!)
    if (rig.legs) {
      const isLev = state.idleMode === "LEVITATE";
      drawLayerAt(hctx, rig.legs, pose.wp, pose.wp, {
        dx: pose.torso.dx * (isLev ? 0.82 : 0.25),
        dy: isLev ? pose.torso.dy * 0.85 : 0,
        rot: pose.torso.rot * (isLev ? 0.72 : 0.25),
        sx: 1,
        sy: 1,
      });
    }

    const skinMeta = state.skinMeta || {};
    const skinSpec = skinMeta.rigSpec || {};

    // 4. L2: Separated Back Right Arm (+ optional right outfit sleeve + true +22.6deg right Shoulderpad!)
    drawLayerAt(hctx, rig.armR, pose.rs, pose.rsW, pose.armR);
    if (skinMeta.isOneOfOne && skinSpec.mugTop) {
      this.drawCarolMugSteam(hctx, pose, skinSpec.mugTop, tFx);
    }
    if (outImgs.armR) {
      drawLayerAt(hctx, outImgs.armR, pose.rs, pose.rsW, pose.armR);
    }
    if (padImgs.armR) {
      const padRPose = {
        dx: pose.armR.dx,
        dy: pose.armR.dy,
        rot: pose.torso.rot + (pose.armR.rot - pose.torso.rot) * 0.35,
        sx: 1,
        sy: 1,
      };
      hctx.save();
      if (state.fxShadow) {
        hctx.shadowColor = "rgba(0, 0, 0, 0.38)";
        hctx.shadowBlur = 9;
        hctx.shadowOffsetX = 3;
        hctx.shadowOffsetY = 6;
      }
      drawLayerAt(hctx, padImgs.armR, pose.rs, pose.rsW, padRPose);
      hctx.restore();
    }

    // 5. L3–L8: Unified Breathing Vinyl Slab Stack (Chest Portal + Hollow Body + Outfit + Eyes + Mouth + Hat)
    hctx.save();
    hctx.translate(pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy);
    hctx.rotate(pose.torso.rot);
    hctx.scale(pose.torso.sx, pose.torso.sy);
    hctx.translate(-pose.wp[0], -pose.wp[1]);

    const warpQuad = !skinMeta.isOneOfOne && !skinMeta.noPortal && (skinMeta.portalWarpQuad || (state.rigSpec && state.rigSpec.portalWarpQuad));
    if (warpQuad) {
      this.drawPortal(hctx, state.portalId || "P03", null, tPortal, warpQuad, warpQuad);
    }
    if (rig.body) {
      if (skinMeta.isOneOfOne && skinSpec.bustZone && Math.abs(pose.bustDy || 0) > 0.05) {
        this.drawBodyWithSoftBustBounce(hctx, rig.body, skinSpec.bustZone, pose.bustDy, pose.bustPhase);
      } else {
        hctx.drawImage(rig.body, 0, 0, S, S);
      }
      if (!skinMeta.isOneOfOne) {
        this.drawV3SkinSurfaceVfx(hctx, state, tFx);
      }
    }
    if (outImgs.torso) {
      hctx.drawImage(outImgs.torso, 0, 0, S, S);
    }
    if (state.eyeImg) {
      hctx.save();
      if (state.fxShadow) {
        hctx.shadowColor = "rgba(0, 0, 0, 0.40)";
        hctx.shadowBlur = 10;
        hctx.shadowOffsetX = 3;
        hctx.shadowOffsetY = 6;
      }
      hctx.drawImage(state.eyeImg, 0, 0, S, S);
      hctx.restore();
    }
    if (state.mouthImg) {
      hctx.save();
      if (state.fxShadow) {
        hctx.shadowColor = "rgba(0, 0, 0, 0.38)";
        hctx.shadowBlur = 9;
        hctx.shadowOffsetX = 2;
        hctx.shadowOffsetY = 5;
      }
      hctx.drawImage(state.mouthImg, 0, 0, S, S);
      hctx.restore();
    }
    if (state.hatImg) {
      const hId = (state.hatMeta && state.hatMeta.id) || "";
      // All NB3 In-Situ Hats (T01-T19) sit flush on the full 22° cube roof with clean universal shadows!
      const roofSeated = true;
      const pv = state.pvfxSheets || {};
      const blowflyImg = pv.blowfly_3d && pv.blowfly_3d.img;

      // Helper for T19: real big 3D NB3 blowflies orbiting smoothly in TRUE 3D DEPTH (behind & in front of the slime halo!)
      const t19Flies = (hId === "T19" && blowflyImg) ? [
        { rx: 238, ry: 42, cy: 96,  spd:  1.45, ph: 0.4, baseSz: 86, bob: 9 },
        { rx: 214, ry: 34, cy: 108, spd: -1.75, ph: 2.3, baseSz: 78, bob: 7 },
        { rx: 256, ry: 46, cy: 90,  spd:  1.22, ph: 4.1, baseSz: 82, bob: 10 },
        { rx: 192, ry: 30, cy: 102, spd: -1.98, ph: 5.5, baseSz: 72, bob: 6 },
      ].map((f, idx) => {
        const ang = tFx * f.spd + f.ph;
        const z = Math.sin(ang); // -1 = far behind halo, +1 = near in front of halo
        const x = 514 + Math.cos(ang) * f.rx;
        const y = f.cy + z * f.ry + Math.sin(tFx * 7.2 + idx * 1.9) * f.bob;
        // Horizontal velocity sign determines facing direction (sprite faces right by default)
        const vx = -Math.sin(ang) * f.spd;
        const facing = vx >= 0 ? 1 : -1;
        const scale = 0.78 + (z + 1) * 0.20;
        const sz = f.baseSz * scale;
        const tilt = Math.sin(tFx * 8.5 + idx) * 0.14 + (vx >= 0 ? 0.08 : -0.08);
        return { x, y, z, sz, facing, tilt, idx };
      }) : [];

      const drawT19Fly = (f) => {
        hctx.save();
        hctx.translate(f.x, f.y);
        hctx.rotate(f.tilt);
        // Subtle 60fps wing-buzz vertical flutter!
        const buzz = 1.0 + 0.045 * Math.sin(tFx * 54 + f.idx * 2.7);
        hctx.scale(f.facing, buzz);
        hctx.drawImage(blowflyImg, -f.sz * 0.5, -f.sz * 0.5, f.sz, f.sz);
        hctx.restore();
      };

      // PASS 1 (BEHIND HALO): big 3D blowflies on the far arc pass BEHIND the hovering slime halo!
      if (t19Flies.length) {
        t19Flies.filter((f) => f.z < 0).forEach(drawT19Fly);
      }

      hctx.save();
      if (state.fxShadow && !roofSeated) {
        hctx.shadowColor = "rgba(0, 0, 0, 0.44)";
        hctx.shadowBlur = 14;
        hctx.shadowOffsetX = 3;
        hctx.shadowOffsetY = 8;
      }
      if (hId === "T01") {
        // MAGRITTE BOWLER & LEVITATING APPLE: Bowler sits rock-solid on head while the green apple floats in 60FPS zero-G!
        const appleDy = Math.sin(tFx * 2.15) * 14.0 + 6.0;
        const appleDx = Math.cos(tFx * 1.35) * 4.0;
        const appleRot = Math.sin(tFx * 1.55 + 0.5) * 0.08;

        // 1. Bowler hat (clipped to exclude the isolated apple box x=662..777, y=0..124)
        hctx.save();
        hctx.beginPath();
        hctx.rect(0, 0, S, S);
        hctx.rect(662, 0, 115, 124);
        hctx.clip("evenodd");
        hctx.drawImage(state.hatImg, 0, 0, S, S);
        hctx.restore();

        // 2. Soft dynamic breathing shadow cast by the floating apple onto the right cube roof!
        const heightNorm = (appleDy + 8.0) / 28.0; // 0 = highest, 1 = lowest
        const shRx = 26 + heightNorm * 10;
        const shRy = 5.5 + heightNorm * 2.5;
        const shAlpha = 0.14 + heightNorm * 0.18;
        hctx.save();
        const sg = hctx.createRadialGradient(714 + appleDx * 0.55, 179, 2, 714 + appleDx * 0.55, 179, shRx);
        sg.addColorStop(0, `rgba(0, 0, 0, ${shAlpha.toFixed(3)})`);
        sg.addColorStop(1, "rgba(0, 0, 0, 0)");
        hctx.fillStyle = sg;
        hctx.beginPath();
        hctx.ellipse(714 + appleDx * 0.55, 179, shRx, shRy, 0.06, 0, Math.PI * 2);
        hctx.fill();
        hctx.restore();

        // 3. Floating 3D green Magritte apple bobbing & tilting weightlessly in zero-G!
        hctx.save();
        hctx.translate(714 + appleDx, 67 + appleDy);
        hctx.rotate(appleRot);
        hctx.translate(-714, -67);
        hctx.beginPath();
        hctx.rect(662, 0, 115, 124);
        hctx.clip();
        hctx.drawImage(state.hatImg, 0, 0, S, S);
        hctx.restore();
      } else {
        if (hId === "T19") {
          // Toxic Slime Halo gently levitates above the roof!
          hctx.translate(0, Math.sin(tFx * 2.4) * 4.5);
        }
        hctx.drawImage(state.hatImg, 0, 0, S, S);
      }
      hctx.restore();

      // PASS 2 (IN FRONT OF HALO): big 3D blowflies on the near arc swoop IN FRONT of the slime halo!
      if (t19Flies.length) {
        t19Flies.filter((f) => f.z >= 0).forEach(drawT19Fly);
      }
    }
    hctx.restore();

    // 6. Subtle Dynamic Contact Shadow cast by Foreground Left Arm onto Left Side Wall
    if (state.fxShadow && rig.armL && rig.body) {
      const shS = this.shSize;
      const shK = shS / S;
      const sctx = this.shadowCtx;
      sctx.clearRect(0, 0, shS, shS);
      sctx.save();
      sctx.scale(shK, shK);
      sctx.filter = "blur(6px)";
      sctx.translate(pose.lsW[0] + pose.armL.dx + 10, pose.lsW[1] + pose.armL.dy + 6);
      sctx.rotate(pose.armL.rot);
      sctx.translate(-pose.ls[0], -pose.ls[1]);
      sctx.drawImage(rig.armL, 0, 0, S, S);
      sctx.restore();
      sctx.globalCompositeOperation = "source-in";
      sctx.fillStyle = "rgba(8, 12, 10, 0.26)";
      sctx.fillRect(0, 0, shS, shS);
      sctx.globalCompositeOperation = "destination-in";
      sctx.save();
      sctx.scale(shK, shK);
      sctx.translate(pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy);
      sctx.rotate(pose.torso.rot);
      sctx.scale(pose.torso.sx, pose.torso.sy);
      sctx.translate(-pose.wp[0], -pose.wp[1]);
      sctx.drawImage(rig.body, 0, 0, S, S);
      sctx.restore();
      sctx.globalCompositeOperation = "source-over";
      hctx.drawImage(this.shadowCanvas, 0, 0, S, S);
    }

    // 7. L9: Separated Foreground Left Arm (+ optional left outfit sleeve + Foreground Left Shoulderpad!)
    drawLayerAt(hctx, rig.armL, pose.ls, pose.lsW, pose.armL);
    if (outImgs.armL) {
      drawLayerAt(hctx, outImgs.armL, pose.ls, pose.lsW, pose.armL);
    }
    if (padImgs.armL) {
      const padLPose = {
        dx: pose.armL.dx,
        dy: pose.armL.dy,
        rot: pose.torso.rot + (pose.armL.rot - pose.torso.rot) * 0.35,
        sx: 1,
        sy: 1,
      };
      hctx.save();
      if (state.fxShadow) {
        hctx.shadowColor = "rgba(0, 0, 0, 0.46)";
        hctx.shadowBlur = 12;
        hctx.shadowOffsetX = 5;
        hctx.shadowOffsetY = 9;
      }
      drawLayerAt(hctx, padImgs.armL, pose.ls, pose.lsW, padLPose);
      hctx.restore();
    }

    // 7A. EXACT 3D SILHOUETTE STUDIO DROP-SHADOW CAST ONTO BACKGROUND PLANE (INSTANT FIGURE-GROUND POP!)
    {
      const rS = this.shSize;
      const rctx = this.rimCtx;
      rctx.clearRect(0, 0, rS, rS);
      rctx.globalCompositeOperation = "source-over";
      rctx.drawImage(this.heroCanvas, 0, 0, rS, rS);
      rctx.globalCompositeOperation = "source-in";
      rctx.fillStyle = "rgba(3, 5, 12, 0.62)";
      rctx.fillRect(0, 0, rS, rS);
      rctx.globalCompositeOperation = "source-over";
      ctx.save();
      ctx.filter = "blur(18px)";
      ctx.drawImage(this.rimCanvas, 14, 20, S, S);
      ctx.filter = "none";
      ctx.restore();
    }

    // 7B. BLIT CRISP 3D HERO COMPOSITE WITH SUBTLE STUDIO CONTRAST POP & 2.5D PARALLAX!
    ctx.save();
    ctx.translate(px * 5, py * 4);
    ctx.filter = "contrast(1.05) saturate(1.06)";
    ctx.drawImage(this.heroCanvas, 0, 0, S, S);
    ctx.filter = "none";
    ctx.restore();

    // 7C. EXACT OPTICAL STUDIO FRESNEL RIM-LIGHT PASS (TOP-LEFT KEY RIM + BACK-RIGHT KICKER RIM!)
    {
      const rS = this.shSize;
      const rctx = this.rimCtx;
      const [rr, rg, rb] = pal.rim;
      const [kr, kg, kb] = pal.kicker;

      // Top-left studio key rim
      rctx.clearRect(0, 0, rS, rS);
      rctx.globalCompositeOperation = "source-over";
      rctx.drawImage(this.heroCanvas, 0, 0, rS, rS);
      rctx.globalCompositeOperation = "destination-out";
      rctx.drawImage(this.heroCanvas, 2.4, 2.4, rS, rS);
      rctx.globalCompositeOperation = "source-in";
      const rimGrad = rctx.createLinearGradient(0, 0, rS, rS);
      rimGrad.addColorStop(0, `rgba(${rr}, ${rg}, ${rb}, 0.78)`);
      rimGrad.addColorStop(0.65, `rgba(${rr}, ${rg}, ${rb}, 0.34)`);
      rimGrad.addColorStop(1, `rgba(${rr}, ${rg}, ${rb}, 0.05)`);
      rctx.fillStyle = rimGrad;
      rctx.fillRect(0, 0, rS, rS);
      rctx.globalCompositeOperation = "source-over";
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.filter = "blur(1.5px)";
      ctx.drawImage(this.rimCanvas, 0, 0, S, S);
      ctx.filter = "none";
      ctx.restore();

      // Subtle cool/colored back-right kicker rim so dark skins NEVER vanish into dark BGs!
      rctx.clearRect(0, 0, rS, rS);
      rctx.globalCompositeOperation = "source-over";
      rctx.drawImage(this.heroCanvas, 0, 0, rS, rS);
      rctx.globalCompositeOperation = "destination-out";
      rctx.drawImage(this.heroCanvas, -2.0, 1.2, rS, rS);
      rctx.globalCompositeOperation = "source-in";
      const kGrad = rctx.createLinearGradient(rS, 0, 0, rS);
      kGrad.addColorStop(0, `rgba(${kr}, ${kg}, ${kb}, 0.56)`);
      kGrad.addColorStop(0.6, `rgba(${kr}, ${kg}, ${kb}, 0.22)`);
      kGrad.addColorStop(1, `rgba(${kr}, ${kg}, ${kb}, 0)`);
      rctx.fillStyle = kGrad;
      rctx.fillRect(0, 0, rS, rS);
      rctx.globalCompositeOperation = "source-over";
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.filter = "blur(2.0px)";
      ctx.drawImage(this.rimCanvas, 0, 0, S, S);
      ctx.filter = "none";
      ctx.restore();
    }

    // 7D. LIVING PER-TRAIT 60FPS VFX (Brain Jar Bubbles, Laser Beams, Siren Cones, Rocket Plumes, Copium Mist, Glints!)
    ctx.save();
    ctx.translate(px * 5, py * 4);
    if (skinMeta.isOneOfOne) {
      // Custom 1/1 Carol Studio Glints (Pearl necklace & brushed-steel HR badge specular catchlights!)
      ctx.save();
      ctx.translate(pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy);
      ctx.rotate(pose.torso.rot);
      ctx.scale(pose.torso.sx, pose.torso.sy);
      ctx.translate(-pose.wp[0], -pose.wp[1]);
      const g1 = Math.pow(0.5 + 0.5 * Math.sin(tFx * 1.7 + 0.3), 5);
      const g2 = Math.pow(0.5 + 0.5 * Math.sin(tFx * 1.4 + 2.6), 5);
      this.drawCinemaStarGlint(ctx, 706, 614, 24 * (0.35 + g1), 0.18 + 0.68 * g1, "255, 248, 224", 0.15);
      this.drawCinemaStarGlint(ctx, 578, 594, 18 * (0.35 + g2), 0.15 + 0.55 * g2, "255, 252, 245", -0.2);
      ctx.restore();
    } else {
      this.drawV3TraitVfx(ctx, state, pose, pal, tFx);
    }
    ctx.restore();

    // 8. MAXIMALIST FOREGROUND VFX AURAS, FAMILIARS & REAL PVFX FOUNDRY SPRITESHEETS!
    if (auraAnim !== "NONE") {
      ctx.save();
      ctx.translate(px * 13, py * 10);
      this.drawV3AuraFront(ctx, auraAnim, state.auraImgs, tFx, state.pvfxSheets || null);
      ctx.restore();
    }

    // 9. Optional V3 Rig Skeleton Debug Overlay
    if (state.fxRigDebug) {
      ctx.save();
      ctx.strokeStyle = "#ccff00";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy);
      ctx.lineTo(pose.lsW[0], pose.lsW[1]);
      ctx.moveTo(pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy);
      ctx.lineTo(pose.rsW[0], pose.rsW[1]);
      ctx.stroke();
      [
        ["WAIST", [pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy], "#00ff99"],
        ["L-SHLDR", pose.lsW, "#ff2a6d"],
        ["R-SHLDR", pose.rsW, "#ff2a6d"],
      ].forEach(([lbl, pt, col]) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "bold 16px Consolas, monospace";
        ctx.fillText(lbl, pt[0] + 14, pt[1] + 5);
      });
      ctx.restore();
    }

    // 10. Selective Highlight-Thresholded Volumetric Bloom Pass (preserves rich dark contrast while glowing emissives!)
    if (state.fxBloom) {
      try {
        const bctx = this.bloomCtx;
        bctx.clearRect(0, 0, 256, 256);
        bctx.filter = "blur(9px) brightness(0.92) contrast(1.85) saturate(1.25)";
        bctx.drawImage(ctx.canvas, 0, 0, 256, 256);
        bctx.filter = "none";
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = 0.22;
        ctx.drawImage(this.bloomCanvas, 0, 0, S, S);
        ctx.restore();
      } catch (_) {}
    }

    // 11. Live Chromatic Aberration RGB Prism Split (edge-weighted VFX!)
    if (state.fxChroma) {
      try {
        const shift = 4 + Math.sin(tFx * 3.0) * 1.5;
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = 0.14;
        ctx.drawImage(ctx.canvas, -shift, 0, S, S);
        ctx.drawImage(ctx.canvas, shift, 0, S, S);
        ctx.restore();
      } catch (_) {}
    }

    // 12. Vintage CRT / VHS Scanlines & Gallery Phosphor Vignette
    if (state.fxScanlines) {
      ctx.save();
      ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
      for (let y = 0; y < S; y += 4) ctx.fillRect(0, y, S, 1.5);
      const sy = (tFx * 130) % (S + 60) - 30;
      const sg = ctx.createLinearGradient(0, sy - 20, 0, sy + 20);
      sg.addColorStop(0, "rgba(0,240,255,0)");
      sg.addColorStop(0.5, "rgba(0,240,255,0.12)");
      sg.addColorStop(1, "rgba(255,0,122,0)");
      ctx.fillStyle = sg;
      ctx.fillRect(0, sy - 20, S, 40);
      const vig = ctx.createRadialGradient(S * 0.5, S * 0.5, S * 0.34, S * 0.5, S * 0.5, S * 0.74);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(4,5,10,0.44)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, S, S);
      ctx.restore();
    }

    // 13. Periodic Surgical RGB Glitch Pulse
    if (state.fxGlitch && state.speed > 0) {
      const cycle = (tSec * state.speed) % 3.2;
      if (cycle > 2.92) {
        const intensity = Math.sin(((cycle - 2.92) / 0.28) * Math.PI);
        const yBand = Math.floor(S * 0.44 + Math.sin(tSec * 42) * 160);
        const hBand = 16 + Math.floor(intensity * 34);
        const shift = Math.floor((Math.random() - 0.5) * 44 * intensity);
        try {
          ctx.drawImage(ctx.canvas, 0, yBand, S, hBand, shift, yBand, S, hBand);
          ctx.fillStyle = `rgba(0, 240, 255, ${0.28 * intensity})`;
          ctx.fillRect(0, yBand, S, 4);
          ctx.fillStyle = `rgba(255, 0, 122, ${0.30 * intensity})`;
          ctx.fillRect(0, yBand + hBand - 4, S, 4);
        } catch (_) {}
      }
    }

    // 14. Vintage Dada Museum Collage Tape & Plate Stamp Frame
    if (state.fxCollageFrame) {
      this.drawV3CollageFrame(ctx, state);
    }

    // 14B. LIVE 60FPS BAYER 4x4 ORDERED RETRO COMPUTER DITHERING SHADER!
    if (state.fxDither) {
      this.applyBayer4Dither(ctx);
    }

    // 14C. LIVE 60FPS ASCII & FUD TERMINAL TELEMETRY HUD!
    if (state.fxAsciiHud) {
      this.drawV3AsciiFudHud(ctx, state, tFx);
    }

    // 15. Analog Stop-Motion Paper Grain (6fps)
    if (state.fxGrain) {
      const tick = Math.floor(tSec * 6 * Math.max(0.5, state.speed));
      if (tick !== this.lastGrainTick) {
        this.refreshGrain();
        this.lastGrainTick = tick;
      }
      ctx.save();
      ctx.globalCompositeOperation = "overlay";
      const pat = ctx.createPattern(this.grainCanvas, "repeat");
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, S, S);
      ctx.restore();
    }
  }

  /** Render a single animated frame from a real PVFX Foundry grid spritesheet (crisp additive/screen VFX!) */
  drawPvfxSprite(ctx, sheet, cx, cy, dw, dh, t, alpha = 0.85, blend = "screen", timeOffset = 0) {
    if (!sheet || !sheet.img || !sheet.meta) return;
    const m = sheet.meta;
    const fi = Math.floor(((t + timeOffset) * m.fps) % m.frames);
    const sx = (fi % m.cols) * m.fw;
    const sy = Math.floor(fi / m.cols) * m.fh;
    ctx.save();
    ctx.globalCompositeOperation = blend;
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sheet.img, sx, sy, m.fw, m.fh, cx - dw * 0.5, cy - dh * 0.5, dw, dh);
    ctx.restore();
  }

  /** BEHIND-CHARACTER HOLLYWOOD NB3 VOLUMETRIC VFX ENGINE (ZERO PROCEDURAL CANVAS NOODLES — 100% NB3 RGBA!) */
  drawV3AuraBack(ctx, anim, t, auraImgs = null) {
    if (!anim || anim === "NONE" || !auraImgs || !auraImgs.familiar) return;
    const img = auraImgs.familiar;
    const cx = 512, cy = 466;
    const baseSize = 1106; // 1.08x silhouette-hugging scale — frames the FUD cleanly without swallowing the backdrop!
    ctx.save();

    if (anim === "VFX_ROTATE" || anim === "VFX_COSMOS") {
      // Layer 1: Primary volumetric NB3 plate gently rotating & breathing
      const breath = 1.0 + 0.032 * Math.sin(t * 1.45);
      const rot = t * (anim === "VFX_COSMOS" ? 0.14 : 0.11);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.scale(breath, breath);
      ctx.globalAlpha = 0.72;
      ctx.drawImage(img, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
      ctx.restore();

      // Layer 2: Soft counter-rotating additive HDR bloom echo -> brings volumetric plasma/nebula genuinely ALIVE at 60fps!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.translate(cx, cy);
      ctx.rotate(-rot * 0.65 + 0.8);
      const b2 = 1.03 + 0.038 * Math.cos(t * 1.9);
      ctx.scale(b2, b2);
      ctx.globalAlpha = 0.52 + 0.14 * Math.sin(t * 2.1);
      ctx.drawImage(img, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
      ctx.restore();
    } else if (anim === "VFX_FLICKER") {
      // High-Voltage Tesla Storm: Subtle snapping micro-rotation + live electric HDR surge!
      const snap = Math.sin(Math.floor(t * 10) * 1.7) * 0.06;
      const surge = 0.62 + 0.34 * Math.pow(0.5 + 0.5 * Math.sin(t * 9.5), 3);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.08 + snap);
      ctx.scale(1.0 + 0.025 * Math.sin(t * 6.0), 1.0 + 0.025 * Math.cos(t * 5.2));
      ctx.globalAlpha = 0.68;
      ctx.drawImage(img, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.translate(cx, cy);
      ctx.rotate(-t * 0.12 - snap * 1.5 + 1.2);
      ctx.globalAlpha = surge * 0.76;
      ctx.drawImage(img, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
      ctx.restore();
    } else if (anim === "VFX_FLAME") {
      // Volumetric Dragon-Fire & Magma Corona: Organic churning upward billowing & dual-phase heat shimmer!
      const swayX = Math.sin(t * 1.8) * 8;
      const swayY = Math.cos(t * 2.2) * 10;
      const sx = 1.0 + 0.032 * Math.sin(t * 2.6);
      const sy = 1.02 + 0.042 * Math.cos(t * 2.3);
      ctx.save();
      ctx.translate(cx + swayX, cy + swayY);
      ctx.rotate(Math.sin(t * 0.9) * 0.05);
      ctx.scale(sx, sy);
      ctx.globalAlpha = 0.72;
      ctx.drawImage(img, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.translate(cx - swayX * 0.7, cy - 8 - swayY * 0.6);
      ctx.rotate(-Math.sin(t * 1.1) * 0.07 + 0.45);
      ctx.scale(sy * 1.02, sx * 1.04);
      ctx.globalAlpha = 0.56 + 0.16 * Math.sin(t * 3.4);
      ctx.drawImage(img, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
      ctx.restore();
    } else if (anim === "VFX_SWIRL") {
      // Interstellar Black-Hole Eclipse: Majestic tilted gravity-lens breath + glowing Doppler shimmer!
      const breath = 1.0 + 0.03 * Math.sin(t * 1.25);
      const tiltOsc = Math.sin(t * 0.7) * 0.035;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltOsc);
      ctx.scale(breath, breath);
      ctx.globalAlpha = 0.78;
      ctx.drawImage(img, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.translate(cx, cy);
      ctx.rotate(tiltOsc * 1.3);
      ctx.scale(breath * 1.02, breath * 1.02);
      ctx.globalAlpha = 0.58 + 0.16 * Math.sin(t * 2.0);
      ctx.drawImage(img, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
      ctx.restore();
    } else {
      // VFX_HALO / VFX_FLUID: Divine Cathedral Gold Halo, Biolum Fluid Nebula & Diamond Prism Caustics!
      const rot = t * 0.09;
      const breath = 1.0 + 0.03 * Math.sin(t * 1.35);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.scale(breath, breath);
      ctx.globalAlpha = 0.68;
      ctx.drawImage(img, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.translate(cx, cy);
      ctx.rotate(-rot * 0.75 + 0.6);
      ctx.scale(breath * 1.03, breath * 1.03);
      ctx.globalAlpha = 0.55 + 0.15 * Math.cos(t * 1.8);
      ctx.drawImage(img, -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
      ctx.restore();
    }

    ctx.restore();
  }

  /** MIDGROUND LAYER — KEPT 100% CLEAN */
  drawV3AuraMidground(ctx, anim, t) {
    return;
  }

  /** FOREGROUND LAYER — KEPT 100% CLEAN SO FUD FACE, EYES, MOUTH & CHEST MONITOR ARE NEVER OBSCURED! */
  drawV3AuraFront(ctx, anim, auraImgs, t, pvfx = null) {
    return;
  }

  /** REAL-TIME 60FPS BAYER 4x4 ORDERED RETRO COMPUTER DITHERING SHADER! */
  applyBayer4Dither(ctx) {
    try {
      const S = this.size;
      const dS = 512;
      const dctx = this.ditherCtx;
      dctx.imageSmoothingEnabled = false;
      dctx.drawImage(ctx.canvas, 0, 0, dS, dS);
      const imgData = dctx.getImageData(0, 0, dS, dS);
      const data = imgData.data;
      const b4 = this.bayer4;
      const levels = 5; // 6 crisp retro steps per channel (216-color Web-safe / PS1 / Mac dither aesthetic!)
      const step = 255 / levels;
      const spread = step * 0.88;
      for (let y = 0; y < dS; y++) {
        const by = (y & 3) << 2;
        const rowOff = y * dS * 4;
        for (let x = 0; x < dS; x++) {
          const thr = (b4[by | (x & 3)] / 16.0 - 0.5) * spread;
          const idx = rowOff + (x << 2);
          data[idx]     = Math.max(0, Math.min(255, Math.round((data[idx]     + thr) / step) * step));
          data[idx + 1] = Math.max(0, Math.min(255, Math.round((data[idx + 1] + thr) / step) * step));
          data[idx + 2] = Math.max(0, Math.min(255, Math.round((data[idx + 2] + thr) / step) * step));
        }
      }
      dctx.putImageData(imgData, 0, 0);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.ditherCanvas, 0, 0, S, S);
      ctx.restore();
    } catch (_) {}
  }

  /** SLEEK PRO GALLERY ASCII & FUD TELEMETRY PERIMETER HUD (ZERO overlap over crowns, brains, or shoulders!) */
  drawV3AsciiFudHud(ctx, state, t) {
    const S = this.size;
    ctx.save();
    const ed = String(state.edition || 1).padStart(4, "0");

    // Razor-thin top gallery obsidian glass telemetry bar (y=4..22 — NEVER clips T01-T07 hats!)
    ctx.fillStyle = "rgba(5, 8, 14, 0.74)";
    ctx.fillRect(0, 0, S, 22);
    ctx.fillStyle = "rgba(204, 255, 0, 0.45)";
    ctx.fillRect(0, 22, S, 1);

    ctx.fillStyle = "rgba(218, 255, 65, 0.92)";
    ctx.font = "bold 11px Consolas, monospace";
    const fear = (99.4 + Math.sin(t * 2.7) * 0.5).toFixed(1);
    const blink = Math.floor(t * 3) % 2 === 0 ? "█" : " ";
    ctx.fillText(`SURREAL_FUD_OS // #${ed}/1111 // FEAR:${fear}% // STATUS:LIQUIDATED ${blink}`, 14, 15);

    const bars = 8;
    const activeBars = 5 + Math.floor((Math.sin(t * 4.5) * 0.5 + 0.5) * 3.5);
    const meter = "█".repeat(activeBars) + "░".repeat(bars - activeBars);
    ctx.fillStyle = "rgba(255, 76, 108, 0.92)";
    ctx.fillText(`FUD[${meter}] -99.9%`, S - 172, 15);

    // Razor-thin bottom gallery hex telemetry bar (y=1002..1024)
    ctx.fillStyle = "rgba(5, 8, 14, 0.74)";
    ctx.fillRect(0, S - 22, S, 22);
    ctx.fillStyle = "rgba(0, 240, 255, 0.38)";
    ctx.fillRect(0, S - 23, S, 1);
    ctx.save();
    ctx.beginPath(); ctx.rect(12, S - 20, S - 24, 18); ctx.clip();
    ctx.fillStyle = "rgba(110, 244, 255, 0.86)";
    ctx.font = "bold 11px Consolas, monospace";
    const sx = (t * 82) % 580;
    const hexStr = "0xFUD1: 46 55 44 20 50 41 4E 49 43  ·  MARGIN_CALL.EXE  ·  0xDEADBEEF  ·  BUY HIGH SELL LOW  ·  1929 CRASH  ·  ";
    ctx.fillText(hexStr + hexStr + hexStr, 14 - sx, S - 7);
    ctx.restore();

    // Subtle museum corner registration hairlines (zero clunky text overlapping art!)
    ctx.strokeStyle = "rgba(204, 255, 0, 0.42)";
    ctx.lineWidth = 1.5;
    const m = 14, arm = 18;
    ctx.beginPath();
    ctx.moveTo(m, 30 + arm); ctx.lineTo(m, 30); ctx.lineTo(m + arm, 30);
    ctx.moveTo(S - m - arm, 30); ctx.lineTo(S - m, 30); ctx.lineTo(S - m, 30 + arm);
    ctx.moveTo(m, S - 30 - arm); ctx.lineTo(m, S - 30); ctx.lineTo(m + arm, S - 30);
    ctx.moveTo(S - m - arm, S - 30); ctx.lineTo(S - m, S - 30); ctx.lineTo(S - m, S - 30 - arm);
    ctx.stroke();
    ctx.restore();
  }

  /** VINTAGE DADA MUSEUM COLLAGE TAPE & CATALOG PLATE OVERLAY */
  drawV3CollageFrame(ctx, state) {
    const S = this.size;
    ctx.save();
    // Distressed thin museum border rule
    ctx.strokeStyle = "rgba(244, 238, 224, 0.55)";
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, S - 40, S - 40);

    // Torn translucent vintage sepia masking tape strips at top-left & bottom-right corners!
    const drawTape = (cx, cy, rot) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.fillStyle = "rgba(235, 218, 178, 0.68)";
      ctx.fillRect(-86, -22, 172, 44);
      ctx.strokeStyle = "rgba(140, 120, 82, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-86, -22, 172, 44);
      ctx.restore();
    };
    drawTape(74, 62, -0.58);
    drawTape(S - 74, S - 62, -0.58);

    // Vintage Museum Catalog Plate Stamp (top-right)
    const ed = String(state.edition || 1).padStart(4, "0");
    ctx.fillStyle = "rgba(14, 16, 20, 0.82)";
    ctx.fillRect(S - 296, 30, 266, 38);
    ctx.strokeStyle = "#ccff00";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(S - 296, 30, 266, 38);
    ctx.fillStyle = "#f4eee0";
    ctx.font = "bold 16px Consolas, monospace";
    ctx.fillText(`PLATE MCMXXIX · FIG. #${ed}`, S - 282, 54);

    // Swiss Print Registration Marks (bottom-left)
    ctx.strokeStyle = "#00f0ff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(54, S - 54, 14, 0, Math.PI * 2);
    ctx.moveTo(32, S - 54); ctx.lineTo(76, S - 54);
    ctx.moveTo(54, S - 76); ctx.lineTo(54, S - 32);
    ctx.stroke();
    ctx.restore();
  }

  renderFrame(ctx, state, tSec) {
    if (state.rigMode === "v3") {
      this.renderFrameV3(ctx, state, tSec);
      return;
    }
    const S = this.size;
    const tPortal = state.fxPortal ? tSec * state.speed : 0;

    // 1. Backdrop
    this.drawBackdrop(ctx, state.bgId, tPortal);

    // 2. Compute hierarchical 2.5D breathing & arm-separation pose
    const pose = this.computeRigPose(state, tSec);
    const hasRig = Boolean(state.rigImgs && state.rigImgs.armL && state.rigImgs.torso && state.rigImgs.armR && state.bodyMeta && state.bodyMeta.rig);

    const headScale = (state.tuneHeadScale || 100) / 100.0;
    const headBaseY = state.tuneHeadY || 0;

    if (hasRig) {
      const rigMeta = state.bodyMeta.rig;
      const { armL, torso, armR } = state.rigImgs;
      const fxActive = state.fxPortal || state.fxBreath;

      // 2B. BACK SILHOUETTE-BREAKER ARTIFACTS (K01–K04) — Drawn BEHIND Body & Head, riding Torso FK!
      if (state.backMeta) {
        this.drawBackLayer(ctx, state.backImg, state.backMeta, pose, tSec, state.speed, fxActive, state.backExtraImgs);
      }

      // 3A. BACK LAYER: Right Arm (tucked behind torso's right pec!) + Right Shoulder Gear (G01/G03)
      this.drawRigPart(ctx, armR, rigMeta.armR.box, pose.rs, pose.rsWorld, pose.armR);
      if (state.gearMeta && state.gearImgs && state.gearImgs.armR) {
        ctx.save();
        ctx.translate(pose.rsWorld[0] + pose.armR.dx, pose.rsWorld[1] + pose.armR.dy);
        ctx.rotate(pose.armR.rot);
        ctx.scale(pose.armR.sx, pose.armR.sy);
        ctx.translate(-pose.rs[0], -pose.rs[1]);
        this.drawGearArmR(ctx, state.gearImgs, state.gearMeta, tSec, state.speed, fxActive);
        ctx.restore();
      }

      const shS = this.shSize;
      const shK = shS / S;

      // 3B. Dynamic subtle ambient occlusion shadow cast by Torso onto Back Right Arm
      if (state.fxShadow) {
        const sctx = this.shadowCtx;
        sctx.clearRect(0, 0, shS, shS);
        sctx.save();
        sctx.scale(shK, shK);
        sctx.filter = "blur(7px)";
        sctx.translate(pose.wp[0] + pose.torso.dx + 14, pose.wp[1] + pose.torso.dy + 6);
        sctx.rotate(pose.torso.rot);
        sctx.scale(pose.torso.sx, pose.torso.sy);
        const [tx, ty, tw, th] = rigMeta.torso.box;
        sctx.drawImage(torso, tx - pose.wp[0], ty - pose.wp[1], tw, th);
        sctx.restore();
        sctx.globalCompositeOperation = "source-in";
        sctx.fillStyle = "rgba(5, 6, 12, 0.36)";
        sctx.fillRect(0, 0, shS, shS);
        sctx.globalCompositeOperation = "destination-in";
        sctx.save();
        sctx.scale(shK, shK);
        this.drawRigPart(sctx, armR, rigMeta.armR.box, pose.rs, pose.rsWorld, pose.armR);
        sctx.restore();
        sctx.globalCompositeOperation = "source-over";
        ctx.drawImage(this.shadowCanvas, 0, 0, S, S);
      }

      // 3C. MIDDLE LAYER: Live Animated Chest Portal + Torso (LOCKED to identical waist matrix!)
      ctx.save();
      ctx.translate(pose.wp[0] + pose.torso.dx, pose.wp[1] + pose.torso.dy);
      ctx.rotate(pose.torso.rot);
      ctx.scale(pose.torso.sx, pose.torso.sy);
      ctx.translate(-pose.wp[0], -pose.wp[1]);
      if (state.bodyMeta && (state.bodyMeta.portalQuad || state.bodyMeta.portal)) {
        this.drawPortal(
          ctx,
          state.portalId,
          state.bodyMeta.portal,
          tPortal,
          state.bodyMeta.portalQuad || (state.rigSpec && state.rigSpec.portalQuad),
          state.bodyMeta.portalInnerQuad || (state.rigSpec && state.rigSpec.portalInnerQuad)
        );
      }
      const [tx, ty, tw, th] = rigMeta.torso.box;
      ctx.drawImage(torso, tx, ty, tw, th);
      this.drawBodyFxLayer(ctx, state.bodyMeta, tSec, state.speed, fxActive, state.bodyFxImgs);
      if (state.gearMeta && state.gearImgs && state.gearImgs.torso) {
        this.drawGearTorso(ctx, state.gearImgs, state.gearMeta, tSec, state.speed, fxActive);
      }
      ctx.restore();

      // 3D. Dynamic subtle contact shadow cast by Foreground Left Arm onto Torso ribs/pec!
      if (state.fxShadow) {
        const sctx = this.shadowCtx;
        sctx.clearRect(0, 0, shS, shS);
        sctx.save();
        sctx.scale(shK, shK);
        sctx.filter = "blur(7px)";
        this.drawRigPart(sctx, armL, rigMeta.armL.box, pose.ls, [pose.lsWorld[0] + 12, pose.lsWorld[1] + 8], pose.armL);
        sctx.restore();
        sctx.globalCompositeOperation = "source-in";
        sctx.fillStyle = "rgba(6, 7, 12, 0.34)";
        sctx.fillRect(0, 0, shS, shS);
        sctx.globalCompositeOperation = "destination-in";
        sctx.save();
        sctx.scale(shK, shK);
        this.drawRigPart(sctx, torso, rigMeta.torso.box, pose.wp, pose.wp, pose.torso);
        sctx.restore();
        sctx.globalCompositeOperation = "source-over";
        ctx.drawImage(this.shadowCanvas, 0, 0, S, S);
      }

      // 3E. FRONT LAYER: Foreground Left Arm (ball-joint shoulder rotation!) + Spiked Left Pauldron & Smoke!
      this.drawRigPart(ctx, armL, rigMeta.armL.box, pose.ls, pose.lsWorld, pose.armL);
      if (state.gearMeta && state.gearImgs && state.gearImgs.armL) {
        ctx.save();
        ctx.translate(pose.lsWorld[0] + pose.armL.dx, pose.lsWorld[1] + pose.armL.dy);
        ctx.rotate(pose.armL.rot);
        ctx.scale(pose.armL.sx, pose.armL.sy);
        ctx.translate(-pose.ls[0], -pose.ls[1]);
        this.drawGearArmL(ctx, state.gearImgs, state.gearMeta, tSec, state.speed, fxActive);
        ctx.restore();
      }

      // 4. Dynamic Contact Shadow (Moving Head -> Moving Torso & Shoulders, clipped strictly to body!)
      if (state.fxShadow && state.headImg) {
        const mctx = this.maskCtx;
        mctx.clearRect(0, 0, shS, shS);
        mctx.save();
        mctx.scale(shK, shK);
        this.drawRigPart(mctx, armR, rigMeta.armR.box, pose.rs, pose.rsWorld, pose.armR);
        this.drawRigPart(mctx, torso, rigMeta.torso.box, pose.wp, pose.wp, pose.torso);
        this.drawRigPart(mctx, armL, rigMeta.armL.box, pose.ls, pose.lsWorld, pose.armL);
        mctx.restore();

        const sctx = this.shadowCtx;
        sctx.clearRect(0, 0, shS, shS);
        sctx.save();
        sctx.scale(shK, shK);
        const blurPx = (16 + Math.min(12, pose.head.hover * 0.45)) * shK;
        sctx.filter = `blur(${blurPx.toFixed(1)}px)`;
        sctx.translate(
          pose.nkWorld[0] + pose.head.dx + 4,
          pose.nkWorld[1] + pose.head.dy + headBaseY + 20
        );
        sctx.rotate(pose.head.rot);
        sctx.scale(headScale, headScale);
        sctx.drawImage(state.headImg, -pose.nk[0], -pose.nk[1], S, S);
        sctx.restore();

        const shAlpha = Math.max(0.36, 0.60 - pose.head.hover * 0.008);
        sctx.globalCompositeOperation = "source-in";
        sctx.fillStyle = `rgba(6, 7, 12, ${shAlpha.toFixed(2)})`;
        sctx.fillRect(0, 0, shS, shS);
        sctx.globalCompositeOperation = "destination-in";
        sctx.drawImage(this.maskCanvas, 0, 0);
        sctx.globalCompositeOperation = "source-over";
        ctx.drawImage(this.shadowCanvas, 0, 0, S, S);
      }

      // 5. MONOLITH HEAD LAYER + LOCKED EYES, MOUTHS & HATS (bob & tilt in 100% lockstep!)
      if (state.headImg) {
        const fxActive = state.fxPortal || state.fxBreath;
        ctx.save();
        ctx.translate(
          pose.nkWorld[0] + pose.head.dx,
          pose.nkWorld[1] + pose.head.dy + headBaseY
        );
        ctx.rotate(pose.head.rot);
        ctx.scale(headScale, headScale);
        ctx.translate(-pose.nk[0], -pose.nk[1]);
        this.drawHeadLayer(ctx, state.headImg, state.headMeta, tSec, state.speed, fxActive, state.headFxImgs);
        if (state.eyeMeta) {
          this.drawEyeLayer(ctx, state.eyeImg, state.eyeMeta, tSec, state.speed, fxActive, state.rigSpec, state.eyeMmImgs, state.eyeBases);
        }
        if (state.auraMeta) {
          this.drawAuraHeadTrails(ctx, state.auraMeta, tSec, state.speed, fxActive);
        }
        if (state.mouthMeta) {
          this.drawMouthLayer(ctx, state.mouthImg, state.mouthMeta, tSec, state.speed, fxActive);
        }
        if (state.hatMeta) {
          this.drawHatLayer(ctx, state.hatImg, state.hatMeta, tSec, state.speed, fxActive, state.hatExtraImgs);
        }
        ctx.restore();
      }

      // 5B. FOREGROUND OVER-SILHOUETTE FLOATING FAMILIARS & ORBITING ZERO-G RELICS (A01–A03)
      if (state.auraMeta) {
        this.drawAuraForeground(ctx, state.auraMeta, state.auraImgs, tSec, state.speed, fxActive);
      }
    } else {
      // Fallback: Single-layer body (used by fast 12-card static collection grid)
      if (state.backMeta) {
        this.drawBackLayer(ctx, state.backImg, state.backMeta, null, tSec, state.speed, true, state.backExtraImgs);
      }
      if (state.bodyMeta && (state.bodyMeta.portalQuad || state.bodyMeta.portal)) {
        this.drawPortal(
          ctx,
          state.portalId,
          state.bodyMeta.portal,
          tPortal,
          state.bodyMeta.portalQuad || (state.rigSpec && state.rigSpec.portalQuad),
          state.bodyMeta.portalInnerQuad || (state.rigSpec && state.rigSpec.portalInnerQuad)
        );
      }
      if (state.bodyImg) {
        ctx.drawImage(state.bodyImg, 0, 0, S, S);
        this.drawBodyFxLayer(ctx, state.bodyMeta, tSec, state.speed, true, state.bodyFxImgs);
      }
      if (state.gearMeta && state.gearImgs) {
        this.drawGearArmR(ctx, state.gearImgs, state.gearMeta, tSec, state.speed, true);
        this.drawGearTorso(ctx, state.gearImgs, state.gearMeta, tSec, state.speed, true);
        this.drawGearArmL(ctx, state.gearImgs, state.gearMeta, tSec, state.speed, true);
      }
      if (state.headImg) {
        const pivotX = pose.nk[0];
        const pivotY = pose.nk[1];
        if (state.fxShadow && state.bodyImg) {
          const shS = this.shSize;
          const shK = shS / S;
          const sctx = this.shadowCtx;
          sctx.clearRect(0, 0, shS, shS);
          sctx.save();
          sctx.scale(shK, shK);
          sctx.filter = "blur(9px)";
          sctx.translate(pivotX + 4, pivotY + headBaseY + 20);
          sctx.scale(headScale, headScale);
          sctx.drawImage(state.headImg, -pivotX, -pivotY, S, S);
          sctx.restore();
          sctx.globalCompositeOperation = "source-in";
          sctx.fillStyle = "rgba(6, 7, 12, 0.58)";
          sctx.fillRect(0, 0, shS, shS);
          sctx.globalCompositeOperation = "destination-in";
          sctx.drawImage(state.bodyImg, 0, 0, shS, shS);
          sctx.globalCompositeOperation = "source-over";
          ctx.drawImage(this.shadowCanvas, 0, 0, S, S);
        }
        ctx.save();
        ctx.translate(pivotX, pivotY + headBaseY);
        ctx.scale(headScale, headScale);
        ctx.translate(-pivotX, -pivotY);
        this.drawHeadLayer(ctx, state.headImg, state.headMeta, tSec, state.speed, true, state.headFxImgs);
        if (state.eyeMeta) {
          this.drawEyeLayer(ctx, state.eyeImg, state.eyeMeta, tSec, state.speed, true, state.rigSpec, state.eyeMmImgs, state.eyeBases);
        }
        if (state.auraMeta) {
          this.drawAuraHeadTrails(ctx, state.auraMeta, tSec, state.speed, true);
        }
        if (state.mouthMeta) {
          this.drawMouthLayer(ctx, state.mouthImg, state.mouthMeta, tSec, state.speed, true);
        }
        if (state.hatMeta) {
          this.drawHatLayer(ctx, state.hatImg, state.hatMeta, tSec, state.speed, true);
        }
        ctx.restore();
      }
      if (state.auraMeta) {
        this.drawAuraForeground(ctx, state.auraMeta, state.auraImgs, tSec, state.speed, true);
      }
    }

    // Optional live rig skeleton debug overlay
    if (state.fxRigDebug && hasRig) {
      this.drawDebugRigOverlay(ctx, pose);
    }

    // 6. Periodic Surgical RGB Glitch Pulse (brief clean burst every 4.0s — synced to loop!)
    if (state.fxGlitch && state.speed > 0) {
      const cycle = (tSec * state.speed) % 4.0;
      if (cycle > 3.74) {
        const intensity = Math.sin(((cycle - 3.74) / 0.26) * Math.PI);
        const yBand = Math.floor(S * 0.48 + Math.sin(tSec * 40) * 90);
        const hBand = 14 + Math.floor(intensity * 26);
        const shift = Math.floor((Math.random() - 0.5) * 34 * intensity);
        try {
          ctx.drawImage(ctx.canvas, 0, yBand, S, hBand, shift, yBand, S, hBand);
          ctx.fillStyle = `rgba(0, 240, 255, ${0.22 * intensity})`;
          ctx.fillRect(0, yBand, S, 4);
          ctx.fillStyle = `rgba(255, 0, 122, ${0.24 * intensity})`;
          ctx.fillRect(0, yBand + hBand - 4, S, 4);
        } catch (_) {}
      }
    }

    // 7. Analog Stop-Motion Paper Grain (6fps tactile zine shimmer!)
    if (state.fxGrain) {
      const tick = Math.floor(tSec * 6 * Math.max(0.5, state.speed));
      if (tick !== this.lastGrainTick) {
        this.refreshGrain();
        this.lastGrainTick = tick;
      }
      ctx.save();
      ctx.globalCompositeOperation = "overlay";
      const pat = ctx.createPattern(this.grainCanvas, "repeat");
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, S, S);
      ctx.restore();
    }
  }
}

window.SurrealMotionEngine = SurrealMotionEngine;
