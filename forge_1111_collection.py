"""
SURREAL FUDS V3.5 // MAGIC 1,111 NFT COLLECTION FORGE (ON-DISK ENGINE)
- Generates 1,111 / 1,111 guaranteed ZERO-DUPLICATE ERC-721 / OpenSea JSON metadata files
- Renders full-res 1024x1024 maximalist composite PNGs (Collage BG + Volumetric VFX + Back Relic
  + 4-Part Skin Rig + 3D Chest Portal + Open-Monitor Outfit + Small Eyes + Crisp Mouth + 22° Hat
  + Foreground Familiars / Plasma / Gold Leaf / Ransom Stamps / Dada Collage Frame)
- Default run: Forges all 1,111 metadata JSONs + renders 24 Hero Mint PNGs + 4x6 Collection Showcase Sheet
- Pass `--render-all` to batch-render all 1,111 full-resolution 1024x1024 PNGs to collection_build/images/
"""
import argparse
import hashlib
import json
import math
import os
import random
import sys
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

STUDIO = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.join(STUDIO, "collection_build")
META_DIR = os.path.join(OUT_DIR, "metadata")
IMG_DIR = os.path.join(OUT_DIR, "images")

PORTALS = [
    {"id": "P01", "name": "Magritte Clouds & Grid", "rarity": "Common"},
    {"id": "P02", "name": "Rising $TEARDROPS", "rarity": "Rare"},
    {"id": "P03", "name": "Live FUD Candles", "rarity": "Rare"},
    {"id": "P04", "name": "ASCII Matrix Rain", "rarity": "Epic"},
    {"id": "P05", "name": "CRT Signal & Bars", "rarity": "Epic"},
    {"id": "P06", "name": "Hypno Op-Art Spiral", "rarity": "Legendary"},
    {"id": "P07", "name": "FUD -99.9% Crash Ticker", "rarity": "Rare"},
    {"id": "P08", "name": "Baroque Sun × VHS Static", "rarity": "Epic"},
    {"id": "P09", "name": "Liquid Mercury Lava Lamp", "rarity": "Epic"},
    {"id": "P10", "name": "Eclipse All-Seeing Eye", "rarity": "Legendary"},
    {"id": "P11", "name": "BUY DISABLED // Robinhood Halt", "rarity": "Legendary"},
    {"id": "P12", "name": "Cabal Secret Alpha Chat", "rarity": "Epic"},
    {"id": "P13", "name": "Chain 4663 RWA × Meme Feed", "rarity": "Epic"},
    {"id": "P14", "name": "WEN AIRDROP Rug-Pull Chart", "rarity": "Rare"},
]

BACKDROPS = [
    {"id": "BG22", "name": "Sherwood 4663 Circuit × Ruins", "rarity": "Legendary", "file": "traits/v3/backdrops/BG22_sherwood_4663_emerald_circuit.png", "computer": True},
    {"id": "BG23", "name": "Cabal Vault × Redacted Alpha", "rarity": "Legendary", "file": "traits/v3/backdrops/BG23_cabal_vault_gold_dossier.png", "computer": True},
    {"id": "BG24", "name": "BUY DISABLED × Baroque Storm", "rarity": "Epic", "file": "traits/v3/backdrops/BG24_buy_button_removed_halt.png", "computer": True},
    {"id": "BG25", "name": "God-Candle Spire × Cellarius", "rarity": "Epic", "file": "traits/v3/backdrops/BG25_god_candle_celestial_moon.png", "computer": True},
    {"id": "BG16", "name": "1-Bit Hokusai × Win95 FUD", "rarity": "Legendary", "file": "traits/v3/backdrops/BG16_atkinson_hokusai_win95_fud.png", "computer": True},
    {"id": "BG17", "name": "ASCII Bosch × Bloomberg FUD", "rarity": "Legendary", "file": "traits/v3/backdrops/BG17_ascii_bosch_bloomberg_fud.png", "computer": True},
    {"id": "BG18", "name": "BSOD Panic × Bayer Roman Bust", "rarity": "Epic", "file": "traits/v3/backdrops/BG18_bsod_bayer_roman_bust.png", "computer": True},
    {"id": "BG19", "name": "Amber ASCII Cellarius × BIOS", "rarity": "Epic", "file": "traits/v3/backdrops/BG19_amber_ascii_cellarius_bios.png", "computer": True},
    {"id": "BG20", "name": "1-Bit Mac OS × Turner Fire", "rarity": "Epic", "file": "traits/v3/backdrops/BG20_mac1bit_desktop_turner_fud.png", "computer": True},
    {"id": "BG21", "name": "CGA Bayer Turner × ASCII Rain", "rarity": "Legendary", "file": "traits/v3/backdrops/BG21_cga_bayer_turner_ascii_rain.png", "computer": True},
    {"id": "BG08", "name": "Cellarius 1660 × Pixel-Sort", "rarity": "Epic", "file": "traits/v3/backdrops/BG08_cellarius_celestial_glitch.png"},
    {"id": "BG09", "name": "Turner 1835 × Bruegel Tear", "rarity": "Legendary", "file": "traits/v3/backdrops/BG09_turner_inferno_collage.png"},
    {"id": "BG10", "name": "Hokusai Wave × Acid Riso", "rarity": "Legendary", "file": "traits/v3/backdrops/BG10_hokusai_risograph_collage.png"},
    {"id": "BG11", "name": "Bosch 1500 × VHS Datamosh", "rarity": "Epic", "file": "traits/v3/backdrops/BG11_bosch_vhs_chiaroscuro.png"},
    {"id": "BG12", "name": "Piranesi × Roman Bust Dada", "rarity": "Epic", "file": "traits/v3/backdrops/BG12_piranesi_marble_dada.png"},
    {"id": "BG13", "name": "Ruisdael Sky × Gold Glitch", "rarity": "Rare", "file": "traits/v3/backdrops/BG13_ruisdael_golden_sky_glitch.png"},
    {"id": "BG14", "name": "Hiroshige Rain × Cyber Noir", "rarity": "Epic", "file": "traits/v3/backdrops/BG14_hiroshige_neon_rain_noir.png"},
    {"id": "BG15", "name": "Editorial Dada × Fog Zine", "rarity": "Rare", "file": "traits/v3/backdrops/BG15_editorial_dada_fog_collage.png"},
    {"id": "BG00", "name": "Studio Olive Charcoal", "rarity": "Common", "file": None},
    {"id": "BG01", "name": "Obsidian Gallery", "rarity": "Common", "file": None},
]

RARITY_WEIGHT = {"Common": 44, "Rare": 30, "Epic": 18, "Legendary": 8}
RARITY_POINTS = {"Common": 35, "Rare": 85, "Epic": 165, "Legendary": 280}


def get_font(size: int, bold: bool = True):
    paths = ["C:/Windows/Fonts/impact.ttf", "C:/Windows/Fonts/consolab.ttf", "C:/Windows/Fonts/arialbd.ttf"] if bold else ["C:/Windows/Fonts/consola.ttf"]
    for p in paths:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()


def pick_weighted(items, rng):
    weights = [RARITY_WEIGHT.get(x.get("rarity", "Common"), 25) for x in items]
    return rng.choices(items, weights=weights, k=1)[0]


