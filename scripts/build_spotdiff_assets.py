#!/usr/bin/env python3
"""
Build 6 pixel-exact 960x720 WebP Spot-the-Difference pairs (12 files) for
《粵語動物說話樂園》 v3.3 Module 7: 「🔎 動物找不同」.

Every pair composites clean, shadow-grounded watercolor cutouts (no thick white
sticker outline) onto the EXACT SAME base 960x720 scene, so pixels outside the
declared hotspot circles are guaranteed 100% identical.
"""
import colorsys
import math
import os
import re
from collections import deque
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ART_DIR = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/ac261a1a-071e-45c6-a443-8617029bcbb9"
OUT_DIR = "/home/antigravity/cantonese-st-animal-app/public/assets/images/spotdiff"

W, H = 960, 720


def find_source(prefix: str) -> str:
    pattern = re.compile(rf"^{re.escape(prefix)}_\d+\.(jpg|png)$")
    matches = sorted(
        os.path.join(ART_DIR, f)
        for f in os.listdir(ART_DIR)
        if pattern.match(f)
    )
    if not matches:
        raise FileNotFoundError(f"Missing source image for {prefix}")
    return matches[-1]


def is_bg_pixel(r: int, g: int, b: int) -> bool:
    return r > 232 and g > 232 and b > 232 and (max(r, g, b) - min(r, g, b)) < 26


def flood_fill_bg_mask(img_rgba: Image.Image) -> Image.Image:
    w, h = img_rgba.size
    px = img_rgba.load()
    visited = bytearray(w * h)
    q = deque()

    def push_if_bg(x, y):
        idx = y * w + x
        if visited[idx]:
            return
        r, g, b, _ = px[x, y]
        if is_bg_pixel(r, g, b):
            visited[idx] = 1
            q.append((x, y))

    for x in range(w):
        push_if_bg(x, 0)
        push_if_bg(x, h - 1)
    for y in range(h):
        push_if_bg(0, y)
        push_if_bg(w - 1, y)

    while q:
        x, y = q.popleft()
        if x > 0:
            push_if_bg(x - 1, y)
        if x + 1 < w:
            push_if_bg(x + 1, y)
        if y > 0:
            push_if_bg(x, y - 1)
        if y + 1 < h:
            push_if_bg(x, y + 1)

    alpha = Image.new("L", (w, h), 255)
    apx = alpha.load()
    for y in range(h):
        row = y * w
        for x in range(w):
            if visited[row + x]:
                apx[x, y] = 0
    return alpha


def shift_hue_rgba(img_rgba: Image.Image, deg: float) -> Image.Image:
    out = img_rgba.copy()
    px = out.load()
    w, h = out.size
    shift = (deg % 360.0) / 360.0
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a < 110:
                continue
            maxc, minc = max(r, g, b), min(r, g, b)
            sat_raw = maxc - minc
            if sat_raw < 32:
                continue
            hh, s, v = colorsys.rgb_to_hsv(r / 255.0, g / 255.0, b / 255.0)
            hh = (hh + shift) % 1.0
            nr, ng, nb = colorsys.hsv_to_rgb(hh, min(1.0, s * 1.05), v)
            px[x, y] = (int(nr * 255), int(ng * 255), int(nb * 255), a)
    return out


_cutout_cache: dict[tuple, Image.Image] = {}


def extract_clean_cutout(prefix: str, target_h: int, flip_x: bool = False, hue_shift: float = 0.0) -> Image.Image:
    key = (prefix, target_h, flip_x, hue_shift)
    if key in _cutout_cache:
        return _cutout_cache[key]

    src = find_source(prefix)
    img = Image.open(src).convert("RGBA")
    img = img.resize((420, 420), Image.Resampling.LANCZOS)
    alpha = flood_fill_bg_mask(img)
    # Trim tightly to foreground bbox before resizing so scale is predictable
    bbox = alpha.getbbox()
    if bbox:
        pad = 4
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(img.width, bbox[2] + pad)
        y1 = min(img.height, bbox[3] + pad)
        img = img.crop((x0, y0, x1, y1))
        alpha = alpha.crop((x0, y0, x1, y1))

    # Gentle 0.8px feather for smooth natural watercolor blending (no white halo)
    alpha = alpha.filter(ImageFilter.GaussianBlur(radius=0.8))
    img.putalpha(alpha)

    if hue_shift:
        img = shift_hue_rgba(img, hue_shift)
    if flip_x:
        img = img.transpose(Image.Transpose.FLIP_LEFT_RIGHT)

    ratio = target_h / float(img.height)
    new_w = max(1, int(round(img.width * ratio)))
    img = img.resize((new_w, target_h), Image.Resampling.LANCZOS)
    _cutout_cache[key] = img
    return img


