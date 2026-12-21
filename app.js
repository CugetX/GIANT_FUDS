/**
 * SURREAL FUDS V3.5 // MAGIC 1,111 NFT CANDY MACHINE STUDIO CONTROLLER
 * 22° 3D Modular Rig · 126M+ Combos · Vintage Collage × Classic Art × Real-Time 60FPS VFX
 * + Deterministic Zero-Duplicate 1,111 NFT Collection Forge & ERC-721 / OpenSea Exporter
 */
(async function () {
  let manifest = window.SURREAL_FUDS_MANIFEST || {};
  const cacheBust = Date.now();
  try {
    const res = await fetch(`traits_manifest.json?t=${cacheBust}`, { cache: "no-store" });
    if (res.ok) manifest = await res.json();
  } catch (_) {}

  manifest.skins = manifest.skins || [];
  manifest.eyes = manifest.eyes || [{ id: "E00", name: "Faceless Blank", rarity: "Common", file: null, thumb: null }];
  manifest.mouths = manifest.mouths || [{ id: "M00", name: "No Mouth", rarity: "Common", file: null, thumb: null }];
  manifest.outfits = manifest.outfits || [{ id: "O00", name: "Bare Vinyl", rarity: "Common", parts: null, thumb: null }];
  manifest.shoulderpads = manifest.shoulderpads || [{ id: "SP00", name: "Bare Shoulders", rarity: "Common", parts: null, thumb: null }];
  manifest.hats = manifest.hats || [{ id: "T00", name: "Bare Head", rarity: "Common", file: null, thumb: null }];
  manifest.back = manifest.back || [{ id: "K00", name: "Clean Silhouette", rarity: "Common", file: null, thumb: null }];
  manifest.auras = manifest.auras || [{ id: "A00", name: "Clean Studio Air", rarity: "Common", anim: "NONE", familiar: null, thumb: null }];
  manifest.backdrops = manifest.backdrops || [];
  manifest.oneOfOnes = manifest.oneOfOnes || [];

  const bust = (url) => (typeof url === "string" ? url.split("?")[0] + `?t=${cacheBust}` : url);

  manifest.oneOfOnes.forEach((h) => {
    h.thumb = bust(h.thumb);
    if (h.rig) {
      ["legs", "armR", "body", "armL"].forEach((k) => {
        if (h.rig[k]) h.rig[k] = bust(h.rig[k]);
      });
    }
  });

  manifest.skins.forEach((s) => {
    s.thumb = bust(s.thumb);
    if (s.rig) {
      ["legs", "armR", "body", "armL"].forEach((k) => {
        if (s.rig[k]) s.rig[k] = bust(s.rig[k]);
      });
    }
    if (s.fxSprites) {
      Object.keys(s.fxSprites).forEach((k) => {
        if (s.fxSprites[k]) s.fxSprites[k] = bust(s.fxSprites[k]);
      });
    }
  });
  manifest.eyes.forEach((x) => { x.file = bust(x.file); x.thumb = bust(x.thumb); });
  manifest.mouths.forEach((x) => { x.file = bust(x.file); x.thumb = bust(x.thumb); });
  manifest.outfits.forEach((x) => {
    x.thumb = bust(x.thumb);
    if (x.parts) {
      ["torso", "armL", "armR"].forEach((k) => { if (x.parts[k]) x.parts[k] = bust(x.parts[k]); });
    }
  });
  manifest.shoulderpads.forEach((x) => {
    x.thumb = bust(x.thumb);
    if (x.parts) {
      ["armL", "armR"].forEach((k) => { if (x.parts[k]) x.parts[k] = bust(x.parts[k]); });
    }
  });
  manifest.hats.forEach((x) => { x.file = bust(x.file); x.thumb = bust(x.thumb); });
  manifest.back.forEach((x) => {
    x.file = bust(x.file);
    x.spin = bust(x.spin);
    x.thumb = bust(x.thumb);
  });
  manifest.auras.forEach((x) => { x.familiar = bust(x.familiar); x.familiar2 = bust(x.familiar2); x.familiar3 = bust(x.familiar3); x.thumb = bust(x.thumb); });
  const backdropFileMap = {};
  manifest.backdrops.forEach((b) => {
    if (b.file) backdropFileMap[b.id] = bust(b.file);
  });

  // Preload Pro PVFX Foundry spritesheets (embers, sparks, magic_circle, portal_idle, arcane_rain)
  const pvfxSheets = {};
  if (manifest.pvfx) {
    Object.entries(manifest.pvfx).forEach(([slug, meta]) => {
      const url = bust(meta.file);
      pvfxSheets[slug] = { meta, img: null };
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.onload = () => { pvfxSheets[slug].img = im; };
      im.src = url;
    });
  }

  const engine = new window.SurrealMotionEngine();
  const imgCache = new Map();
  const tintedCache = new Map();

  // Optional WebAudio retro-synth Candy Machine slot sound (zero external audio files!)
  let audioCtx = null;
  function playTick(freq = 520, dur = 0.045, vol = 0.06) {
    if (!state.fxSound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "triangle";
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }
  function playJackpot(isHighTier) {
    if (!state.fxSound) return;
    const notes = isHighTier ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25];
    notes.forEach((f, i) => setTimeout(() => playTick(f, 0.16, 0.075), i * 65));
  }

  function getSkinTintedAsset(img, skinMeta, isMouth, itemMeta) {
    // All V3/NB3 32-bit RGBA eyes and mouths are full-color standalone artworks;
    // never monochrome-tint unless an item explicitly opts in via allowSkinTint.
    if (!img || !skinMeta || !skinMeta.lidTint || !itemMeta || !itemMeta.allowSkinTint) return img;
    const key = `${img.src}|${skinMeta.id}|${isMouth ? "M" : "E"}`;
    if (tintedCache.has(key)) return tintedCache.get(key);
    const c = document.createElement("canvas");
    c.width = img.naturalWidth || 1024;
    c.height = img.naturalHeight || 1024;
    const g = c.getContext("2d");
    g.drawImage(img, 0, 0, c.width, c.height);
    const id = g.getImageData(0, 0, c.width, c.height);
    const d = id.data;
    const [tr, tg, tb] = skinMeta.lidTint;
    const tLum = (tr * 0.299 + tg * 0.587 + tb * 0.114) / 255.0;
    const refLum = 0.79;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 4) continue;
      const r = d[i], gr = d[i + 1], b = d[i + 2];
      const lum = (r * 0.299 + gr * 0.587 + b * 0.114) / 255.0;
      if (!isMouth) {
        if ((gr - r) <= 8 || lum <= 0.28) continue;
      }
      const shade = Math.max(0.15, Math.min(1.35, lum / refLum));
      const specBoost = tLum < 0.35 ? Math.max(0, (shade - 0.98) * 140) : 0;
      d[i] = Math.max(0, Math.min(255, Math.round(tr * shade + specBoost)));
      d[i + 1] = Math.max(0, Math.min(255, Math.round(tg * shade + specBoost)));
      d[i + 2] = Math.max(0, Math.min(255, Math.round(tb * shade + specBoost)));
    }
    g.putImageData(id, 0, 0);
    tintedCache.set(key, c);
    return c;
  }

  function loadImg(url) {
    if (!url) return Promise.resolve(null);
    if (imgCache.has(url)) return imgCache.get(url);
    const p = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
    imgCache.set(url, p);
    return p;
  }

  async function loadV3SkinRig(skinMeta) {
    if (!skinMeta || !skinMeta.rig) return null;
    const [legs, armR, body, armL] = await Promise.all([
      loadImg(skinMeta.rig.legs),
      loadImg(skinMeta.rig.armR),
      loadImg(skinMeta.rig.body),
      loadImg(skinMeta.rig.armL),
    ]);
    return { legs, armR, body, armL };
  }

  async function loadSkinFxSprites(skinMeta) {
    if (!skinMeta || !skinMeta.fxSprites) return null;
    const keys = Object.keys(skinMeta.fxSprites).filter((k) => typeof skinMeta.fxSprites[k] === "string");
    if (!keys.length) return null;
    const loaded = await Promise.all(keys.map((k) => loadImg(skinMeta.fxSprites[k])));
    const out = {};
    keys.forEach((k, i) => (out[k] = loaded[i]));
    return out;
  }

  async function loadOutfitParts(outfitMeta) {
    if (!outfitMeta || !outfitMeta.parts) return null;
    const keys = ["torso", "armL", "armR"].filter((k) => typeof outfitMeta.parts[k] === "string");
    if (!keys.length) return null;
    const loaded = await Promise.all(keys.map((k) => loadImg(outfitMeta.parts[k])));
    const out = {};
    keys.forEach((k, i) => (out[k] = loaded[i]));
    return out;
  }

  async function loadPadParts(padMeta) {
    if (!padMeta || !padMeta.parts) return null;
    const keys = ["armL", "armR"].filter((k) => typeof padMeta.parts[k] === "string");
    if (!keys.length) return null;
    const loaded = await Promise.all(keys.map((k) => loadImg(padMeta.parts[k])));
    const out = {};
    keys.forEach((k, i) => (out[k] = loaded[i]));
    return out;
  }

  async function loadAuraExtra(auraMeta) {
    if (!auraMeta || (!auraMeta.familiar && !auraMeta.familiar2 && !auraMeta.familiar3)) return null;
    const [familiar, familiar2, familiar3] = await Promise.all([
      auraMeta.familiar ? loadImg(auraMeta.familiar) : Promise.resolve(null),
      auraMeta.familiar2 ? loadImg(auraMeta.familiar2) : Promise.resolve(null),
      auraMeta.familiar3 ? loadImg(auraMeta.familiar3) : Promise.resolve(null),
    ]);
    return { familiar, familiar2, familiar3 };
  }

  // Deterministic PRNG (Mulberry32 + FNV-1a seed hash) for reproducible 1,111 NFT Collection Forge!
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function makeRng(seedStr) {
    let a = hashSeed(seedStr) || 19291111;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const RARITY_WEIGHT = { Common: 44, Rare: 30, Epic: 18, Legendary: 8 };
  const RARITY_POINTS = { Common: 35, Rare: 85, Epic: 165, Legendary: 280 };

  function pickWeighted(list, rng = Math.random) {
    const total = list.reduce((s, x) => s + (RARITY_WEIGHT[x.rarity] || 25), 0);
    let r = rng() * total;
    for (const item of list) {
      r -= RARITY_WEIGHT[item.rarity] || 25;
      if (r <= 0) return item;
    }
    return list[0];
  }

  function computeTokenRarity(combo) {
    if (combo && combo.oneOfOneId) {
      return { tier: "MYTHIC", score: 9999 };
    }
    const s = manifest.skins[combo.skinIdx] || manifest.skins[0];
    const e = manifest.eyes[combo.eyeIdx] || manifest.eyes[0];
    const m = manifest.mouths[combo.mouthIdx] || manifest.mouths[0];
    const o = manifest.outfits[combo.outfitIdx] || manifest.outfits[0];
    const sp = manifest.shoulderpads[combo.padIdx || 0] || manifest.shoulderpads[0];
    const t = manifest.hats[combo.hatIdx] || manifest.hats[0];
    const k = manifest.back[combo.backIdx] || manifest.back[0];
    const a = manifest.auras[combo.auraIdx] || manifest.auras[0];
    const p = window.PORTAL_MODES.find((x) => x.id === combo.portalId) || window.PORTAL_MODES[0];
    const bg = window.BACKDROP_MODES.find((x) => x.id === combo.bgId) || window.BACKDROP_MODES[0];

    const parts = [s, e, m, o, sp, t, k, a, p, bg];
    let score = 0;
    let legCount = 0;
    let epicCount = 0;
    parts.forEach((x) => {
      if (!x || (x.id && x.id.endsWith("00") && x.id !== "BG00")) return;
      score += RARITY_POINTS[x.rarity] || 40;
      if (x.rarity === "Legendary") legCount++;
      if (x.rarity === "Epic") epicCount++;
    });
    if (a.id === "A10") score += 220;

    let tier = "COMMON";
    if (a.id === "A10") tier = "MYTHIC";
    else if (score >= 1120 || (legCount >= 3 && score >= 1020)) tier = "LEGENDARY";
    else if (score >= 920 || (legCount >= 2 && score >= 860)) tier = "EPIC";
    else if (score >= 720) tier = "RARE";
    return { tier, score };
  }

  function buildErc721Metadata(edition, combo) {
    if (combo && combo.oneOfOneId) {
      const h = manifest.oneOfOnes.find((x) => x.id === combo.oneOfOneId) || manifest.oneOfOnes[0];
      const a = manifest.auras[combo.auraIdx] || manifest.auras[0];
      const bg = window.BACKDROP_MODES.find((x) => x.id === combo.bgId) || window.BACKDROP_MODES[0];
      return {
        name: `SURREAL FUD 1/1 // ${h.name}`,
        edition: "1/1",
        supply: 1111,
        dna: `1OF1-${h.id}-${a.id}-${bg.id}`,
        rarity_tier: "MYTHIC",
        rarity_score: 9999,
        description: `${h.name} — Hand-sculpted 1/1 Mythic Special from the SURREAL FUDS 1,111 collection with live 60fps soft-body animation.`,
        attributes: [
          ...(h.traits || []).map((t) => ({ trait_type: t.k, value: t.v })),
          { trait_type: "VFX Aura", value: a.name },
          { trait_type: "Backdrop", value: bg.name },
          { trait_type: "Rarity Tier", value: "MYTHIC 1/1" },
        ],
      };
    }
    const s = manifest.skins[combo.skinIdx] || manifest.skins[0];
    const e = manifest.eyes[combo.eyeIdx] || manifest.eyes[0];
    const m = manifest.mouths[combo.mouthIdx] || manifest.mouths[0];
    const o = manifest.outfits[combo.outfitIdx] || manifest.outfits[0];
    const sp = manifest.shoulderpads[combo.padIdx || 0] || manifest.shoulderpads[0];
    const t = manifest.hats[combo.hatIdx] || manifest.hats[0];
    const k = manifest.back[combo.backIdx] || manifest.back[0];
    const a = manifest.auras[combo.auraIdx] || manifest.auras[0];
    const p = window.PORTAL_MODES.find((x) => x.id === combo.portalId) || window.PORTAL_MODES[0];
    const bg = window.BACKDROP_MODES.find((x) => x.id === combo.bgId) || window.BACKDROP_MODES[0];
    const { tier, score } = computeTokenRarity(combo);
    const dna = `${s.id}-${e.id}-${m.id}-${o.id}-${sp.id}-${t.id}-${k.id}-${a.id}-${p.id}-${bg.id}`;
    return {
      name: `SURREAL FUD #${String(edition).padStart(4, "0")}`,
      edition,
      supply: 1111,
      dna,
      rarity_tier: tier,
      rarity_score: score,
      description: "SURREAL FUDS V3 — 1,111 animated 22° 3D designer-toy monoliths fusing vintage 1929 FUD broadsheets, classical Renaissance & Surrealist art, and real-time 60fps CRT VFX.",
      attributes: [
        { trait_type: "Skin", value: s.name },
        { trait_type: "Eyes", value: e.name },
        { trait_type: "Mouth", value: m.name },
        { trait_type: "Outfit", value: o.name },
        { trait_type: "Shoulderpads", value: sp.name },
        { trait_type: "Headgear", value: t.name },
        { trait_type: "Back Relic", value: k.name },
        { trait_type: "VFX Aura", value: a.name },
        { trait_type: "Chest Monitor Portal", value: s.noPortal ? "None (Surreal Solid Body)" : p.name },
        { trait_type: "Collage Backdrop", value: bg.name },
        { trait_type: "Rarity Tier", value: tier },
      ],
    };
  }

  function idxById(arr, id, fallback = 0) {
    const i = arr.findIndex((x) => x.id === id);
    return i >= 0 ? i : fallback;
  }

  // Deterministic 1,111 Unique Collection Forge!
  let forgedCollection = [];
  let forgeFilterTier = "ALL";
  let forgePage = 0;

  function forgeCollection1111(seedStr = "FUD-1929") {
    const rng = makeRng(seedStr);
    const seen = new Set();
    const list = [];
    const nonBlank = (arr) => (arr.length > 1 ? arr.slice(1) : arr);
    const pickOpt = (arr, blankChance) =>
      arr.length <= 1 ? 0 : rng() < blankChance ? 0 : arr.indexOf(pickWeighted(nonBlank(arr), rng));

    // Prefer Vintage Collage Backdrops (78% collage BG08-BG13, 22% graphic BG00-BG07)
    const collageBgs = window.BACKDROP_MODES.filter((b) => b.collage);
    const studioBgs = window.BACKDROP_MODES.filter((b) => !b.collage);

    // 1. Curate 15 Legendary/Mythic 1/1 Showstopper Grails scattered cleanly across token IDs!
    const mythicSlots = new Set([1, 7, 29, 69, 111, 222, 333, 420, 555, 666, 777, 888, 999, 1024, 1111]);

    for (let ed = 1; ed <= 1111; ed++) {
      let combo = null;
      for (let tries = 0; tries < 60; tries++) {
        const isMythic = mythicSlots.has(ed);
        let skinIdx, eyeIdx, mouthIdx, outfitIdx, padIdx, hatIdx, backIdx, auraIdx, portalId, bgId;
        if (isMythic) {
          const exoticSkins = manifest.skins.filter((s) => s.rarity === "Legendary" || s.rarity === "Epic" || s.id === "S02");
          skinIdx = manifest.skins.indexOf(exoticSkins[Math.floor(rng() * exoticSkins.length)]);
          eyeIdx = manifest.eyes.indexOf(pickWeighted(nonBlank(manifest.eyes), rng));
          mouthIdx = manifest.mouths.indexOf(pickWeighted(nonBlank(manifest.mouths), rng));
          outfitIdx = manifest.outfits.indexOf(pickWeighted(nonBlank(manifest.outfits), rng));
          padIdx = manifest.shoulderpads.indexOf(pickWeighted(nonBlank(manifest.shoulderpads), rng));
          hatIdx = manifest.hats.indexOf(pickWeighted(nonBlank(manifest.hats), rng));
          backIdx = manifest.back.indexOf(pickWeighted(nonBlank(manifest.back), rng));
          auraIdx = idxById(manifest.auras, "A10", manifest.auras.length - 1);
          portalId = window.PORTAL_MODES[Math.floor(rng() * window.PORTAL_MODES.length)].id;
          bgId = collageBgs[Math.floor(rng() * collageBgs.length)].id;
        } else {
          skinIdx = manifest.skins.indexOf(pickWeighted(manifest.skins, rng));
          eyeIdx = pickOpt(manifest.eyes, 0.02);
          mouthIdx = pickOpt(manifest.mouths, 0.04);
          outfitIdx = pickOpt(manifest.outfits, 0.14);
          padIdx = pickOpt(manifest.shoulderpads, 0.20);
          hatIdx = pickOpt(manifest.hats, 0.12);
          backIdx = pickOpt(manifest.back, 0.18);
          const nonMythicAuras = manifest.auras.filter((x) => x.id !== "A10");
          const aPick = pickOpt(nonMythicAuras, 0.18);
          auraIdx = manifest.auras.indexOf(nonMythicAuras[aPick] || manifest.auras[0]);
          portalId = pickWeighted(window.PORTAL_MODES, rng).id;
          const compBgs = window.BACKDROP_MODES.filter((b) => b.computer);
          const rBg = rng();
          bgId = rBg < 0.62
            ? compBgs[Math.floor(rng() * compBgs.length)].id
            : rBg < 0.94
            ? pickWeighted(collageBgs, rng).id
            : studioBgs[Math.floor(rng() * studioBgs.length)].id;
        }
        const dna = `${skinIdx}-${eyeIdx}-${mouthIdx}-${outfitIdx}-${padIdx}-${hatIdx}-${backIdx}-${auraIdx}-${portalId}-${bgId}`;
        if (!seen.has(dna)) {
          seen.add(dna);
          combo = { edition: ed, skinIdx, eyeIdx, mouthIdx, outfitIdx, padIdx, hatIdx, backIdx, auraIdx, portalId, bgId };
          break;
        }
      }
      const { tier, score } = computeTokenRarity(combo);
      combo.tier = tier;
      combo.score = score;
      list.push(combo);
    }
    forgedCollection = list;
    return list;
  }

  // Hero Showstopper Initial State (Obsidian + Cyber Visor + 24K Grill + Caution Vest + Tin-Foil -99% FUD + FUD Candle Wings + Live ASCII Rain + 1-Bit Hokusai Win95!)

  const state = {
    rigMode: manifest.rigMode || "v3",
    rigSpec: manifest.rigSpec || null,
    oneOfOneId: null,
    skinIdx: idxById(manifest.skins, "S02", 0),
    eyeIdx: idxById(manifest.eyes, "E03", 1),
    mouthIdx: idxById(manifest.mouths, "M03", 1),
    outfitIdx: idxById(manifest.outfits, "O03", 0),
    padIdx: idxById(manifest.shoulderpads, "SP03", 0),
    hatIdx: idxById(manifest.hats, "T04", 0),
    backIdx: idxById(manifest.back, "K04", 0),
    auraIdx: idxById(manifest.auras, "A04", 0),
    portalId: "P11",
    bgId: "BG22",
    idleMode: "BREATH",
    edition: 1,
    mintedCount: 1,
    v3RigImgs: null,
    skinFxImgs: null,
    eyeImg: null,
    mouthImg: null,
    outfitImgs: null,
    padImgs: null,
    hatImg: null,
    backImg: null,
    backSpinImg: null,
    bgImg: null,
    pvfxSheets,
    auraImgs: null,
    skinMeta: manifest.skins[0],
    eyeMeta: manifest.eyes[0],
    mouthMeta: manifest.mouths[0],
    outfitMeta: manifest.outfits[0],
    padMeta: manifest.shoulderpads[0],
    hatMeta: manifest.hats[0],
    backMeta: manifest.back[0],
    auraMeta: manifest.auras[0],
    fxPortal: true,
    fxBreath: true,
    fxParallax: true,
    parallaxX: 0,
    parallaxY: 0,
    targetPx: 0,
    targetPy: 0,
    fxDither: false,
    fxAsciiHud: true,
    fxBloom: true,
    fxCollageFrame: false,
    fxChroma: false,
    fxScanlines: true,
    fxGlitch: true,
    fxGrain: true,
    fxShadow: true,
    fxSound: true,
    fxRigDebug: false,
    speed: 1.0,
    rigIntensity: 1.0,
    armSwing: 1.15,
    rolling: false,
    history: [],
  };

  const mainCanvas = document.getElementById("main-canvas");
  const mainCtx = mainCanvas.getContext("2d");
  const pfp120 = document.getElementById("pfp-120").getContext("2d");
  const pfp52 = document.getElementById("pfp-52").getContext("2d");

  let loadTicket = 0;
  async function selectCombo(opts = {}) {
    const hasModularChange = [
      "skinIdx", "eyeIdx", "mouthIdx", "outfitIdx", "padIdx", "hatIdx", "backIdx", "portalId"
    ].some((k) => opts[k] !== undefined);
    const nextOneOfOneId = opts.oneOfOneId !== undefined
      ? opts.oneOfOneId
      : (hasModularChange ? null : state.oneOfOneId);

    const {
      skinIdx = state.skinIdx,
      eyeIdx = state.eyeIdx,
      mouthIdx = state.mouthIdx,
      outfitIdx = state.outfitIdx,
      padIdx = state.padIdx,
      hatIdx = state.hatIdx,
      backIdx = state.backIdx,
      auraIdx = state.auraIdx,
      portalId = state.portalId,
      bgId = state.bgId,
      pushHistory = false,
    } = opts;

    const ticket = ++loadTicket;
    const aMeta = manifest.auras[auraIdx] || manifest.auras[0];

    if (nextOneOfOneId) {
      const hMeta = manifest.oneOfOnes.find((x) => x.id === nextOneOfOneId);
      if (hMeta) {
        const [v3RigImgs, aImgs, bgImg] = await Promise.all([
          loadV3SkinRig(hMeta),
          loadAuraExtra(aMeta),
          loadImg(backdropFileMap[bgId] || null),
        ]);
        if (ticket !== loadTicket) return;
        state.oneOfOneId = hMeta.id;
        state.auraIdx = auraIdx;
        state.bgId = bgId;
        state.skinMeta = hMeta;
        state.auraMeta = aMeta;
        state.v3RigImgs = v3RigImgs;
        state.skinFxImgs = null;
        state.eyeImg = null;
        state.mouthImg = null;
        state.outfitImgs = null;
        state.padImgs = null;
        state.hatImg = null;
        state.backImg = null;
        state.backSpinImg = null;
        state.auraImgs = aImgs;
        state.bgImg = bgImg;
        syncUI();
        if (pushHistory) setTimeout(saveHistoryThumb, 70);
        return;
      }
    }

    const sMeta = manifest.skins[skinIdx] || manifest.skins[0];
    const eMeta = manifest.eyes[eyeIdx] || manifest.eyes[0];
    const mMeta = manifest.mouths[mouthIdx] || manifest.mouths[0];
    const oMeta = manifest.outfits[outfitIdx] || manifest.outfits[0];
    const spMeta = manifest.shoulderpads[padIdx] || manifest.shoulderpads[0];
    const tMeta = manifest.hats[hatIdx] || manifest.hats[0];
    const kMeta = manifest.back[backIdx] || manifest.back[0];

    const [v3RigImgs, skinFxImgs, eImg, mImg, oImgs, spImgs, tImg, kImg, kSpinImg, aImgs, bgImg] = await Promise.all([
      loadV3SkinRig(sMeta),
      loadSkinFxSprites(sMeta),
      loadImg(eMeta.file),
      loadImg(mMeta.file),
      loadOutfitParts(oMeta),
      loadPadParts(spMeta),
      loadImg(tMeta.file),
      loadImg(kMeta.file),
      loadImg(kMeta.spin || null),
      loadAuraExtra(aMeta),
      loadImg(backdropFileMap[bgId] || null),
    ]);
    if (ticket !== loadTicket) return;

    state.oneOfOneId = null;
    state.skinIdx = skinIdx;
    state.eyeIdx = eyeIdx;
    state.mouthIdx = mouthIdx;
    state.outfitIdx = outfitIdx;
    state.padIdx = padIdx;
    state.hatIdx = hatIdx;
    state.backIdx = backIdx;
    state.auraIdx = auraIdx;
    state.portalId = portalId;
    state.bgId = bgId;
    state.skinMeta = sMeta;
    state.eyeMeta = eMeta;
    state.mouthMeta = mMeta;
    state.outfitMeta = oMeta;
    state.padMeta = spMeta;
    state.hatMeta = tMeta;
    state.backMeta = kMeta;
    state.auraMeta = aMeta;
    state.v3RigImgs = v3RigImgs;
    state.skinFxImgs = skinFxImgs;
    state.eyeImg = getSkinTintedAsset(eImg, sMeta, false, eMeta);
    state.mouthImg = getSkinTintedAsset(mImg, sMeta, true, mMeta);
    state.outfitImgs = oImgs;
    state.padImgs = spImgs;
    state.hatImg = tImg;
    state.backImg = kImg;
    state.backSpinImg = kSpinImg;
    state.auraImgs = aImgs;
    state.bgImg = bgImg;
    syncUI();

    if (pushHistory) {
      setTimeout(saveHistoryThumb, 70);
    }
  }

  function syncUI() {
    const mark = (sel, idx) => {
      document.querySelectorAll(`${sel} .thumb-card`).forEach((el, i) => el.classList.toggle("selected", i === idx));
    };
    const active1of1Idx = state.oneOfOneId ? manifest.oneOfOnes.findIndex((x) => x.id === state.oneOfOneId) : -1;
    mark("#grid-oneofones", active1of1Idx);
    mark("#grid-skins", state.oneOfOneId ? -1 : state.skinIdx);
    mark("#grid-eyes", state.oneOfOneId ? -1 : state.eyeIdx);
    mark("#grid-mouths", state.oneOfOneId ? -1 : state.mouthIdx);
    mark("#grid-outfits", state.oneOfOneId ? -1 : state.outfitIdx);
    mark("#grid-pads", state.oneOfOneId ? -1 : state.padIdx);
    mark("#grid-hats", state.oneOfOneId ? -1 : state.hatIdx);
    mark("#grid-back", state.oneOfOneId ? -1 : state.backIdx);
    mark("#grid-auras", state.auraIdx);

    document.querySelectorAll("#grid-portals .chip").forEach((el) => el.classList.toggle("selected", !state.oneOfOneId && el.dataset.id === state.portalId));
    document.querySelectorAll("#grid-bgs .chip").forEach((el) => el.classList.toggle("selected", el.dataset.id === state.bgId));
    document.querySelectorAll(".idle-pill").forEach((el) => el.classList.toggle("selected", el.dataset.mode === state.idleMode));

    if (state.oneOfOneId) {
      const h = state.skinMeta;
      document.getElementById("edition-badge").textContent = h.editionLabel || `SURREAL FUD 1/1 // ${h.name.toUpperCase()}`;
      document.getElementById("dna-badge").textContent = `DNA: 1/1·${h.id}${state.auraMeta.id !== "A00" ? "·" + state.auraMeta.id : ""}·${state.bgId}`;
    } else {
      const edStr = String(state.edition).padStart(4, "0");
      document.getElementById("edition-badge").textContent = `SURREAL FUD #${edStr} / 1111`;
      const extraDna = [state.outfitMeta.id, state.padMeta.id, state.hatMeta.id, state.backMeta.id, state.auraMeta.id]
        .filter((id) => !id.endsWith("00"))
        .join("·");
      document.getElementById("dna-badge").textContent =
        `DNA: ${state.skinMeta.id}·${state.eyeMeta.id}·${state.mouthMeta.id}${extraDna ? "·" + extraDna : ""}·${state.portalId}·${state.bgId}`;
    }
    document.getElementById("stat-minted").textContent = String(state.mintedCount);

    const { tier, score } = computeTokenRarity(state);
    const rp = document.getElementById("rarity-pill");
    rp.textContent = tier === "MYTHIC" ? "MYTHIC 1/1" : tier;
    rp.className = `rarity-pill rar-${tier.toLowerCase()}`;
    document.getElementById("rarity-score").textContent = `${score.toLocaleString()} PTS`;

    const portalObj = window.PORTAL_MODES.find((p) => p.id === state.portalId) || window.PORTAL_MODES[0];
    const bgObj = window.BACKDROP_MODES.find((b) => b.id === state.bgId) || window.BACKDROP_MODES[0];
    const idleObj = window.IDLE_MODES.find((m) => m.id === state.idleMode) || window.IDLE_MODES[0];

    const optRow = (label, meta) =>
      meta.id.endsWith("00")
        ? ""
        : `<div class="meta-row">
            <div><div class="k">${label} (${meta.id})</div><div class="v">${meta.name}</div></div>
            <span class="thumb-rar rar-${meta.rarity.toLowerCase()}">${meta.rarity}</span>
          </div>`;

    if (state.oneOfOneId && state.skinMeta && state.skinMeta.traits) {
      document.getElementById("meta-cards").innerHTML = `
        ${state.skinMeta.traits.map((t) => `
          <div class="meta-row">
            <div><div class="k">${t.k}</div><div class="v">${t.v}</div></div>
            <span class="thumb-rar rar-${(t.rarity || "Mythic").toLowerCase()}">${t.rarity || "Mythic"}</span>
          </div>`).join("")}
        ${optRow("60FPS VFX AURA", state.auraMeta)}
        <div class="meta-row">
          <div><div class="k">ANIMATION RIG</div><div class="v">${idleObj.label}</div></div>
          <span class="thumb-rar rar-mythic">60FPS</span>
        </div>
        <div class="meta-row">
          <div><div class="k">BACKDROP (${bgObj.id})</div><div class="v">${bgObj.name}</div></div>
          <span class="thumb-rar rar-${(bgObj.rarity || "Common").toLowerCase()}">${bgObj.rarity || "Common"}</span>
        </div>
      `;
      return;
    }

    document.getElementById("meta-cards").innerHTML = `
      <div class="meta-row">
        <div><div class="k">SKIN (${state.skinMeta.id})</div><div class="v">${state.skinMeta.name}</div></div>
        <span class="thumb-rar rar-${state.skinMeta.rarity.toLowerCase()}">${state.skinMeta.rarity}</span>
      </div>
      <div class="meta-row">
        <div><div class="k">EYES (${state.eyeMeta.id})</div><div class="v">${state.eyeMeta.name}</div></div>
        <span class="thumb-rar rar-${state.eyeMeta.rarity.toLowerCase()}">${state.eyeMeta.rarity}</span>
      </div>
      <div class="meta-row">
        <div><div class="k">MOUTH (${state.mouthMeta.id})</div><div class="v">${state.mouthMeta.name}</div></div>
        <span class="thumb-rar rar-${state.mouthMeta.rarity.toLowerCase()}">${state.mouthMeta.rarity}</span>
      </div>
      ${optRow("OUTFIT", state.outfitMeta)}
      ${optRow("SHOULDERPADS", state.padMeta)}
      ${optRow("HEADGEAR", state.hatMeta)}
      ${optRow("BACK RELIC", state.backMeta)}
      ${optRow("60FPS VFX AURA", state.auraMeta)}
      ${state.skinMeta.noPortal ? `<div class="meta-row">
        <div><div class="k">BODY TYPE · ${idleObj.label}</div><div class="v">Surreal Solid Monolith (No Screen)</div></div>
        <span class="thumb-rar rar-${state.skinMeta.rarity.toLowerCase()}">SOLID</span>
      </div>` : `<div class="meta-row">
        <div><div class="k">PORTAL (${portalObj.id}) · ${idleObj.label}</div><div class="v">${portalObj.name}</div></div>
        <span class="thumb-rar rar-${portalObj.rarity.toLowerCase()}">${portalObj.rarity}</span>
      </div>`}
      <div class="meta-row">
        <div><div class="k">COLLAGE BACKDROP (${bgObj.id})</div><div class="v">${bgObj.name}</div></div>
        <span class="thumb-rar rar-${(bgObj.rarity || "Common").toLowerCase()}">${bgObj.rarity || "Common"}</span>
      </div>
    `;
  }

  function saveHistoryThumb() {
    try {
      const tiny = document.createElement("canvas");
      tiny.width = 160; tiny.height = 160;
      tiny.getContext("2d").drawImage(mainCanvas, 0, 0, 160, 160);
      state.history.unshift({
        edition: state.edition,
        oneOfOneId: state.oneOfOneId || null,
        skinIdx: state.skinIdx,
        eyeIdx: state.eyeIdx,
        mouthIdx: state.mouthIdx,
        outfitIdx: state.outfitIdx,
        padIdx: state.padIdx,
        hatIdx: state.hatIdx,
        backIdx: state.backIdx,
        auraIdx: state.auraIdx,
        portalId: state.portalId,
        bgId: state.bgId,
        label: state.oneOfOneId ? `1/1·${state.oneOfOneId}` : `#${String(state.edition).padStart(4, "0")}·${state.skinMeta.id}`,
        thumb: tiny.toDataURL("image/jpeg", 0.84),
      });
      state.history = state.history.slice(0, 9);
      const strip = document.getElementById("history-strip");
      strip.innerHTML = "";
      state.history.forEach((h) => {
        const div = document.createElement("div");
        div.className = "hist-item";
        div.innerHTML = `<img src="${h.thumb}" /><span>${h.label}</span>`;
        div.onclick = () => {
          state.edition = h.edition || 1;
          selectCombo({ ...h, pushHistory: false });
        };
        strip.appendChild(div);
      });
    } catch (_) {}
  }

  function buildPickers() {
    const cnt1 = document.getElementById("count-oneofones");
    if (cnt1) cnt1.textContent = manifest.oneOfOnes.length;
    document.getElementById("count-skins").textContent = manifest.skins.length;
    document.getElementById("count-eyes").textContent = manifest.eyes.length;
    document.getElementById("count-mouths").textContent = manifest.mouths.length;
    document.getElementById("count-outfits").textContent = manifest.outfits.length;
    document.getElementById("count-pads").textContent = manifest.shoulderpads.length;
    document.getElementById("count-hats").textContent = manifest.hats.length;
    document.getElementById("count-back").textContent = manifest.back.length;
    document.getElementById("count-auras").textContent = manifest.auras.length;

    const totalCombos =
      manifest.skins.length *
      manifest.eyes.length *
      manifest.mouths.length *
      manifest.outfits.length *
      manifest.shoulderpads.length *
      manifest.hats.length *
      manifest.back.length *
      manifest.auras.length;
    const totalFull = totalCombos * window.PORTAL_MODES.length * window.BACKDROP_MODES.length;
    document.getElementById("stat-combos").textContent = totalCombos.toLocaleString();
    document.getElementById("stat-motion").textContent = totalFull >= 1e9 ? (totalFull / 1e9).toFixed(2) + "B" : (totalFull / 1e6).toFixed(1) + "M";

    const makeCard = (item, onClick) => {
      const card = document.createElement("div");
      card.className = "thumb-card";
      card.innerHTML = `
        <div class="thumb-img-wrap"><img src="${item.thumb}" alt="${item.name}" loading="lazy" /></div>
        <div class="thumb-meta">
          <span class="thumb-id">${item.id}</span>
          <span class="thumb-rar rar-${item.rarity.toLowerCase()}">${item.rarity}</span>
        </div>
        <div class="thumb-name" title="${item.name}">${item.name}</div>
      `;
      card.onclick = onClick;
      return card;
    };

    const g1of1 = document.getElementById("grid-oneofones");
    if (g1of1) {
      manifest.oneOfOnes.forEach((item) => {
        g1of1.appendChild(
          makeCard(item, () => {
            applyVfxPreset("CLEAN");
            state.fxBloom = true;
            state.fxGrain = true;
            const bEl = document.getElementById("fx-bloom");
            if (bEl) bEl.checked = true;
            const gEl = document.getElementById("fx-grain");
            if (gEl) gEl.checked = true;
            playJackpot(true);
            selectCombo({
              oneOfOneId: item.id,
              bgId: item.defaultBg || "BG00",
              auraIdx: idxById(manifest.auras, item.defaultAura || "A00", 0),
              pushHistory: true,
            });
          })
        );
      });
    }

    const fill = (id, list, key) => {
      const el = document.getElementById(id);
      list.forEach((item, i) => el.appendChild(makeCard(item, () => selectCombo({ [key]: i }))));
    };
    fill("grid-skins", manifest.skins, "skinIdx");
    fill("grid-eyes", manifest.eyes, "eyeIdx");
    fill("grid-mouths", manifest.mouths, "mouthIdx");
    fill("grid-outfits", manifest.outfits, "outfitIdx");
    fill("grid-pads", manifest.shoulderpads, "padIdx");
    fill("grid-hats", manifest.hats, "hatIdx");
    fill("grid-back", manifest.back, "backIdx");
    fill("grid-auras", manifest.auras, "auraIdx");

    const gPortals = document.getElementById("grid-portals");
    window.PORTAL_MODES.forEach((p) => {
      const btn = document.createElement("button");
      btn.className = "chip";
      btn.dataset.id = p.id;
      btn.textContent = `${p.id} · ${p.name}`;
      btn.onclick = () => selectCombo({ portalId: p.id });
      gPortals.appendChild(btn);
    });

    const gBgs = document.getElementById("grid-bgs");
    window.BACKDROP_MODES.forEach((bg) => {
      const btn = document.createElement("button");
      btn.className = "chip";
      btn.dataset.id = bg.id;
      btn.textContent = (bg.collage ? "🎨 " : "") + bg.name;
      btn.onclick = () => selectCombo({ bgId: bg.id });
      gBgs.appendChild(btn);
    });

    const stageBar = document.getElementById("idle-mode-bar");
    const panelBar = document.getElementById("grid-idle-modes");
    window.IDLE_MODES.forEach((m) => {
      [stageBar, panelBar].forEach((container) => {
        if (!container) return;
        const btn = document.createElement("button");
        btn.className = "idle-pill";
        btn.dataset.mode = m.id;
        btn.title = m.desc;
        btn.textContent = m.label;
        btn.onclick = () => {
          state.idleMode = m.id;
          if (m.id !== "STATIC") {
            state.fxBreath = true;
            document.getElementById("fx-breath").checked = true;
          }
          syncUI();
        };
        container.appendChild(btn);
      });
    });
  }

  function applyVfxPreset(name) {
    document.querySelectorAll(".vfx-pill").forEach((el) => el.classList.toggle("selected", el.dataset.preset === name));
    const setFx = (key, id, val) => {
      state[key] = val;
      const el = document.getElementById(id);
      if (el) el.checked = val;
    };
    if (name === "CLEAN") {
      setFx("fxDither", "fx-dither", false);
      setFx("fxAsciiHud", "fx-ascii-hud", false);
      setFx("fxBloom", "fx-bloom", false);
      setFx("fxCollageFrame", "fx-collage-frame", false);
      setFx("fxChroma", "fx-chroma", false);
      setFx("fxScanlines", "fx-scanlines", false);
      setFx("fxGlitch", "fx-glitch", false);
      setFx("fxGrain", "fx-grain", false);
    } else if (name === "DADA") {
      setFx("fxDither", "fx-dither", false);
      setFx("fxAsciiHud", "fx-ascii-hud", false);
      setFx("fxBloom", "fx-bloom", true);
      setFx("fxCollageFrame", "fx-collage-frame", true);
      setFx("fxChroma", "fx-chroma", false);
      setFx("fxScanlines", "fx-scanlines", false);
      setFx("fxGlitch", "fx-glitch", false);
      setFx("fxGrain", "fx-grain", true);
    } else if (name === "FUD_TERM") {
      setFx("fxDither", "fx-dither", false);
      setFx("fxAsciiHud", "fx-ascii-hud", true);
      setFx("fxBloom", "fx-bloom", true);
      setFx("fxCollageFrame", "fx-collage-frame", false);
      setFx("fxChroma", "fx-chroma", false);
      setFx("fxScanlines", "fx-scanlines", true);
      setFx("fxGlitch", "fx-glitch", true);
      setFx("fxGrain", "fx-grain", true);
    } else if (name === "ROBINHOOD") {
      setFx("fxDither", "fx-dither", false);
      setFx("fxAsciiHud", "fx-ascii-hud", true);
      setFx("fxBloom", "fx-bloom", true);
      setFx("fxCollageFrame", "fx-collage-frame", false);
      setFx("fxChroma", "fx-chroma", false);
      setFx("fxScanlines", "fx-scanlines", true);
      setFx("fxGlitch", "fx-glitch", true);
      setFx("fxGrain", "fx-grain", true);
      state.idleMode = "PUMP";
      document.querySelectorAll(".idle-pill").forEach((el) => el.classList.toggle("selected", el.dataset.mode === "PUMP"));
      selectCombo({
        skinIdx: idxById(manifest.skins, "S03", 0),
        eyeIdx: idxById(manifest.eyes, "E11", 1),
        mouthIdx: idxById(manifest.mouths, "M09", 1),
        outfitIdx: idxById(manifest.outfits, "O08", 0),
        padIdx: idxById(manifest.shoulderpads, "SP08", 0),
        hatIdx: idxById(manifest.hats, "T08", 0),
        backIdx: idxById(manifest.back, "K05", 0),
        auraIdx: idxById(manifest.auras, "A03", 0),
        portalId: "P11",
        bgId: "BG22",
        pushHistory: true,
      });
    } else if (name === "CABAL") {
      setFx("fxDither", "fx-dither", false);
      setFx("fxAsciiHud", "fx-ascii-hud", true);
      setFx("fxBloom", "fx-bloom", true);
      setFx("fxCollageFrame", "fx-collage-frame", false);
      setFx("fxChroma", "fx-chroma", true);
      setFx("fxScanlines", "fx-scanlines", true);
      setFx("fxGlitch", "fx-glitch", true);
      setFx("fxGrain", "fx-grain", true);
      state.idleMode = "LEVITATE";
      document.querySelectorAll(".idle-pill").forEach((el) => el.classList.toggle("selected", el.dataset.mode === "LEVITATE"));
      selectCombo({
        skinIdx: idxById(manifest.skins, "S02", 0),
        eyeIdx: idxById(manifest.eyes, "E10", 1),
        mouthIdx: idxById(manifest.mouths, "M07", 1),
        outfitIdx: idxById(manifest.outfits, "O09", 0),
        padIdx: idxById(manifest.shoulderpads, "SP07", 0),
        hatIdx: idxById(manifest.hats, "T09", 0),
        backIdx: idxById(manifest.back, "K08", 0),
        auraIdx: idxById(manifest.auras, "A03", 0),
        portalId: "P12",
        bgId: "BG23",
        pushHistory: true,
      });
    } else if (name === "CRASH_1BIT") {
      setFx("fxDither", "fx-dither", true);
      setFx("fxAsciiHud", "fx-ascii-hud", true);
      setFx("fxBloom", "fx-bloom", false);
      setFx("fxCollageFrame", "fx-collage-frame", false);
      setFx("fxChroma", "fx-chroma", true);
      setFx("fxScanlines", "fx-scanlines", true);
      setFx("fxGlitch", "fx-glitch", true);
      setFx("fxGrain", "fx-grain", false);
      selectCombo({ auraIdx: idxById(manifest.auras, "A02", manifest.auras.length - 1) });
    } else if (name === "GOD") {
      setFx("fxDither", "fx-dither", false);
      setFx("fxAsciiHud", "fx-ascii-hud", true);
      setFx("fxBloom", "fx-bloom", true);
      setFx("fxCollageFrame", "fx-collage-frame", true);
      setFx("fxChroma", "fx-chroma", true);
      setFx("fxScanlines", "fx-scanlines", true);
      setFx("fxGlitch", "fx-glitch", true);
      setFx("fxGrain", "fx-grain", true);
      selectCombo({ auraIdx: idxById(manifest.auras, "A10", manifest.auras.length - 1) });
    }
  }

  async function pullCandyMachine() {
    if (state.rolling) return;
    state.rolling = true;
    const overlay = document.getElementById("roll-overlay");
    overlay.classList.remove("hidden");

    const lockS = document.getElementById("lock-skin").checked;
    const lockE = document.getElementById("lock-eye").checked;
    const lockM = document.getElementById("lock-mouth").checked;
    const lockO = document.getElementById("lock-outfit").checked;
    const lockSp = document.getElementById("lock-pad").checked;
    const lockT = document.getElementById("lock-hat").checked;
    const lockK = document.getElementById("lock-back").checked;
    const lockA = document.getElementById("lock-aura").checked;
    const lockP = document.getElementById("lock-portal").checked;
    const lockBg = document.getElementById("lock-bg").checked;

    const nonBlank = (arr) => (arr.length > 1 ? arr.slice(1) : arr);
    const pickOpt = (arr, blankChance) =>
      arr.length <= 1 ? 0 : Math.random() < blankChance ? 0 : arr.indexOf(pickWeighted(nonBlank(arr)));

    const collageBgs = window.BACKDROP_MODES.filter((b) => b.collage);

    for (let step = 0; step < 7; step++) {
      playTick(320 + step * 55, 0.04, 0.05);
      await selectCombo({
        skinIdx: lockS ? state.skinIdx : Math.floor(Math.random() * manifest.skins.length),
        eyeIdx: lockE ? state.eyeIdx : Math.floor(Math.random() * manifest.eyes.length),
        mouthIdx: lockM ? state.mouthIdx : Math.floor(Math.random() * manifest.mouths.length),
        outfitIdx: lockO ? state.outfitIdx : Math.floor(Math.random() * manifest.outfits.length),
        padIdx: lockSp ? state.padIdx : Math.floor(Math.random() * manifest.shoulderpads.length),
        hatIdx: lockT ? state.hatIdx : Math.floor(Math.random() * manifest.hats.length),
        backIdx: lockK ? state.backIdx : Math.floor(Math.random() * manifest.back.length),
        auraIdx: lockA ? state.auraIdx : Math.floor(Math.random() * manifest.auras.length),
        portalId: lockP ? state.portalId : window.PORTAL_MODES[Math.floor(Math.random() * window.PORTAL_MODES.length)].id,
        bgId: lockBg ? state.bgId : window.BACKDROP_MODES[Math.floor(Math.random() * window.BACKDROP_MODES.length)].id,
        pushHistory: false,
      });
      await new Promise((r) => setTimeout(r, 52 + step * 16));
    }

    state.edition = Math.floor(Math.random() * 1111) + 1;
    state.mintedCount += 1;
    await selectCombo({
      skinIdx: lockS ? state.skinIdx : manifest.skins.indexOf(pickWeighted(manifest.skins)),
      eyeIdx: lockE ? state.eyeIdx : pickOpt(manifest.eyes, 0.03),
      mouthIdx: lockM ? state.mouthIdx : pickOpt(manifest.mouths, 0.06),
      outfitIdx: lockO ? state.outfitIdx : pickOpt(manifest.outfits, 0.14),
      padIdx: lockSp ? state.padIdx : pickOpt(manifest.shoulderpads, 0.22),
      hatIdx: lockT ? state.hatIdx : pickOpt(manifest.hats, 0.15),
      backIdx: lockK ? state.backIdx : pickOpt(manifest.back, 0.20),
      auraIdx: lockA ? state.auraIdx : pickOpt(manifest.auras, 0.22),
      portalId: lockP ? state.portalId : pickWeighted(window.PORTAL_MODES).id,
      bgId: lockBg
        ? state.bgId
        : Math.random() < 0.80
        ? pickWeighted(collageBgs).id
        : window.BACKDROP_MODES[Math.floor(Math.random() * window.BACKDROP_MODES.length)].id,
      pushHistory: true,
    });
    const { tier } = computeTokenRarity(state);
    playJackpot(tier === "MYTHIC" || tier === "LEGENDARY" || tier === "EPIC");
    overlay.classList.add("hidden");
    state.rolling = false;
  }

  let forgeRenderTicket = 0;
  function updateForgeCounts() {
    const counts = { ALL: forgedCollection.length, MYTHIC: 0, LEGENDARY: 0, EPIC: 0, RARE: 0, COMMON: 0 };
    forgedCollection.forEach((c) => { counts[c.tier] = (counts[c.tier] || 0) + 1; });
    document.getElementById("cnt-all").textContent = counts.ALL;
    document.getElementById("cnt-mythic").textContent = counts.MYTHIC;
    document.getElementById("cnt-legendary").textContent = counts.LEGENDARY;
    document.getElementById("cnt-epic").textContent = counts.EPIC;
    document.getElementById("cnt-rare").textContent = counts.RARE;
    document.getElementById("cnt-common").textContent = counts.COMMON;
    const seedVal = (document.getElementById("forge-seed").value || "FUD-1929").toUpperCase();
    document.getElementById("forge-summary").textContent =
      `SEED ${seedVal} · 1,111/1,111 Unique DNAs · ${counts.MYTHIC} Mythic 1/1 · ${counts.LEGENDARY} Legendary · ${counts.EPIC} Epic · ${counts.RARE} Rare · ${counts.COMMON} Common`;
  }

  async function renderForgePage() {
    const ticket = ++forgeRenderTicket;
    if (!forgedCollection.length) forgeCollection1111(document.getElementById("forge-seed").value || "FUD-1929");
    updateForgeCounts();

    const filtered = forgeFilterTier === "ALL"
      ? forgedCollection
      : forgedCollection.filter((c) => c.tier === forgeFilterTier);

    const perPage = 12;
    const maxPage = Math.max(0, Math.ceil(filtered.length / perPage) - 1);
    forgePage = Math.max(0, Math.min(forgePage, maxPage));
    document.getElementById("forge-page-label").textContent = `PAGE ${forgePage + 1} / ${maxPage + 1} (${filtered.length})`;

    const slice = filtered.slice(forgePage * perPage, forgePage * perPage + perPage);
    const grid = document.getElementById("batch-grid");
    grid.innerHTML = "";

    for (let i = 0; i < slice.length; i++) {
      if (ticket !== forgeRenderTicket) return;
      const item = slice[i];
      const sMeta = manifest.skins[item.skinIdx];
      const eMeta = manifest.eyes[item.eyeIdx];
      const mMeta = manifest.mouths[item.mouthIdx];
      const oMeta = manifest.outfits[item.outfitIdx];
      const spMeta = manifest.shoulderpads[item.padIdx || 0];
      const tMeta = manifest.hats[item.hatIdx];
      const kMeta = manifest.back[item.backIdx];
      const aMeta = manifest.auras[item.auraIdx];

      const card = document.createElement("div");
      card.className = "batch-card";
      const cv = document.createElement("canvas");
      cv.width = 512; cv.height = 512;
      const cap = document.createElement("div");
      cap.className = "batch-cap";
      cap.innerHTML = `<em>#${String(item.edition).padStart(4, "0")}</em><span class="thumb-rar rar-${item.tier.toLowerCase()}">${item.tier}</span>`;
      card.appendChild(cv);
      card.appendChild(cap);
      card.onclick = () => {
        state.edition = item.edition;
        selectCombo({ ...item, pushHistory: true });
        document.getElementById("batch-modal").classList.add("hidden");
      };
      grid.appendChild(card);

      const [v3RigImgs, eImg, mImg, oImgs, spImgs, tImg, kImg, kSpinImg, aImgs, bgImg] = await Promise.all([
        loadV3SkinRig(sMeta),
        loadImg(eMeta.file),
        loadImg(mMeta.file),
        loadOutfitParts(oMeta),
        loadPadParts(spMeta),
        loadImg(tMeta.file),
        loadImg(kMeta.file),
        loadImg(kMeta.spin || null),
        loadAuraExtra(aMeta),
        loadImg(backdropFileMap[item.bgId] || null),
      ]);
      if (ticket !== forgeRenderTicket) return;

      const off = document.createElement("canvas");
      off.width = 1024; off.height = 1024;
      engine.renderFrame(off.getContext("2d"), {
        ...state,
        edition: item.edition,
        v3RigImgs,
        eyeImg: getSkinTintedAsset(eImg, sMeta, false, eMeta),
        mouthImg: getSkinTintedAsset(mImg, sMeta, true, mMeta),
        outfitImgs: oImgs,
        padImgs: spImgs,
        hatImg: tImg,
        backImg: kImg,
        backSpinImg: kSpinImg,
        auraImgs: aImgs,
        bgImg,
        skinMeta: sMeta,
        eyeMeta: eMeta,
        mouthMeta: mMeta,
        outfitMeta: oMeta,
        padMeta: spMeta,
        hatMeta: tMeta,
        backMeta: kMeta,
        auraMeta: aMeta,
        portalId: item.portalId,
        bgId: item.bgId,
        fxGlitch: false,
        fxRigDebug: false,
      }, 0.9 + i * 0.42);
      cv.getContext("2d").drawImage(off, 0, 0, 512, 512);
    }
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function exportActiveJSON() {
    const meta = buildErc721Metadata(state.edition, state);
    downloadBlob(new Blob([JSON.stringify(meta, null, 2)], { type: "application/json" }), `SurrealFUD_${String(state.edition).padStart(4, "0")}.json`);
  }

  function exportAll1111JSON() {
    if (!forgedCollection.length) forgeCollection1111(document.getElementById("forge-seed").value || "FUD-1929");
    const bundle = {
      collection: "SURREAL FUDS V3",
      supply: 1111,
      seed: (document.getElementById("forge-seed").value || "FUD-1929").toUpperCase(),
      generated_at: new Date().toISOString(),
      tokens: forgedCollection.map((c) => buildErc721Metadata(c.edition, c)),
    };
    downloadBlob(
      new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" }),
      `SURREAL_FUDS_1111_METADATA_${bundle.seed}.json`
    );
  }

  function exportPNG() {
    const a = document.createElement("a");
    a.download = state.oneOfOneId
      ? `SurrealFUD_1of1_${state.skinMeta.id}_${state.skinMeta.name.replace(/\s+/g, "_")}.png`
      : `SurrealFUD_${String(state.edition).padStart(4, "0")}_${state.skinMeta.id}_${state.hatMeta.id}_${state.outfitMeta.id}.png`;
    a.href = mainCanvas.toDataURL("image/png");
    a.click();
  }

  function exportWebM() {
    const btn = document.getElementById("btn-export-webm");
    if (btn.disabled) return;
    btn.disabled = true;
    btn.textContent = "RECORDING 4s LOOP...";
    const stream = mainCanvas.captureStream(30);
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8500000 });
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      downloadBlob(
        new Blob(chunks, { type: "video/webm" }),
        state.oneOfOneId
          ? `SurrealFUD_1of1_${state.skinMeta.id}_${state.idleMode}_60fps.webm`
          : `SurrealFUD_${String(state.edition).padStart(4, "0")}_${state.skinMeta.id}_${state.idleMode}_60fps.webm`
      );
      btn.disabled = false;
      btn.textContent = "RECORD 4s MOTION (.WEBM)";
    };
    rec.start();
    setTimeout(() => rec.stop(), 4000);
  }

  // Tabs
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    };
  });

  // VFX Presets
  document.querySelectorAll(".vfx-pill").forEach((btn) => {
    btn.onclick = () => applyVfxPreset(btn.dataset.preset);
  });

  // Stage & Topbar Actions
  document.getElementById("btn-mint-pull").onclick = pullCandyMachine;
  document.getElementById("btn-reset-clean").onclick = () => {
    state.edition = 1;
    applyVfxPreset("CLEAN");
    selectCombo({ skinIdx: 0, eyeIdx: 1, mouthIdx: 1, outfitIdx: 0, padIdx: 0, hatIdx: 0, backIdx: 0, auraIdx: 0, portalId: "P03", bgId: "BG00", pushHistory: true });
  };
  document.getElementById("btn-export-json").onclick = exportActiveJSON;
  document.getElementById("btn-export-png").onclick = exportPNG;
  document.getElementById("btn-export-webm").onclick = exportWebM;

  // Magic 1,111 Forge Modal
  document.getElementById("btn-batch-grid").onclick = () => {
    document.getElementById("batch-modal").classList.remove("hidden");
    renderForgePage();
  };
  document.getElementById("btn-reroll-batch").onclick = () => {
    const seedEl = document.getElementById("forge-seed");
    const s = (seedEl.value || "FUD-1929").trim() || "FUD-1929";
    forgeCollection1111(s);
    forgePage = 0;
    renderForgePage();
  };
  document.getElementById("btn-export-all-json").onclick = exportAll1111JSON;
  document.getElementById("btn-close-batch").onclick = () => {
    document.getElementById("batch-modal").classList.add("hidden");
  };
  document.querySelectorAll(".tier-btn").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".tier-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      forgeFilterTier = btn.dataset.tier;
      forgePage = 0;
      renderForgePage();
    };
  });
  document.getElementById("btn-page-prev").onclick = () => {
    if (forgePage > 0) { forgePage--; renderForgePage(); }
  };
  document.getElementById("btn-page-next").onclick = () => {
    forgePage++;
    renderForgePage();
  };

  // Master FX toggles
  document.getElementById("fx-portal").onchange = (e) => (state.fxPortal = e.target.checked);
  document.getElementById("fx-breath").onchange = (e) => (state.fxBreath = e.target.checked);
  document.getElementById("fx-dither").onchange = (e) => (state.fxDither = e.target.checked);
  document.getElementById("fx-ascii-hud").onchange = (e) => (state.fxAsciiHud = e.target.checked);
  document.getElementById("fx-bloom").onchange = (e) => (state.fxBloom = e.target.checked);
  document.getElementById("fx-collage-frame").onchange = (e) => (state.fxCollageFrame = e.target.checked);
  document.getElementById("fx-chroma").onchange = (e) => (state.fxChroma = e.target.checked);
  document.getElementById("fx-scanlines").onchange = (e) => (state.fxScanlines = e.target.checked);
  document.getElementById("fx-glitch").onchange = (e) => (state.fxGlitch = e.target.checked);
  document.getElementById("fx-grain").onchange = (e) => (state.fxGrain = e.target.checked);
  document.getElementById("fx-parallax").onchange = (e) => {
    state.fxParallax = e.target.checked;
    if (!state.fxParallax) { state.parallaxX = 0; state.parallaxY = 0; }
  };
  document.getElementById("fx-shadow").onchange = (e) => (state.fxShadow = e.target.checked);
  document.getElementById("fx-sound").onchange = (e) => (state.fxSound = e.target.checked);
  document.getElementById("fx-rig-debug").onchange = (e) => (state.fxRigDebug = e.target.checked);

  document.getElementById("fx-speed").oninput = (e) => {
    state.speed = parseFloat(e.target.value);
    document.getElementById("val-speed").textContent = state.speed.toFixed(1) + "×";
  };
  document.getElementById("fx-rig-intensity").oninput = (e) => {
    state.rigIntensity = parseFloat(e.target.value) / 100.0;
    document.getElementById("val-rig-intensity").textContent = `${e.target.value}%`;
  };
  document.getElementById("fx-arm-swing").oninput = (e) => {
    state.armSwing = parseFloat(e.target.value) / 100.0;
    document.getElementById("val-arm-swing").textContent = `${e.target.value}%`;
  };

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space" && e.target.tagName !== "INPUT" && e.target.tagName !== "BUTTON") {
      e.preventDefault();
      pullCandyMachine();
    }
  });

  // Smooth interactive 2.5D holographic cursor parallax on main studio canvas!
  mainCanvas.addEventListener("mousemove", (e) => {
    const r = mainCanvas.getBoundingClientRect();
    state.targetPx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    state.targetPy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
  });
  mainCanvas.addEventListener("mouseleave", () => {
    state.targetPx = 0;
    state.targetPy = 0;
  });

  const t0 = performance.now();
  function loop(now) {
    const tSec = (now - t0) / 1000.0;
    state.parallaxX += (state.targetPx - state.parallaxX) * 0.10;
    state.parallaxY += (state.targetPy - state.parallaxY) * 0.10;
    engine.renderFrame(mainCtx, state, tSec);
    pfp120.drawImage(mainCanvas, 0, 0, 120, 120);
    pfp52.drawImage(mainCanvas, 0, 0, 52, 52);
    requestAnimationFrame(loop);
  }

  buildPickers();
  forgeCollection1111("FUD-1929");
  const urlHero = new URLSearchParams(window.location.search).get("hero");
  const initHero = urlHero && manifest.oneOfOnes.find((x) => x.id.toLowerCase() === urlHero.toLowerCase());
  const initPromise = initHero
    ? (() => {
        document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === "oneofones"));
        document.querySelectorAll(".tab-content").forEach((c) => c.classList.toggle("active", c.id === "tab-oneofones"));
        applyVfxPreset("CLEAN");
        state.fxBloom = true;
        state.fxGrain = true;
        const bEl = document.getElementById("fx-bloom");
        if (bEl) bEl.checked = true;
        const gEl = document.getElementById("fx-grain");
        if (gEl) gEl.checked = true;
        return selectCombo({
          oneOfOneId: initHero.id,
          bgId: initHero.defaultBg || "BG00",
          auraIdx: idxById(manifest.auras, initHero.defaultAura || "A00", 0),
          pushHistory: true,
        });
      })()
    : selectCombo({
        skinIdx: state.skinIdx,
        eyeIdx: state.eyeIdx,
        mouthIdx: state.mouthIdx,
        outfitIdx: state.outfitIdx,
        padIdx: state.padIdx,
        hatIdx: state.hatIdx,
        backIdx: state.backIdx,
        auraIdx: state.auraIdx,
        portalId: state.portalId,
        bgId: state.bgId,
        pushHistory: true,
      });
  initPromise.then(() => {
    requestAnimationFrame(loop);
  });
})();