def compute_rarity(s, e, mo, o, sp, t, k, a, p, bg):
    score = 0
    leg, epic = 0, 0
    for x in [s, e, mo, o, sp, t, k, a, p, bg]:
        if x["id"].endswith("00") and x["id"] != "BG00":
            continue
        r = x.get("rarity", "Common")
        score += RARITY_POINTS.get(r, 40)
        if r == "Legendary":
            leg += 1
        elif r == "Epic":
            epic += 1
    if a["id"] == "A10":
        score += 220
    if a["id"] == "A10":
        tier = "MYTHIC"
    elif score >= 1220 or (leg >= 3 and score >= 1120):
        tier = "LEGENDARY"
    elif score >= 1000 or (leg >= 2 and score >= 940):
        tier = "EPIC"
    elif score >= 780:
        tier = "RARE"
    else:
        tier = "COMMON"
    return tier, score


def forge_1111(manifest, seed_str="FUD-1929"):
    seed_int = int(hashlib.sha256(seed_str.encode()).hexdigest()[:12], 16)
    rng = random.Random(seed_int)
    seen = set()
    tokens = []
    mythic_slots = {1, 7, 29, 69, 111, 222, 333, 420, 555, 666, 777, 888, 999, 1024, 1111}
    collage_bgs = [b for b in BACKDROPS if b["file"] and not b.get("computer")]
    comp_bgs = [b for b in BACKDROPS if b.get("computer")]

    non_blank = lambda arr: arr[1:] if len(arr) > 1 else arr
    pick_opt = lambda arr, blank_p: arr[0] if (len(arr) <= 1 or rng.random() < blank_p) else pick_weighted(non_blank(arr), rng)
    non_mythic_auras = [x for x in manifest["auras"] if x["id"] != "A10"]
    mythic_auras = [x for x in manifest["auras"] if x["id"] == "A10"]

    for ed in range(1, 1112):
        for _ in range(80):
            if ed in mythic_slots:
                exotic = [s for s in manifest["skins"] if s["rarity"] in ("Legendary", "Epic") or s["id"] == "S02"]
                s = rng.choice(exotic)
                e = rng.choice(manifest["eyes"][2:])
                mo = rng.choice(manifest["mouths"][1:])
                o = rng.choice(manifest["outfits"][1:])
                sp = rng.choice(manifest["shoulderpads"][1:])
                t = rng.choice(manifest["hats"][1:])
                k = rng.choice(manifest["back"][1:])
                a = rng.choice(mythic_auras)
                p = rng.choice(PORTALS)
                bg = rng.choice(comp_bgs) if rng.random() < 0.72 else rng.choice(collage_bgs)
            else:
                s = pick_weighted(manifest["skins"], rng)
                e = pick_opt(manifest["eyes"], 0.03)
                mo = pick_opt(manifest["mouths"], 0.06)
                o = pick_opt(manifest["outfits"], 0.14)
                sp = pick_opt(manifest["shoulderpads"], 0.22)
                t = pick_opt(manifest["hats"], 0.16)
                k = pick_opt(manifest["back"], 0.22)
                a = pick_opt(non_mythic_auras, 0.18)
                p = pick_weighted(PORTALS, rng)
                r_bg = rng.random()
                bg = rng.choice(comp_bgs) if r_bg < 0.62 else (pick_weighted(collage_bgs, rng) if r_bg < 0.96 else rng.choice(BACKDROPS))

            dna = f"{s['id']}-{e['id']}-{mo['id']}-{o['id']}-{sp['id']}-{t['id']}-{k['id']}-{a['id']}-{p['id']}-{bg['id']}"
            if dna not in seen:
                seen.add(dna)
                tier, score = compute_rarity(s, e, mo, o, sp, t, k, a, p, bg)
                tokens.append({
                    "edition": ed,
                    "name": f"SURREAL FUD #{ed:04d}",
                    "dna": dna,
                    "rarity_tier": tier,
                    "rarity_score": score,
                    "ids": {"skin": s["id"], "eye": e["id"], "mouth": mo["id"], "outfit": o["id"], "pad": sp["id"], "hat": t["id"], "back": k["id"], "aura": a["id"], "portal": p["id"], "bg": bg["id"]},
                    "attributes": [
                        {"trait_type": "Skin", "value": s["name"]},
                        {"trait_type": "Eyes", "value": e["name"]},
                        {"trait_type": "Mouth", "value": mo["name"]},
                        {"trait_type": "Outfit", "value": o["name"]},
                        {"trait_type": "Shoulderpads", "value": sp["name"]},
                        {"trait_type": "Headgear", "value": t["name"]},
                        {"trait_type": "Back Relic", "value": k["name"]},
                        {"trait_type": "VFX Aura", "value": a["name"]},
                        {"trait_type": "Chest Monitor Portal", "value": p["name"]},
                        {"trait_type": "Collage Backdrop", "value": bg["name"]},
                        {"trait_type": "Rarity Tier", "value": tier},
                    ],
                })
                break
    return tokens


_IMG_CACHE = {}
def load_rgba(rel_path):
    if not rel_path:
        return None
    clean = rel_path.split("?")[0]
    if clean in _IMG_CACHE:
        return _IMG_CACHE[clean]
    full = os.path.join(STUDIO, clean.replace("/", os.sep))
    im = Image.open(full).convert("RGBA")
    _IMG_CACHE[clean] = im
    return im