def load_base_scene(prefix: str, trim_pct: float = 0.0) -> Image.Image:
    src = find_source(prefix)
    img = Image.open(src).convert("RGB")
    if trim_pct > 0:
        iw, ih = img.size
        mx = int(iw * trim_pct)
        my = int(ih * trim_pct)
        img = img.crop((mx, my, iw - mx, ih - my))
    # Center-crop to exact 4:3
    iw, ih = img.size
    target_ratio = W / float(H)
    cur_ratio = iw / float(ih)
    if cur_ratio > target_ratio:
        nw = int(ih * target_ratio)
        left = (iw - nw) // 2
        img = img.crop((left, 0, left + nw, ih))
    elif cur_ratio < target_ratio:
        nh = int(iw / target_ratio)
        top = (ih - nh) // 2
        img = img.crop((0, top, iw, top + nh))
    return img.resize((W, H), Image.Resampling.LANCZOS).convert("RGBA")


def paste_prop(canvas: Image.Image, prefix: str, cx_pct: float, cy_pct: float, target_h: int,
               flip_x: bool = False, hue_shift: float = 0.0, shadow: bool = True) -> None:
    cutout = extract_clean_cutout(prefix, target_h, flip_x=flip_x, hue_shift=hue_shift)
    cx = int(round(W * cx_pct / 100.0))
    cy = int(round(H * cy_pct / 100.0))
    px = cx - cutout.width // 2
    py = cy - cutout.height // 2

    if shadow:
        sh_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(sh_layer)
        sw = int(cutout.width * 0.72)
        sh = max(10, int(cutout.height * 0.17))
        sx0 = cx - sw // 2
        sy0 = cy + cutout.height // 2 - int(sh * 0.75)
        d.ellipse((sx0, sy0, sx0 + sw, sy0 + sh), fill=(68, 50, 32, 62))
        sh_layer = sh_layer.filter(ImageFilter.GaussianBlur(radius=4.5))
        canvas.alpha_composite(sh_layer)

    canvas.alpha_composite(cutout, dest=(px, py))


def verify_hotspots(pair_id: str, img_a: Image.Image, img_b: Image.Image, hotspots: list[dict]) -> None:
    # Compare raw RGB in-memory BEFORE lossy WebP compression so diff check is exact!
    diff = ImageChops.difference(img_a.convert("RGB"), img_b.convert("RGB")).convert("L")
    px = diff.load()
    stray = 0
    hits = [0] * len(hotspots)
    circles = [
        (h["x"] * W / 100.0, h["y"] * H / 100.0, (h["r"] + 1.5) * W / 100.0)
        for h in hotspots
    ]
    # Sample every 2px for speed while catching any real stray change
    for y in range(0, H, 2):
        for x in range(0, W, 2):
            val = px[x, y]
            if val <= 8:
                continue
            inside_any = False
            for idx, (hx, hy, hr) in enumerate(circles):
                if math.hypot(x - hx, y - hy) <= hr:
                    hits[idx] += 1
                    inside_any = True
            if not inside_any:
                stray += 1

    if stray > 0:
        raise AssertionError(f"{pair_id}: {stray} changed pixels fall OUTSIDE declared hotspot circles!")
    for idx, cnt in enumerate(hits):
        if cnt < 40:
            raise AssertionError(f"{pair_id}: hotspot {hotspots[idx]['id']} has too few diff pixels ({cnt})")
    print(f"  [OK] {pair_id}: 0 stray pixels, hotspot hits={hits}")