def draw_portal_in_box(canvas: Image.Image, portal_id: str, seed_i: int):
    """Render stylized chest monitor display in canonical 256x256 space, then projectively warp via cv2.warpPerspective
    into the exact 22-degree 3D recessed chest monitor quad (matching motion-engine.js pixel-for-pixel!)."""
    PS = 256
    buf = Image.new("RGBA", (PS, PS), (8, 12, 18, 255))
    d = ImageDraw.Draw(buf)
    if portal_id == "P01":
        d.rectangle([0, 0, PS, 138], fill=(54, 148, 212, 255))
        d.rectangle([0, 138, PS, PS], fill=(216, 236, 248, 255))
        d.ellipse([28, 30, 134, 96], fill=(252, 254, 255, 255))
        d.ellipse([112, 54, 224, 114], fill=(252, 254, 255, 255))
        for gx in range(0, PS + 1, 30):
            d.line([(128, 138), (gx, PS)], fill=(28, 74, 115, 255), width=3)
    elif portal_id == "P02":
        d.rectangle([0, 0, PS, PS], fill=(8, 38, 152, 255))
        for k in range(7):
            tx = 30 + (k * 34) % 196
            ty = 38 + ((k * 58 + seed_i * 25) % 180)
            d.ellipse([tx - 14, ty - 14, tx + 14, ty + 19], fill=(86, 224, 255, 255), outline=(255, 255, 255, 255), width=3)
    elif portal_id in ("P03", "P07"):
        d.rectangle([0, 0, PS, PS], fill=(8, 20, 30, 255))
        for k in range(7):
            cx = 22 + k * 32
            is_r = (k + seed_i) % 3 != 0
            col = (255, 42, 92, 255) if is_r else (46, 245, 198, 255)
            h0 = 48 + ((k * 37 + seed_i * 17) % 80)
            h1 = min(PS - 34, h0 + 62 + (k % 3) * 24)
            d.line([(cx + 8, h0 - 22), (cx + 8, h1 + 18)], fill=col, width=3)
            d.rectangle([cx, h0, cx + 17, h1], fill=col)
        if portal_id == "P07":
            d.text((18, 14), "-99% FUD", fill=(204, 255, 0, 255), font=get_font(30, True))
    elif portal_id == "P04":
        d.rectangle([0, 0, PS, PS], fill=(6, 14, 9, 255))
        f = get_font(20, True)
        for r in range(8):
            d.text((16, 16 + r * 28), "01 FUD $ # 1929", fill=(204, 255, 0, 230), font=f)
    elif portal_id == "P05":
        cols = [(232,232,232),(204,255,0),(0,240,255),(34,238,102),(255,0,122),(255,34,51),(0,51,255)]
        bw = PS // len(cols) + 1
        for i, c in enumerate(cols):
            d.rectangle([i * bw, 0, (i + 1) * bw, PS - 48], fill=(*c, 255))
        d.rectangle([0, PS - 48, PS, PS], fill=(12, 14, 20, 255))
    elif portal_id == "P06":
        d.rectangle([0, 0, PS, PS], fill=(244, 240, 230, 255))
        for rad in range(106, 8, -16):
            col = (16, 18, 22, 255) if (rad // 16) % 2 == 0 else (244, 240, 230, 255)
            d.ellipse([128 - rad, 128 - rad, 128 + rad, 128 + rad], fill=col)
    elif portal_id == "P08":
        d.rectangle([0, 0, PS, PS], fill=(140, 82, 22, 255))
        for ang in range(0, 360, 22):
            rad = math.radians(ang)
            d.line([(128, 128), (128 + math.cos(rad) * 160, 128 + math.sin(rad) * 160)], fill=(255, 224, 128, 230), width=8)
        d.ellipse([90, 90, 166, 166], fill=(24, 14, 8, 255), outline=(255, 224, 128, 255), width=5)
    elif portal_id == "P09":
        d.rectangle([0, 0, PS, PS], fill=(16, 12, 42, 255))
        for bx, by, br, col in [(76, 90, 50, (0,240,255,220)), (175, 160, 58, (255,0,153,220)), (122, 188, 42, (204,255,0,220))]:
            d.ellipse([bx-br, by-br, bx+br, by+br], fill=col)
    elif portal_id == "P11":
        d.rectangle([0, 0, PS, PS], fill=(6, 21, 12, 255))
        d.rectangle([0, 0, PS, 38], fill=(204, 16, 40, 255))
        d.text((14, 10), "HALTED // 4663", fill=(255, 255, 255, 255), font=get_font(18, True))
        d.line([(14, 148), (64, 130), (110, 122), (154, 72), (190, 56), (238, 56)], fill=(0, 255, 85, 255), width=4)
        d.rectangle([16, 182, 240, 238], fill=(58, 64, 70, 255), outline=(140, 148, 156, 255), width=2)
        d.text((40, 198), "BUY DISABLED", fill=(170, 178, 188, 255), font=get_font(22, True))
        d.line([(20, 186), (236, 234)], fill=(255, 28, 60, 255), width=6)
        d.line([(236, 186), (20, 234)], fill=(255, 28, 60, 255), width=6)
    elif portal_id == "P12":
        d.rectangle([0, 0, PS, PS], fill=(11, 9, 7, 255))
        d.rectangle([0, 0, PS, 34], fill=(32, 24, 12, 255))
        d.text((12, 8), "CABAL_ALPHA [ENC]", fill=(255, 210, 90, 255), font=get_font(16, True))
        f_c = get_font(15, True)
        for ri, (who, txt, col) in enumerate([("INSIDER:", "GOD CANDLE NOW", (0,255,119,255)), ("WHALE_0x:", "EXIT LIQ LOCKED", (255,210,90,255)), ("CABAL_1:", "REMOVE BUY BTN", (255,60,92,255)), ("SHADOW:", "4663 FIFO PUMP", (204,255,0,255))]):
            y = 46 + ri * 50
            d.rectangle([8, y, PS - 8, y + 40], fill=(32, 26, 16, 200))
            d.text((14, y + 3), who, fill=(255, 224, 138, 255), font=f_c)
            d.text((14, y + 20), txt, fill=col, font=f_c)
    elif portal_id == "P13":
        d.rectangle([0, 0, PS, PS], fill=(4, 20, 10, 255))
        d.rectangle([0, 0, PS, 34], fill=(0, 200, 5, 255))
        d.text((10, 8), "CHAIN 4663 // 100ms", fill=(4, 16, 8, 255), font=get_font(16, True))
        f_r = get_font(16, True)
        for ri, (sym, pct, up) in enumerate([("$NVDA-247", "+18.4%", True), ("$TENDIES", "+6942%", True), ("$AAPL-RWA", "+4.20%", True), ("$HOODRAT", "+1337%", True), ("$PAPER", "-99.9%", False)]):
            y = 48 + ri * 40
            d.rectangle([8, y, PS - 8, y + 30], fill=(0, 200, 5, 36))
            d.text((14, y + 6), sym, fill=(232, 255, 232, 255), font=f_r)
            d.text((146, y + 6), pct, fill=(204, 255, 0, 255) if up else (255, 52, 85, 255), font=f_r)
    elif portal_id == "P14":
        d.rectangle([0, 0, PS, PS], fill=(11, 13, 20, 255))
        d.line([(14, 210), (75, 194), (125, 132), (176, 48)], fill=(0, 255, 85, 255), width=5)
        d.line([(176, 48), (186, 240), (242, 240)], fill=(255, 30, 66, 255), width=5)
        d.text((16, 12), "-99.99% RUGGED", fill=(255, 42, 85, 255), font=get_font(20, True))
        d.text((18, 226), "DEV SOLD ALL BAGS", fill=(255, 155, 170, 255), font=get_font(14, True))
    else:  # P10 Eclipse All-Seeing Eye
        d.rectangle([0, 0, PS, PS], fill=(10, 8, 18, 255))
        d.ellipse([48, 48, 208, 208], fill=(255, 206, 86, 235))
        d.ellipse([62, 62, 194, 194], fill=(12, 10, 20, 255))
        d.ellipse([74, 98, 182, 158], fill=(245, 239, 224, 255))
        d.ellipse([108, 108, 148, 148], fill=(0, 200, 255, 255))
        d.ellipse([118, 118, 138, 138], fill=(10, 12, 16, 255))
    for sy in range(0, PS, 5):
        d.line([(0, sy), (PS, sy)], fill=(0, 0, 0, 46), width=1)

    # Exact 3D recessed monitor homography quad (with tiny 8px bleed behind hollow cutout rim!)
    src_q = np.array([[0, 0], [PS, 0], [PS, PS], [0, PS]], dtype=np.float32)
    dst_q = np.array([[485.0, 553.0], [665.0, 552.0], [664.0, 726.0], [485.0, 734.0]], dtype=np.float32)
    H = cv2.getPerspectiveTransform(src_q, dst_q)
    warped = cv2.warpPerspective(np.array(buf), H, (1024, 1024), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    canvas.alpha_composite(Image.fromarray(warped, "RGBA"))


def composite_shadow(base: Image.Image, overlay: Image.Image, dx=3, dy=6, blur=6, op=0.38):
    if overlay is None:
        return
    sh_a = overlay.split()[3].filter(ImageFilter.GaussianBlur(blur))
    sh = Image.new("RGBA", overlay.size, (0, 0, 0, 255))
    sh.putalpha(sh_a.point(lambda p: int(p * op)))
    base.alpha_composite(sh, (dx, dy))
    base.alpha_composite(overlay, (0, 0))


PORTAL_RGB = {
    "P01": (0, 235, 255),
    "P02": (165, 255, 45),
    "P03": (255, 68, 128),
    "P04": (255, 206, 86),
    "P05": (175, 110, 255),
    "P06": (175, 255, 40),
    "P07": (255, 44, 82),
    "P08": (40, 255, 130),
    "P09": (64, 150, 255),
    "P10": (255, 178, 40),
    "P11": (255, 42, 72),
    "P12": (255, 208, 72),
    "P13": (0, 245, 95),
    "P14": (195, 255, 24),
}


def get_hero_palette(skin_id: str, portal_id: str):
    pcol = PORTAL_RGB.get(portal_id, (0, 235, 255))
    skins = {
        "S01": ((64, 245, 200), (225, 255, 246), (72, 220, 255)),
        "S02": (pcol, (215, 242, 255), pcol),
        "S03": ((255, 202, 68), (255, 246, 205), (255, 165, 42)),
        "S04": ((246, 210, 132), (255, 248, 226), (235, 188, 95)),
        "S05": ((255, 92, 26), (255, 212, 148), (255, 62, 18)),
        "S06": ((86, 162, 255), (236, 246, 255), (110, 190, 255)),
        "S07": ((60, 226, 255), (232, 252, 255), (168, 120, 255)),
        "S08": ((88, 255, 44), (210, 255, 155), (42, 255, 158)),
    }
    key_c, rim_c, kick_c = skins.get(skin_id, skins["S01"])
    return key_c, rim_c, kick_c, pcol


def screen_blend_rgba(base: Image.Image, overlay: Image.Image) -> Image.Image:
    b = np.array(base.convert("RGBA"), dtype=np.float32)
    o = np.array(overlay.convert("RGBA"), dtype=np.float32)
    a = o[:, :, 3:4] / 255.0
    br = b[:, :, :3] / 255.0
    orr = o[:, :, :3] / 255.0
    scr = 1.0 - (1.0 - br) * (1.0 - orr)
    out_rgb = np.clip((br * (1.0 - a) + scr * a) * 255.0, 0, 255)
    out = np.concatenate([out_rgb, b[:, :, 3:4]], axis=-1).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def draw_star_glint_pil(ov: Image.Image, cx: int, cy: int, radius: int, rgb=(255, 240, 160), strength: float = 0.9):
    d = ImageDraw.Draw(ov)
    r, g, b = rgb
    a_core = int(255 * strength)
    a_mid = int(175 * strength)
    glow = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    hr = max(4, int(radius * 0.42))
    gd.ellipse([cx - hr, cy - hr, cx + hr, cy + hr], fill=(r, g, b, a_mid))
    glow = glow.filter(ImageFilter.GaussianBlur(max(3, hr // 2)))
    ov.alpha_composite(glow)
    d.polygon([(cx - radius, cy), (cx, cy - 2), (cx + radius, cy), (cx, cy + 2)], fill=(255, 255, 255, a_core))
    vr = int(radius * 0.72)
    d.polygon([(cx, cy - vr), (cx + 2, cy), (cx, cy + vr), (cx - 2, cy)], fill=(255, 255, 255, a_core))
    d.ellipse([cx - 3, cy - 3, cx + 3, cy + 3], fill=(255, 255, 255, a_core))


def apply_backdrop_cinema_grade(canvas: Image.Image, key_c, rim_c, rng: random.Random) -> Image.Image:
    """Pro gallery figure-ground depth veil, radial vignette, adaptive volumetric backlight & bokeh dust!"""
    arr = np.array(canvas.convert("RGBA"), dtype=np.float32)
    yy, xx = np.mgrid[0:1024, 0:1024].astype(np.float32)
    dist = np.sqrt(((xx - 512.0) / 512.0) ** 2 + ((yy - 500.0) / 512.0) ** 2)
    vig = np.clip((dist - 0.34) / 0.92, 0.0, 1.0) ** 1.45
    dark_mul = (0.76 * (1.0 - 0.56 * vig))[:, :, None]
    arr[:, :, :3] = np.clip(arr[:, :, :3] * dark_mul + np.array([4.0, 6.0, 12.0])[None, None, :] * (0.24 + 0.32 * vig[:, :, None]), 0, 255)
    hdist = np.sqrt(((xx - 512.0) / 415.0) ** 2 + ((yy - 490.0) / 435.0) ** 2)
    hfac = np.clip(1.0 - hdist, 0.0, 1.0) ** 2.1 * 0.38
    beam_u = np.clip(1.0 - np.abs((xx - 160.0) - (yy * 0.55)) / 360.0, 0.0, 1.0) * np.clip(1.0 - yy / 980.0, 0.0, 1.0) * 0.11
    k_arr = np.array(key_c, dtype=np.float32)[None, None, :] / 255.0
    r_arr = np.array(rim_c, dtype=np.float32)[None, None, :] / 255.0
    base_n = arr[:, :, :3] / 255.0
    glow_n = np.clip(k_arr * hfac[:, :, None] + r_arr * beam_u[:, :, None], 0.0, 0.85)
    arr[:, :, :3] = np.clip((1.0 - (1.0 - base_n) * (1.0 - glow_n)) * 255.0, 0, 255)
    out = Image.fromarray(arr.astype(np.uint8), "RGBA")
    ov = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    od = ImageDraw.Draw(ov)
    for _ in range(16):
        mx, my = rng.randint(40, 984), rng.randint(60, 940)
        mr = rng.randint(3, 8)
        od.ellipse([mx - mr, my - mr, mx + mr, my + mr], fill=(rim_c[0], rim_c[1], rim_c[2], rng.randint(35, 85)))
    ov = ov.filter(ImageFilter.GaussianBlur(3))
    out = screen_blend_rgba(out, ov)
    fl = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    ImageDraw.Draw(fl).ellipse([260, 905, 764, 1012], fill=(2, 4, 10, 145))
    fl = fl.filter(ImageFilter.GaussianBlur(26))
    return Image.alpha_composite(out, fl)


def add_hero_shadow_and_rim(bg_canvas: Image.Image, hero: Image.Image, rim_c, kick_c) -> Image.Image:
    """Casts exact 3D hero silhouette shadow onto BG, blits crisp hero, and paints optical Fresnel studio rim-light!"""
    a = hero.split()[3]
    sh = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    sh.paste((3, 5, 12, 158), (14, 20), a)
    sh = sh.filter(ImageFilter.GaussianBlur(18))
    out = Image.alpha_composite(bg_canvas, sh)

    h_arr = np.array(hero, dtype=np.float32)
    h_rgb = np.clip((h_arr[:, :, :3] - 128.0) * 1.05 + 128.0, 0, 255)
    hero_pop = Image.fromarray(np.concatenate([h_rgb, h_arr[:, :, 3:4]], axis=-1).astype(np.uint8), "RGBA")
    out = Image.alpha_composite(out, hero_pop)

    a_np = np.array(a, dtype=np.float32) / 255.0
    sh_tl = np.zeros_like(a_np)
    sh_tl[5:, 5:] = a_np[:-5, :-5]
    rim_tl = np.clip(a_np - sh_tl, 0.0, 1.0)
    yy, xx = np.mgrid[0:1024, 0:1024].astype(np.float32)
    diag_tl = np.clip(1.15 - (xx + yy) / 1450.0, 0.12, 1.0)
    rim_ov = np.zeros((1024, 1024, 4), dtype=np.uint8)
    rim_ov[:, :, 0], rim_ov[:, :, 1], rim_ov[:, :, 2] = rim_c
    rim_ov[:, :, 3] = np.clip(rim_tl * diag_tl * 195.0, 0, 255).astype(np.uint8)
    rim_im = Image.fromarray(rim_ov, "RGBA").filter(ImageFilter.GaussianBlur(2.0))
    out = screen_blend_rgba(out, rim_im)

    sh_br = np.zeros_like(a_np)
    sh_br[3:, :-4] = a_np[:-3, 4:]
    rim_br = np.clip(a_np - sh_br, 0.0, 1.0)
    diag_br = np.clip((xx - 340.0) / 680.0, 0.0, 1.0) * np.clip(1.1 - yy / 1100.0, 0.15, 1.0)
    kick_ov = np.zeros((1024, 1024, 4), dtype=np.uint8)
    kick_ov[:, :, 0], kick_ov[:, :, 1], kick_ov[:, :, 2] = kick_c
    kick_ov[:, :, 3] = np.clip(rim_br * diag_br * 150.0, 0, 255).astype(np.uint8)
    kick_im = Image.fromarray(kick_ov, "RGBA").filter(ImageFilter.GaussianBlur(2.5))
    return screen_blend_rgba(out, kick_im)


def apply_baked_trait_vfx(canvas: Image.Image, ids: dict, pcol, rng: random.Random) -> Image.Image:
    """Mirrors our living 60fps per-trait VFX crisply into static high-res 1024x1024 PNGs!"""
    hat_id = ids["hat"]
    mouth_id = ids["mouth"]
    eye_id = ids["eye"]
    skin_id = ids["skin"]
    out_id = ids["outfit"]
    pad_id = ids.get("pad", "SP00")
    back_id = ids["back"]

    scr_ov = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    sd = ImageDraw.Draw(scr_ov)
    alpha_ov = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    ad = ImageDraw.Draw(alpha_ov)

    # 1. Chest monitor volumetric colored light spill
    spill = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    ImageDraw.Draw(spill).ellipse([412, 470, 752, 810], fill=(pcol[0], pcol[1], pcol[2], 74))
    spill = spill.filter(ImageFilter.GaussianBlur(54))
    scr_ov.alpha_composite(spill)

    # 2. Skin material VFX
    if skin_id == "S08":
        for _ in range(18):
            bx, by = rng.randint(275, 745), rng.randint(220, 725)
            if 452 < bx < 722 and 516 < by < 762: continue
            if out_id != "O00" and by > 505: continue
            br = rng.randint(3, 8)
            ad.ellipse([bx - br, by - br, bx + br, by + br], fill=(190, 255, 115, 58), outline=(230, 255, 195, 165), width=1)
            ad.ellipse([bx - br // 2 - 1, by - br // 2 - 1, bx - br // 2 + 2, by - br // 2 + 2], fill=(255, 255, 245, 215))
    elif skin_id == "S05":
        for _ in range(16):
            ex, ey = rng.randint(235, 785), rng.randint(110, 670)
            er = rng.randint(2, 4)
            col = (255, 232, 130, 220) if rng.random() < 0.35 else (255, 92, 20, 215)
            sd.ellipse([ex - er, ey - er, ex + er, ey + er], fill=col)
    elif skin_id in ("S03", "S07"):
        col = (255, 232, 145) if skin_id == "S03" else (210, 248, 255)
        draw_star_glint_pil(scr_ov, 355, 204, 34, col, 0.85)
        draw_star_glint_pil(scr_ov, 764, 214, 26, col, 0.65)
    elif skin_id == "S04":
        draw_star_glint_pil(scr_ov, 385, 236, 24, (255, 224, 128), 0.72)

    # 3. Headgear VFX (V5 NB3 Panoramic Brain Tank air bubbles strictly inside measured inner liquid cavity x=[250..768], y=[106..196]!)
    if hat_id == "T07":
        b_ov = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        bd = ImageDraw.Draw(b_ov)
        for _ in range(22):
            bx = rng.randint(264, 754)
            dx_norm = (bx - 509.0) / 258.0
            top_y = int(108 + (dx_norm ** 4) * 28)
            by = rng.randint(top_y + 4, 192)
            br = rng.randint(2, 5)
            bd.ellipse([bx - br + 1, by - br + 1, bx + br + 1, by + br + 1], fill=(4, 62, 74, 72))
            bd.ellipse([bx - br, by - br, bx + br, by + br], fill=(72, 224, 232, 42), outline=(180, 252, 255, 145), width=1)
            sr = max(1, br // 3)
            bd.ellipse([bx - br // 2, by - br // 2, bx - br // 2 + sr, by - br // 2 + sr], fill=(240, 255, 255, 215))
        bd.rounded_rectangle([248, 104, 770, 196], radius=28, fill=(24, 195, 210, 18))
        alpha_ov.alpha_composite(b_ov)
        draw_star_glint_pil(scr_ov, 445, 152, 16, (255, 185, 240), 0.55)
        draw_star_glint_pil(scr_ov, 585, 158, 15, (140, 248, 255), 0.55)
    elif hat_id == "T06":
        arc = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        arcd = ImageDraw.Draw(arc)
        pts = []
        for s_i in range(13):
            u = s_i / 12.0
            px = int(371 + (649 - 371) * u)
            py = int(29 + (47 - 29) * u - math.sin(u * math.pi) * 11 + (0 if s_i in (0, 12) else rng.randint(-10, 10)))
            pts.append((px, py))
        arcd.line(pts, fill=(0, 245, 255, 235), width=3)
        arc_g = arc.filter(ImageFilter.GaussianBlur(5))
        scr_ov.alpha_composite(arc_g)
        scr_ov.alpha_composite(arc)
        draw_star_glint_pil(scr_ov, 371, 29, 23, (110, 250, 255), 0.90)
        draw_star_glint_pil(scr_ov, 649, 47, 23, (110, 250, 255), 0.90)
    elif hat_id == "T03":
        draw_star_glint_pil(scr_ov, 355, 58, 30, (255, 232, 130), 0.85)
        draw_star_glint_pil(scr_ov, 680, 62, 26, (255, 232, 130), 0.75)
    elif hat_id == "T04":
        draw_star_glint_pil(scr_ov, 514, 34, 34, (210, 255, 255), 0.88)
    elif hat_id == "T05":
        draw_star_glint_pil(scr_ov, 738, 212, 26, (255, 232, 148), 0.80)
    elif hat_id == "T01":
        draw_star_glint_pil(scr_ov, 653, 88, 24, (170, 255, 110), 0.78)
    elif hat_id == "T02":
        draw_star_glint_pil(scr_ov, 415, 92, 26, (255, 232, 140), 0.80)
    elif hat_id == "T08":
        draw_star_glint_pil(scr_ov, 736, 76, 32, (90, 255, 140), 0.88)
    elif hat_id == "T09":
        bm = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        ImageDraw.Draw(bm).polygon([(458, 182), (566, 182), (532, 48), (492, 48)], fill=(20, 255, 110, 95))
        scr_ov.alpha_composite(bm.filter(ImageFilter.GaussianBlur(10)))
        draw_star_glint_pil(scr_ov, 509, 98, 28, (120, 255, 150), 0.85)
        draw_star_glint_pil(scr_ov, 509, 44, 24, (255, 224, 110), 0.82)
    elif hat_id == "T10":
        draw_star_glint_pil(scr_ov, 548, 86, 28, (255, 224, 96), 0.85)
    elif hat_id == "T11":
        sr = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        srd = ImageDraw.Draw(sr)
        srd.polygon([(506, 98), (180, 12), (180, 195)], fill=(255, 36, 48, 115))
        srd.polygon([(506, 98), (840, 12), (840, 195)], fill=(255, 36, 48, 115))
        scr_ov.alpha_composite(sr.filter(ImageFilter.GaussianBlur(14)))
        draw_star_glint_pil(scr_ov, 506, 98, 42, (255, 70, 75), 0.92)

    # 4. Facial VFX (Cyber Visor, LED Matrix Bar, Leica Lenses, Furious Glow, Gold Grill, Stogie!)
    if eye_id == "E06":
        fl = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        fd = ImageDraw.Draw(fl)
        fd.line([(365, 338), (795, 353)], fill=(0, 245, 255, 145), width=6)
        fd.line([(440, 341), (720, 350)], fill=(255, 255, 255, 195), width=2)
        fl = fl.filter(ImageFilter.GaussianBlur(4))
        scr_ov.alpha_composite(fl)
        draw_star_glint_pil(scr_ov, 595, 342, 34, (120, 248, 255), 0.88)
    elif eye_id == "E07":
        fl = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        fd = ImageDraw.Draw(fl)
        fd.line([(405, 335), (745, 346)], fill=(204, 255, 60, 115), width=6)
        fd.line([(475, 337), (675, 343)], fill=(255, 110, 155, 140), width=2)
        fl = fl.filter(ImageFilter.GaussianBlur(5))
        scr_ov.alpha_composite(fl)
        draw_star_glint_pil(scr_ov, 520, 326, 26, (210, 255, 120), 0.78)
    elif eye_id == "E03":
        draw_star_glint_pil(scr_ov, 496, 326, 26, (115, 255, 225), 0.82)
        draw_star_glint_pil(scr_ov, 686, 330, 24, (115, 255, 225), 0.76)
        rec = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        ImageDraw.Draw(rec).ellipse([444, 314, 458, 328], fill=(255, 48, 62, 200))
        ImageDraw.Draw(rec).ellipse([636, 318, 650, 332], fill=(255, 48, 62, 185))
        scr_ov.alpha_composite(rec.filter(ImageFilter.GaussianBlur(4)))
    elif eye_id == "E04":
        fg = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        ImageDraw.Draw(fg).ellipse([468, 328, 508, 368], fill=(255, 95, 30, 88))
        ImageDraw.Draw(fg).ellipse([657, 331, 697, 371], fill=(255, 95, 30, 88))
        scr_ov.alpha_composite(fg.filter(ImageFilter.GaussianBlur(10)))
    elif eye_id == "E08":
        # Caravaggio Oil Collage: warm museum chiaroscuro catchlight
        draw_star_glint_pil(scr_ov, 476, 330, 16, (255, 232, 185), 0.55)
        draw_star_glint_pil(scr_ov, 664, 334, 15, (255, 232, 185), 0.50)
    elif eye_id == "E09":
        # Magritte Cloud Collage: cerulean sky specular catchlight
        draw_star_glint_pil(scr_ov, 478, 332, 18, (170, 230, 255), 0.62)
        draw_star_glint_pil(scr_ov, 668, 334, 18, (170, 230, 255), 0.62)
    elif eye_id == "E10":
        # Cabal Emerald Lasers: luminous emerald bloom + star glints over NB3 laser eyes
        em = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        ImageDraw.Draw(em).ellipse([434, 292, 522, 380], fill=(40, 255, 125, 115))
        ImageDraw.Draw(em).ellipse([618, 294, 706, 382], fill=(40, 255, 125, 115))
        scr_ov.alpha_composite(em.filter(ImageFilter.GaussianBlur(14)))
        draw_star_glint_pil(scr_ov, 478, 335, 34, (120, 255, 165), 0.85)
        draw_star_glint_pil(scr_ov, 662, 338, 34, (120, 255, 165), 0.85)
    elif eye_id == "E11":
        # Sherwood 24K Monocle & Glitch Skull: gold monocle sparkle + cyan skull spark
        draw_star_glint_pil(scr_ov, 444, 294, 26, (255, 224, 128), 0.82)
        draw_star_glint_pil(scr_ov, 660, 334, 22, (125, 248, 255), 0.72)
    elif eye_id == "E05":
        hg = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        hgd = ImageDraw.Draw(hg)
        hgd.ellipse([451, 306, 515, 370], outline=(185, 255, 45, 130), width=2)
        hgd.ellipse([643, 309, 707, 373], outline=(185, 255, 45, 130), width=2)
        scr_ov.alpha_composite(hg.filter(ImageFilter.GaussianBlur(2)))
    if mouth_id == "M04":
        em = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        ImageDraw.Draw(em).ellipse([678, 458, 714, 494], fill=(255, 105, 22, 185))
        ImageDraw.Draw(em).ellipse([689, 469, 703, 483], fill=(255, 240, 165, 240))
        scr_ov.alpha_composite(em.filter(ImageFilter.GaussianBlur(6)))
        sm = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        smd = ImageDraw.Draw(sm)
        for i in range(12):
            u = i / 11.0
            sx = int(702 + u * 64 + math.sin(u * 6.0) * (10 + u * 18))
            sy = int(470 - u * 165)
            sr = int(8 + u * 24)
            sa = int(math.sin(u * math.pi) * 62)
            smd.ellipse([sx - sr, sy - sr, sx + sr, sy + sr], fill=(225, 238, 248, sa))
        alpha_ov.alpha_composite(sm.filter(ImageFilter.GaussianBlur(11)))
    elif mouth_id == "M03":
        draw_star_glint_pil(scr_ov, 586, 452, 32, (255, 240, 155), 0.90)
    elif mouth_id == "M06":
        cp = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        cpd = ImageDraw.Draw(cp)
        for vx, vy, vr in [(545, 466, 22), (620, 462, 24), (530, 444, 18), (642, 440, 18)]:
            cpd.ellipse([vx - vr, vy - vr, vx + vr, vy + vr], fill=(75, 255, 175, 72))
        alpha_ov.alpha_composite(cp.filter(ImageFilter.GaussianBlur(10)))
    elif mouth_id == "M07":
        draw_star_glint_pil(scr_ov, 583, 452, 26, (140, 255, 120), 0.84)
    elif mouth_id == "M08":
        draw_star_glint_pil(scr_ov, 548, 445, 32, (190, 248, 255), 0.92)
        draw_star_glint_pil(scr_ov, 616, 460, 28, (255, 225, 255), 0.85)
    elif mouth_id == "M09":
        draw_star_glint_pil(scr_ov, 616, 474, 24, (204, 255, 60), 0.82)

    # 5. Shoulderpads & Back Relics glints / LEDs
    if pad_id == "SP04":
        draw_star_glint_pil(scr_ov, 136, 434, 34, (255, 232, 132), 0.90)
        draw_star_glint_pil(scr_ov, 898, 444, 26, (255, 232, 132), 0.72)
    elif pad_id == "SP01":
        draw_star_glint_pil(scr_ov, 196, 556, 26, (255, 232, 138), 0.78)
    elif pad_id == "SP06":
        led = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        ImageDraw.Draw(led).ellipse([240, 600, 272, 632], fill=(255, 55, 78, 210))
        ImageDraw.Draw(led).ellipse([814, 604, 842, 632], fill=(255, 55, 78, 175))
        scr_ov.alpha_composite(led.filter(ImageFilter.GaussianBlur(7)))
    elif pad_id == "SP03":
        led = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        ImageDraw.Draw(led).ellipse([172, 690, 260, 770], fill=(0, 245, 255, 95))
        ImageDraw.Draw(led).ellipse([802, 690, 882, 766], fill=(0, 245, 255, 75))
        scr_ov.alpha_composite(led.filter(ImageFilter.GaussianBlur(16)))
    elif pad_id == "SP07":
        led = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        ImageDraw.Draw(led).ellipse([156, 590, 208, 642], fill=(55, 255, 125, 165))
        ImageDraw.Draw(led).ellipse([818, 590, 866, 638], fill=(55, 255, 125, 145))
        scr_ov.alpha_composite(led.filter(ImageFilter.GaussianBlur(12)))
    elif pad_id == "SP08":
        draw_star_glint_pil(scr_ov, 186, 618, 28, (195, 255, 45), 0.84)
        draw_star_glint_pil(scr_ov, 846, 614, 24, (195, 255, 45), 0.72)
    if back_id == "K04":
        draw_star_glint_pil(scr_ov, 868, 235, 34, (255, 130, 245), 0.88)
    elif back_id == "K05":
        draw_star_glint_pil(scr_ov, 146, 156, 28, (195, 255, 50), 0.85)
        draw_star_glint_pil(scr_ov, 845, 166, 28, (60, 255, 130), 0.85)
    elif back_id == "K06":
        draw_star_glint_pil(scr_ov, 164, 260, 22, (255, 215, 85), 0.82)
        draw_star_glint_pil(scr_ov, 814, 340, 22, (255, 215, 85), 0.82)
    elif back_id == "K07":
        fl = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        fld = ImageDraw.Draw(fl)
        for rx, ry in [(156, 738), (848, 735)]:
            fld.polygon([(rx - 22, ry), (rx + 22, ry), (rx, ry + 120)], fill=(140, 255, 45, 210))
            fld.polygon([(rx - 10, ry), (rx + 10, ry), (rx, ry + 65)], fill=(255, 255, 225, 245))
        scr_ov.alpha_composite(fl.filter(ImageFilter.GaussianBlur(7)))
        scr_ov.alpha_composite(fl)
    elif back_id == "K08":
        draw_star_glint_pil(scr_ov, 212, 275, 28, (255, 218, 95), 0.82)
        draw_star_glint_pil(scr_ov, 795, 285, 26, (75, 255, 145), 0.80)

    out = Image.alpha_composite(canvas, alpha_ov)
    return screen_blend_rgba(out, scr_ov)


def render_token_png(token, manifest):
    ids = token["ids"]
    by_id = lambda arr, i: next(x for x in arr if x["id"] == i)
    s = by_id(manifest["skins"], ids["skin"])
    e = by_id(manifest["eyes"], ids["eye"])
    mo = by_id(manifest["mouths"], ids["mouth"])
    o = by_id(manifest["outfits"], ids["outfit"])
    sp = by_id(manifest["shoulderpads"], ids.get("pad", "SP00"))
    t = by_id(manifest["hats"], ids["hat"])
    k = by_id(manifest["back"], ids["back"])
    a = by_id(manifest["auras"], ids["aura"])
    bg_meta = by_id(BACKDROPS, ids["bg"])
    rng = random.Random(token["edition"] * 9973)
    key_c, rim_c, kick_c, pcol = get_hero_palette(ids["skin"], ids["portal"])

    # 1. Backdrop
    if bg_meta["file"]:
        canvas = load_rgba(bg_meta["file"]).copy()
    else:
        col = (38, 44, 34, 255) if bg_meta["id"] == "BG00" else (18, 19, 24, 255)
        canvas = Image.new("RGBA", (1024, 1024), col)

    # 1A. PRO GALLERY FIGURE-GROUND CONTRAST SEPARATION, VIGNETTE & ADAPTIVE VOLUMETRIC BACKLIGHT!
    canvas = apply_backdrop_cinema_grade(canvas, key_c, rim_c, rng)

    # 1B. Behind-Character Pure Native NB3 Hollywood Volumetric VFX Plate (ZERO procedural shapes, NEVER covers hero face!)
    anim = a.get("anim", "NONE")
    if anim != "NONE" and a.get("familiar"):
        v_raw = load_rgba(a["familiar"])
        sz = int(round(1024 * 1.08))
        v_sm = v_raw.resize((sz, sz), Image.Resampling.LANCZOS)
        v_layer = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        ox, oy = (1024 - sz) // 2, (1024 - sz) // 2 - 46
        sx0, sy0 = max(0, -ox), max(0, -oy)
        dx0, dy0 = max(0, ox), max(0, oy)
        cw, ch = min(sz - sx0, 1024 - dx0), min(sz - sy0, 1024 - dy0)
        v_layer.alpha_composite(v_sm.crop((sx0, sy0, sx0 + cw, sy0 + ch)), (dx0, dy0))
        # Balanced normal + screen blend -> lush Hollywood volumetric glow framing hero without swallowing backdrop!
        v_arr = np.array(v_layer, dtype=np.float32)
        v_arr[:, :, 3] *= 0.68
        canvas = Image.alpha_composite(canvas, Image.fromarray(v_arr.astype(np.uint8), "RGBA"))
        v_scr = np.array(v_layer, dtype=np.float32)
        v_scr[:, :, 3] *= 0.72
        canvas = screen_blend_rgba(canvas, Image.fromarray(v_scr.astype(np.uint8), "RGBA"))

    # 2–3. Composite Complete 3D Hero Stack into Separate RGBA Buffer -> Exact Silhouette Shadow + Fresnel Rim-Light!
    hero = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    if k.get("file"):
        hero.alpha_composite(load_rgba(k["file"]))
        if k.get("spin"):
            hero.alpha_composite(load_rgba(k["spin"]))

    hero.alpha_composite(load_rgba(s["rig"]["legs"]))
    hero.alpha_composite(load_rgba(s["rig"]["armR"]))
    if sp.get("parts") and sp["parts"].get("armR"):
        hero.alpha_composite(load_rgba(sp["parts"]["armR"]))
    draw_portal_in_box(hero, ids["portal"], token["edition"])
    hero.alpha_composite(load_rgba(s["rig"]["body"]))
    if s["id"] == "S14" and s.get("fxSprites"):
        # Composite the 3 swimming 3D fish strictly inside the S14 Aquarium water tank
        for key_f, fx, fy, fsz in [("fishF", 460, 350, 118), ("fishU", 595, 425, 108), ("fishD", 490, 295, 112)]:
            if s["fxSprites"].get(key_f):
                fim = load_rgba(s["fxSprites"][key_f]).resize((fsz, fsz), Image.Resampling.LANCZOS)
                hero.alpha_composite(fim, (fx - fsz // 2, fy - fsz // 2))
    if o.get("parts") and o["parts"].get("torso"):
        hero.alpha_composite(load_rgba(o["parts"]["torso"]))
    if e.get("file"):
        hero.alpha_composite(load_rgba(e["file"]))
    if mo.get("file"):
        hero.alpha_composite(load_rgba(mo["file"]))
    if t.get("file"):
        if t["id"] == "T19":
            fly_im = load_rgba("traits/v3/vfx/T19_blowfly_3d.png")
            hero.alpha_composite(fly_im.transpose(Image.Transpose.FLIP_LEFT_RIGHT).resize((72, 72), Image.Resampling.LANCZOS), (685, 32))
            hero.alpha_composite(load_rgba(t["file"]))
            hero.alpha_composite(fly_im.resize((88, 88), Image.Resampling.LANCZOS), (255, 62))
            hero.alpha_composite(fly_im.transpose(Image.Transpose.FLIP_LEFT_RIGHT).resize((92, 92), Image.Resampling.LANCZOS), (512, 86))
        else:
            hero.alpha_composite(load_rgba(t["file"]))
            if t["id"] == "T17":
                fire_im = load_rgba("traits/v3/vfx/T17_real_fire.png").resize((450, 215), Image.Resampling.LANCZOS)
                hero.alpha_composite(fire_im, (315, -4))
            elif t["id"] == "T14":
                fa = load_rgba("traits/v3/vfx/T14_candle_flame_amber.png")
                fg = load_rgba("traits/v3/vfx/T14_candle_flame_green.png")
                for fx, fy, fim, fw, fh in [(356, 102, fa, 66, 92), (584, 86, fg, 72, 102), (772, 118, fa, 64, 90)]:
                    hero.alpha_composite(fim.resize((fw, fh), Image.Resampling.LANCZOS), (fx - fw // 2, fy - fh + 10))
    hero.alpha_composite(load_rgba(s["rig"]["armL"]))
    if sp.get("parts") and sp["parts"].get("armL"):
        hero.alpha_composite(load_rgba(sp["parts"]["armL"]))

    # Apply exact 3D silhouette shadow + hero pop + studio top-left Fresnel rim-light + back-right kicker rim!
    canvas = add_hero_shadow_and_rim(canvas, hero, rim_c, kick_c)

    # 3B. Living Per-Trait VFX Baked Crisp (Brain Jar Air Bubbles, Cig Smoke, Antenna Tesla Arc, Glints, Portal Spill!)
    canvas = apply_baked_trait_vfx(canvas, ids, pcol, rng)

    # 4. Foreground Kept 100% Clean (ZERO lines or clutter covering hero face, eyes, mouth, or chest monitor!)

    # 4B. Selective Highlight-Thresholded Bloom (keeps dark blacks rich, blooms bright emissives & glints!)
    c_arr = np.array(canvas, dtype=np.float32)
    lum = 0.299 * c_arr[:, :, 0] + 0.587 * c_arr[:, :, 1] + 0.114 * c_arr[:, :, 2]
    hi = np.clip((lum - 175.0) / 80.0, 0.0, 1.0)[:, :, None]
    bloom_src = Image.fromarray(np.concatenate([np.clip(c_arr[:, :, :3] * hi, 0, 255), np.clip(hi * 125.0, 0, 255)], axis=-1).astype(np.uint8), "RGBA")
    bloom_blur = bloom_src.resize((256, 256), Image.Resampling.BILINEAR).filter(ImageFilter.GaussianBlur(7)).resize((1024, 1024), Image.Resampling.BILINEAR)
    canvas = screen_blend_rgba(canvas, bloom_blur)

    # 5. Sleek Pro Gallery Razor-Thin Telemetry HUD (NEVER overlaps hats, brains, or shoulders!)
    d = ImageDraw.Draw(canvas)
    d.rectangle([0, 0, 1024, 22], fill=(5, 8, 14, 192))
    d.line([(0, 22), (1024, 22)], fill=(204, 255, 0, 125), width=1)
    d.text((14, 4), f"SURREAL_FUD_OS // #{token['edition']:04d}/1111 // FEAR:99.9% // STATUS:LIQUIDATED █", fill=(218, 255, 65, 240), font=get_font(12, True))
    d.text((848, 4), "FUD[███████░] -99.9%", fill=(255, 76, 108, 240), font=get_font(12, True))
    d.rectangle([0, 1002, 1024, 1024], fill=(5, 8, 14, 192))
    d.line([(0, 1001), (1024, 1001)], fill=(0, 240, 255, 110), width=1)
    d.text((14, 1006), f"0xFUD{token['edition']:04X} · DNA:{token['dna']} · SURREAL FUDS V5.9", fill=(110, 244, 255, 225), font=get_font(11, True))
    return canvas.convert("RGB")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--seed", default="FUD-1929")
    parser.add_argument("--render-all", action="store_true", help="Render all 1,111 full-res 1024x1024 PNGs")
    args = parser.parse_args()

    os.makedirs(META_DIR, exist_ok=True)
    os.makedirs(IMG_DIR, exist_ok=True)

    manifest = json.load(open(os.path.join(STUDIO, "traits_manifest.json"), encoding="utf-8"))
    tokens = forge_1111(manifest, args.seed)
    assert len(tokens) == 1111 and len({t["dna"] for t in tokens}) == 1111, "Duplicate DNA detected!"

    # Save all 1,111 individual ERC-721 JSON files + master index!
    tier_counts = {}
    for tok in tokens:
        tier_counts[tok["rarity_tier"]] = tier_counts.get(tok["rarity_tier"], 0) + 1
        meta_out = {
            "name": tok["name"],
            "edition": tok["edition"],
            "dna": tok["dna"],
            "rarity_tier": tok["rarity_tier"],
            "rarity_score": tok["rarity_score"],
            "image": f"ipfs://SURREAL_FUDS_V3/{tok['edition']:04d}.png",
            "attributes": tok["attributes"],
        }
        with open(os.path.join(META_DIR, f"{tok['edition']:04d}.json"), "w", encoding="utf-8") as f:
            json.dump(meta_out, f, indent=2, ensure_ascii=False)

    index_path = os.path.join(OUT_DIR, "_collection_1111_index.json")
    with open(index_path, "w", encoding="utf-8") as f:
        json.dump({"collection": "SURREAL FUDS V5.9", "seed": args.seed, "supply": 1111, "tiers": tier_counts, "tokens": tokens}, f, indent=2, ensure_ascii=False)

    print(f"[FORGE] Forged 1,111/1,111 ZERO-DUPLICATE NFT metadata files -> {META_DIR}")
    print(f"[FORGE] Tier breakdown: {tier_counts}")

    if args.render_all:
        render_list = tokens
    else:
        # Render 24 diverse Showcase Hero Mints (6 Mythic 1/1s + 6 Legendary + 6 Epic + 6 Rare/Common)
        by_tier = lambda tr: [x for x in tokens if x["rarity_tier"] == tr]
        render_list = by_tier("MYTHIC")[:6] + by_tier("LEGENDARY")[:6] + by_tier("EPIC")[:6] + (by_tier("RARE")[:4] + by_tier("COMMON")[:2])

    rendered_imgs = []
    for tok in render_list:
        im = render_token_png(tok, manifest)
        out_png = os.path.join(IMG_DIR, f"SurrealFUD_{tok['edition']:04d}.png")
        im.save(out_png, optimize=True)
        rendered_imgs.append((tok, im))

    # Build 6x4 (24-NFT) Museum Collection Showcase Contact Sheet!
    cols, rows = 6, 4
    cw, ch = 360, 360
    sheet = Image.new("RGB", (cols * cw, rows * ch), (10, 12, 16))
    sd = ImageDraw.Draw(sheet)
    f_cap = get_font(16, True)
    tier_col = {"MYTHIC": (255, 0, 140), "LEGENDARY": (255, 204, 51), "EPIC": (255, 92, 168), "RARE": (0, 240, 255), "COMMON": (185, 195, 210)}

    for idx, (tok, im) in enumerate(rendered_imgs[:24]):
        r, c = divmod(idx, cols)
        ox, oy = c * cw, r * ch
        sheet.paste(im.resize((cw, ch), Image.Resampling.LANCZOS), (ox, oy))
        sd.rectangle([ox, oy + ch - 28, ox + cw, oy + ch], fill=(10, 12, 16))
        tc = tier_col.get(tok["rarity_tier"], (220, 220, 220))
        sd.text((ox + 10, oy + ch - 22), f"#{tok['edition']:04d} · {tok['rarity_tier']} · {tok['rarity_score']}pts", fill=tc, font=f_cap)
        sd.rectangle([ox, oy, ox + cw - 1, oy + ch - 1], outline=(48, 54, 66), width=2)

    sh_out = os.path.join(OUT_DIR, "SURREAL_FUDS_1111_SHOWCASE_24.png")
    sheet.save(sh_out)
    print(f"[SHOWCASE] Saved {len(rendered_imgs)} Hero PNGs + 24-Mint Museum Showcase -> {sh_out}")


if __name__ == "__main__":
    main()