# Scene specs: keep coordinates matching src/data/spotDiffItems.js 1-to-1!
PUZZLES = [
    {
        "id": "sd_picnic",
        "base": ("st_scene_picnic_park", 0.0),
        "shared": [
            ("st_obj_milk", 80, 58, 70, False, 0.0),
        ],
        "a_only": [
            ("st_obj_cake", 55, 76, 86, False, 0.0),
            ("st_animal_dog", 26, 63, 128, False, 0.0),
            ("st_obj_ball", 15, 84, 68, False, 0.0),
        ],
        "b_only": [
            ("st_animal_cat", 26, 63, 128, False, 0.0),
            ("st_obj_ball", 15, 84, 68, False, 155.0),
        ],
        "hotspots": [
            {"id": "d1", "x": 55, "y": 76, "r": 9},
            {"id": "d2", "x": 26, "y": 63, "r": 11},
            {"id": "d3", "x": 15, "y": 84, "r": 8},
        ],
    },
    {
        "id": "sd_playroom",
        "base": ("st_scene_playroom", 0.0),
        "shared": [
            ("st_obj_teddy", 24, 71, 90, False, 0.0),
        ],
        "a_only": [
            ("st_obj_apple", 68, 41, 68, False, 0.0),
            ("st_obj_storybook", 21, 28, 78, False, 0.0),
            ("st_animal_rabbit", 72, 79, 124, False, 0.0),
        ],
        "b_only": [
            ("st_obj_banana", 68, 41, 74, False, 0.0),
            ("st_animal_panda", 72, 79, 122, False, 0.0),
        ],
        "hotspots": [
            {"id": "d1", "x": 68, "y": 41, "r": 9},
            {"id": "d2", "x": 21, "y": 28, "r": 9},
            {"id": "d3", "x": 72, "y": 79, "r": 11},
        ],
    },
    {
        "id": "sd_teahouse",
        "base": ("st_scene_teahouse", 0.0),
        "shared": [],
        "a_only": [
            ("st_animal_cat", 27, 80, 122, False, 0.0),
            ("st_obj_milk", 66, 72, 68, False, 0.0),
            ("st_obj_umbrella", 88, 76, 114, False, 0.0),
            ("st_animal_panda", 52, 58, 102, False, 0.0),
        ],
        "b_only": [
            ("st_animal_duck", 27, 80, 118, False, 0.0),
            ("st_obj_orange", 66, 72, 66, False, 0.0),
            ("st_animal_panda", 52, 58, 102, True, 0.0),
        ],
        "hotspots": [
            {"id": "d1", "x": 27, "y": 80, "r": 11},
            {"id": "d2", "x": 66, "y": 72, "r": 9},
            {"id": "d3", "x": 88, "y": 76, "r": 10},
            {"id": "d4", "x": 52, "y": 58, "r": 10},
        ],
    },
    {
        "id": "sd_beach",
        "base": ("st_scene_beach", 0.0),
        "shared": [],
        "a_only": [
            ("st_animal_monkey", 24, 66, 124, False, 0.0),
            ("st_obj_strawberry", 36, 83, 56, False, 0.0),
            ("st_obj_ball", 72, 86, 74, False, 0.0),
            ("st_obj_water", 54, 74, 68, False, 0.0),
        ],
        "b_only": [
            ("st_animal_penguin", 24, 66, 120, False, 0.0),
            ("st_obj_strawberry", 33, 83, 56, False, 0.0),
            ("st_obj_strawberry", 39.5, 83, 56, False, 0.0),
            ("st_obj_towel", 54, 74, 74, False, 0.0),
        ],
        "hotspots": [
            {"id": "d1", "x": 24, "y": 66, "r": 11},
            {"id": "d2", "x": 36.2, "y": 83, "r": 10},
            {"id": "d3", "x": 72, "y": 86, "r": 9},
            {"id": "d4", "x": 54, "y": 74, "r": 9},
        ],
    },
    {
        "id": "sd_kindergarten",
        "base": ("st_scene_kindergarten", 0.0),
        "shared": [],
        "a_only": [
            ("st_animal_duck", 49, 71, 118, False, 0.0),
            ("st_obj_cart", 84, 85, 92, False, 0.0),
            ("st_obj_umbrella", 17, 82, 102, False, 0.0),
            ("st_obj_storybook", 33, 86, 70, False, 0.0),
            ("st_obj_candy", 68, 86, 50, False, 0.0),
        ],
        "b_only": [
            ("st_animal_rabbit", 49, 71, 124, False, 0.0),
            ("st_obj_umbrella", 17, 82, 102, False, 165.0),
            ("st_obj_sketchbook", 33, 86, 70, False, 0.0),
            ("st_obj_candy", 65.2, 86, 48, False, 0.0),
            ("st_obj_candy", 71.2, 86, 48, False, 0.0),
        ],
        "hotspots": [
            {"id": "d1", "x": 49, "y": 71, "r": 11},
            {"id": "d2", "x": 84, "y": 85, "r": 10},
            {"id": "d3", "x": 17, "y": 82, "r": 10},
            {"id": "d4", "x": 33, "y": 86, "r": 9},
            {"id": "d5", "x": 68.2, "y": 86, "r": 9},
        ],
    },
    {
        "id": "sd_park",
        "base": ("st_scene_park", 0.0),
        "shared": [],
        "a_only": [
            ("st_animal_elephant", 27, 68, 134, False, 0.0),
            ("st_obj_bread", 48, 84, 68, False, 0.0),
            ("st_obj_teddy", 85, 80, 96, False, 0.0),
            ("st_obj_apple", 54, 63, 56, False, 0.0),
            ("st_animal_dog", 42, 50, 104, False, 0.0),
        ],
        "b_only": [
            ("st_animal_elephant", 27, 68, 134, True, 0.0),
            ("st_obj_carrot", 48, 84, 72, False, 0.0),
            ("st_obj_apple", 51, 63, 56, False, 0.0),
            ("st_obj_apple", 57, 63, 56, False, 0.0),
            ("st_animal_monkey", 42, 50, 106, False, 0.0),
        ],
        "hotspots": [
            {"id": "d1", "x": 27, "y": 68, "r": 12},
            {"id": "d2", "x": 48, "y": 84, "r": 9},
            {"id": "d3", "x": 85, "y": 80, "r": 10},
            {"id": "d4", "x": 54, "y": 63, "r": 9},
            {"id": "d5", "x": 42, "y": 50, "r": 10},
        ],
    },
    {
        "id": "sd_kitchen",
        "base": ("st_scene_kitchen", 0.0),
        "shared": [
            ("st_obj_milk", 63, 62, 68, False, 0.0),
        ],
        "a_only": [
            ("st_obj_cake", 47, 68, 86, False, 0.0),
            ("st_animal_cat", 20, 82, 128, False, 0.0),
            ("st_obj_apple", 22, 42, 64, False, 0.0),
        ],
        "b_only": [
            ("st_animal_dog", 20, 82, 130, False, 0.0),
            ("st_obj_banana", 22, 42, 70, False, 0.0),
        ],
        "hotspots": [
            {"id": "d1", "x": 47, "y": 68, "r": 9},
            {"id": "d2", "x": 20, "y": 82, "r": 11},
            {"id": "d3", "x": 22, "y": 42, "r": 9},
        ],
    },
    {
        "id": "sd_market",
        "base": ("st_scene_market", 0.0),
        "shared": [],
        "a_only": [
            ("st_animal_rabbit", 44, 79, 130, False, 0.0),
            ("st_obj_orange", 58, 84, 58, False, 0.0),
            ("st_obj_umbrella", 80, 74, 112, False, 0.0),
            ("st_obj_cart", 20, 84, 96, False, 0.0),
        ],
        "b_only": [
            ("st_animal_monkey", 44, 79, 130, False, 0.0),
            ("st_obj_orange", 55, 84, 56, False, 0.0),
            ("st_obj_orange", 61.5, 84, 56, False, 0.0),
            ("st_obj_umbrella", 80, 74, 112, False, 165.0),
        ],
        "hotspots": [
            {"id": "d1", "x": 44, "y": 79, "r": 11},
            {"id": "d2", "x": 58.2, "y": 84, "r": 10},
            {"id": "d3", "x": 80, "y": 74, "r": 10},
            {"id": "d4", "x": 20, "y": 84, "r": 10},
        ],
    },
    {
        "id": "sd_mtr",
        "base": ("st_scene_mtr", 0.0),
        "shared": [],
        "a_only": [
            ("st_animal_duck", 29, 77, 126, False, 0.0),
            ("st_obj_storybook", 76, 66, 74, False, 0.0),
            ("st_animal_panda", 60, 75, 118, False, 0.0),
            ("st_obj_milk", 44, 86, 68, False, 0.0),
        ],
        "b_only": [
            ("st_animal_penguin", 29, 77, 124, False, 0.0),
            ("st_obj_sketchbook", 76, 66, 74, False, 0.0),
            ("st_animal_panda", 60, 75, 118, True, 0.0),
        ],
        "hotspots": [
            {"id": "d1", "x": 29, "y": 77, "r": 11},
            {"id": "d2", "x": 76, "y": 66, "r": 9},
            {"id": "d3", "x": 60, "y": 75, "r": 11},
            {"id": "d4", "x": 44, "y": 86, "r": 9},
        ],
    },
    {
        "id": "sd_clinic",
        "base": ("st_scene_clinic", 0.0),
        "shared": [],
        "a_only": [
            ("st_animal_dog", 22, 81, 130, False, 0.0),
            ("st_obj_teddy", 39, 44, 84, False, 0.0),
            ("st_obj_candy", 53, 84, 52, False, 0.0),
            ("st_obj_ball", 81, 83, 72, False, 0.0),
            ("st_animal_elephant", 64, 71, 132, False, 0.0),
        ],
        "b_only": [
            ("st_animal_cat", 22, 81, 128, False, 0.0),
            ("st_obj_candy", 50, 84, 50, False, 0.0),
            ("st_obj_candy", 56.2, 84, 50, False, 0.0),
            ("st_obj_ball", 81, 83, 72, False, 155.0),
            ("st_animal_elephant", 64, 71, 132, True, 0.0),
        ],
        "hotspots": [
            {"id": "d1", "x": 22, "y": 81, "r": 11},
            {"id": "d2", "x": 39, "y": 44, "r": 9},
            {"id": "d3", "x": 53.1, "y": 84, "r": 9},
            {"id": "d4", "x": 81, "y": 83, "r": 9},
            {"id": "d5", "x": 64, "y": 71, "r": 12},
        ],
    },
]


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    total = 0
    for pz in PUZZLES:
        base_prefix, trim = pz["base"]
        base = load_base_scene(base_prefix, trim_pct=trim)
        for pref, cx, cy, h, fx, hs in pz["shared"]:
            paste_prop(base, pref, cx, cy, h, flip_x=fx, hue_shift=hs)

        img_a = base.copy()
        img_b = base.copy()

        for pref, cx, cy, h, fx, hs in pz["a_only"]:
            paste_prop(img_a, pref, cx, cy, h, flip_x=fx, hue_shift=hs)
        for pref, cx, cy, h, fx, hs in pz["b_only"]:
            paste_prop(img_b, pref, cx, cy, h, flip_x=fx, hue_shift=hs)

        verify_hotspots(pz["id"], img_a, img_b, pz["hotspots"])

        out_a = os.path.join(OUT_DIR, f"{pz['id']}_a.webp")
        out_b = os.path.join(OUT_DIR, f"{pz['id']}_b.webp")
        img_a.convert("RGB").save(out_a, "WEBP", quality=86, method=6)
        img_b.convert("RGB").save(out_b, "WEBP", quality=86, method=6)
        sa, sb = os.path.getsize(out_a), os.path.getsize(out_b)
        total += sa + sb
        print(f"  saved {pz['id']}_a.webp ({sa/1024:.1f}KB), _b.webp ({sb/1024:.1f}KB)")

    print(f"\nDONE: {len(PUZZLES)*2} Spot-the-Difference WebP files ({W}x{H}), total {total/(1024*1024):.2f} MB")


if __name__ == "__main__":
    main()
