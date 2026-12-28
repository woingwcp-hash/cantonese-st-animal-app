#!/usr/bin/env python3
"""
Process generated Japanese picture-book cartoon illustrations into
optimized WebP assets for 《粵語動物說話樂園》:
- animals (8) & objects (15): 360x360 WebP with edge-connected BFS background
  removal + 5px white die-cut sticker outline (with safety fallback).
- verbs (7): 320x320 WebP.
- scenes (7) & sequencing (16): 520x390 (4:3) WebP (with gentle border crop for
  st_scene_house to remove its watercolor paper edge).
- PWA icons (192x192, 512x512, 180x180 apple-touch-icon).
"""
import glob
import os
import re
from collections import deque
from PIL import Image, ImageDraw, ImageFilter

ART_DIR = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/ac261a1a-071e-45c6-a443-8617029bcbb9"
OUT_ROOT = "/home/antigravity/cantonese-st-animal-app/public/assets/images"

ANIMALS = ["cat", "dog", "rabbit", "panda", "elephant", "monkey", "duck", "penguin"]
OBJECTS = [
    "fish", "carrot", "banana", "towel", "apple", "orange", "ball", "bread",
    "storybook", "sketchbook", "milk", "water", "strawberry", "candy", "bamboo",
    "bubbles", "candle", "cart", "teddy", "umbrella", "cake"
]
VERBS = [
    "eat", "drink", "sleep", "bath", "read", "kick", "draw",
    "slide", "swim", "sand", "buy_fruit", "eat_noodles",
    "blow", "cut", "wipe", "open", "push", "jump", "hug"
]
SCENES = [
    "grass", "park", "house", "tree", "box", "table", "bathtub",
    "pool", "beach", "library", "supermarket", "restaurant",
    "playroom", "picnic_park", "kindergarten", "teahouse"
]
SEQ_STORIES_4 = ["bath", "carrot", "banana", "bedtime", "washhands", "icecream"]
SEQ_STORIES_5 = ["shoes", "dimsum", "rainy"]
SEQ_TRIM = {
    "shoes_1": 0.06,
    "shoes_2": 0.06,
    "shoes_3": 0.06,
    "shoes_4": 0.06,
    "rainy_2": 0.055,
}
STORY4 = [
    "morning_rabbit_shoes",
    "morning_cat_dimsum",
    "afternoon_dog_bubbles",
    "afternoon_monkey_sand",
    "afterschool_duck_read",
    "afterschool_cat_kick",
    "rainy_panda_draw",
    "night_dog_bath",
    "birthday_elephant_cake",
]
STORY4_TRIM = {
    "morning_rabbit_shoes": 0.085,
}
ICONS = [
    ("when_morning", "st_when_morning", 0.08),
    ("when_night", "st_when_night", 0.095),
    ("when_afternoon", "st_when_afternoon", 0.08),
    ("when_afterschool", "st_when_afterschool", 0.08),
    ("when_rainy", "st_when_rainy", 0.0),
    ("when_birthday", "st_when_birthday", 0.0),
    ("desc_happy", "st_desc_happy", 0.0),
    ("desc_sad", "st_desc_sad", 0.0),
    ("desc_angry", "st_desc_angry", 0.0),
    ("desc_scared", "st_desc_scared", 0.0),
    ("desc_dirty", "st_desc_dirty", 0.0),
    ("desc_clean", "st_desc_clean", 0.0),
    ("clue_toothache", "st_clue_toothache", 0.0),
    ("clue_fire", "st_clue_fire", 0.0),
    ("clue_hungry", "st_clue_hungry", 0.0),
    ("clue_swim_ring", "st_clue_swim_ring", 0.0),
    ("helper_dentist", "st_helper_dentist", 0.0),
    ("helper_firefighter", "st_helper_firefighter", 0.0),
    ("helper_driver", "st_helper_driver", 0.0),
    ("helper_chef", "st_helper_chef", 0.0),
]
ACTIONS = [
    "dog_eat_bread", "cat_eat_fish", "panda_eat_bamboo", "dog_drink_water",
    "elephant_kick_ball", "duck_read_storybook", "penguin_drink_milk",
    "cat_kick_ball", "rabbit_draw_sketchbook", "monkey_eat_apple",
    "cat_sleep", "penguin_sleep",
    "go_park_slide", "go_pool_swim", "go_beach_sand",
    "go_library_read", "go_supermarket_buy", "go_restaurant_eat",
    "spvo_elephant_park_kick", "spvo_cat_house_eat", "spvo_rabbit_tree_eat",
    "spvo_monkey_park_eat", "spvo_duck_house_read", "spvo_penguin_tree_drink",
    "spvo_rabbit_house_draw", "duck_bath", "rabbit_read_storybook",
    "monkey_draw_sketchbook",
    "dog_blow_bubbles", "rabbit_blow_candle", "panda_cut_apple",
    "cat_wipe_table", "rabbit_open_box", "elephant_push_cart",
    "rabbit_jump", "panda_hug_bear", "desc_cat_scared",
    "desc_panda_angry", "when_rainy_duck_umbrella"
]


def find_source(prefix: str) -> str:
    pattern = re.compile(rf"^{re.escape(prefix)}_\d+\.(jpg|png)$")
    matches = sorted(
        os.path.join(ART_DIR, f)
        for f in os.listdir(ART_DIR)
        if pattern.match(f)
    )
    if not matches:
        raise FileNotFoundError(f"Missing generated source for {prefix}")
    return matches[-1]


def is_bg_pixel(r: int, g: int, b: int) -> bool:
    return r > 234 and g > 234 and b > 234 and (max(r, g, b) - min(r, g, b)) < 24


def flood_fill_bg_mask(img_rgba: Image.Image) -> tuple[Image.Image, float]:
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

    removed = sum(visited)
    frac_removed = removed / float(w * h)

    alpha = Image.new("L", (w, h), 255)
    apx = alpha.load()
    for y in range(h):
        row = y * w
        for x in range(w):
            if visited[row + x]:
                apx[x, y] = 0

    return alpha, frac_removed


def make_diecut_sticker(src_path: str, out_path: str, size: int = 360) -> str:
    img = Image.open(src_path).convert("RGBA")
    # Downscale first for fast crisp flood-fill (512x512 working resolution)
    img = img.resize((512, 512), Image.Resampling.LANCZOS)
    fg_alpha, frac_removed = flood_fill_bg_mask(img)

    mode = "diecut"
    if frac_removed > 0.97 or frac_removed < 0.08:
        # Safety fallback: clean pastel rounded medallion badge with white frame
        mode = f"fallback({frac_removed:.2f})"
        canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        mask = Image.new("L", (size, size), 0)
        draw = ImageDraw.Draw(mask)
        draw.ellipse((14, 14, size - 14, size - 14), fill=255)
        frame = ImageDraw.Draw(canvas)
        frame.ellipse((6, 6, size - 6, size - 6), fill=(255, 255, 255, 255))
        small = img.resize((size - 28, size - 28), Image.Resampling.LANCZOS)
        inner_mask = Image.new("L", (size - 28, size - 28), 0)
        ImageDraw.Draw(inner_mask).ellipse((0, 0, size - 28, size - 28), fill=255)
        canvas.paste(small, (14, 14), inner_mask)
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        canvas.save(out_path, "WEBP", quality=84, method=6)
        return mode

    # Remove tiny edge halo via subtle 1px alpha smoothing
    fg_alpha_soft = fg_alpha.filter(ImageFilter.GaussianBlur(0.8))

    # Build crisp white die-cut sticker border (dilate foreground alpha by ~6px at 512 -> ~4.2px at 360)
    border_mask = fg_alpha.filter(ImageFilter.MaxFilter(15))
    # Remove any isolated 1px speckles from border
    border_mask = border_mask.filter(ImageFilter.GaussianBlur(0.9))
    border_mask = border_mask.point(lambda v: 255 if v > 110 else 0)

    # Crop tightly around border bbox with comfortable padding
    bbox = border_mask.getbbox()
    if bbox:
        pad = 12
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(512, bbox[2] + pad)
        y1 = min(512, bbox[3] + pad)
        bw, bh = x1 - x0, y1 - y0
        side = max(bw, bh)
        cx, cy = (x0 + x1) / 2.0, (y0 + y1) / 2.0
        sx0 = max(0, int(cx - side / 2))
        sy0 = max(0, int(cy - side / 2))
        sx1 = min(512, sx0 + side)
        sy1 = min(512, sy0 + side)
        # Re-center cleanly if clipped
        if sx1 - sx0 < side:
            sx0 = max(0, sx1 - side)
        if sy1 - sy0 < side:
            sy0 = max(0, sy1 - side)
        # Create square composite
        comp = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
        white_layer = Image.new("RGBA", (512, 512), (255, 255, 255, 255))
        comp.paste(white_layer, (0, 0), border_mask)
        fg = img.copy()
        fg.putalpha(fg_alpha_soft)
        comp = Image.alpha_composite(comp, fg)

        sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        crop = comp.crop((x0, y0, x1, y1))
        sq.paste(crop, ((side - crop.width) // 2, (side - crop.height) // 2))
        out_img = sq.resize((size, size), Image.Resampling.LANCZOS)
    else:
        out_img = img.resize((size, size), Image.Resampling.LANCZOS)

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    out_img.save(out_path, "WEBP", quality=84, method=6)
    return f"{mode}(rm={frac_removed:.2f})"


def process_square(src_path: str, out_path: str, size: int = 320, trim_pct: float = 0.0):
    img = Image.open(src_path).convert("RGB")
    if trim_pct > 0:
        iw, ih = img.size
        tx = int(iw * trim_pct)
        ty = int(ih * trim_pct)
        img = img.crop((tx, ty, iw - tx, ih - ty))
    img = img.resize((size, size), Image.Resampling.LANCZOS)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    img.save(out_path, "WEBP", quality=84, method=6)


def process_landscape(src_path: str, out_path: str, w: int = 520, h: int = 390, trim_pct: float = 0.0):
    img = Image.open(src_path).convert("RGB")
    iw, ih = img.size
    if trim_pct > 0:
        tx = int(iw * trim_pct)
        ty = int(ih * trim_pct)
        img = img.crop((tx, ty, iw - tx, ih - ty))
        iw, ih = img.size
    # Center-crop to exact 4:3 aspect ratio
    target_ratio = w / float(h)
    cur_ratio = iw / float(ih)
    if cur_ratio > target_ratio:
        new_w = int(ih * target_ratio)
        left = (iw - new_w) // 2
        img = img.crop((left, 0, left + new_w, ih))
    elif cur_ratio < target_ratio:
        new_h = int(iw / target_ratio)
        top = (ih - new_h) // 2
        img = img.crop((0, top, iw, top + new_h))
    img = img.resize((w, h), Image.Resampling.LANCZOS)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    img.save(out_path, "WEBP", quality=82, method=6)


def build_pwa_icons():
    cat_path = find_source("st_animal_cat")
    cat = Image.open(cat_path).convert("RGBA")
    cat = cat.resize((440, 440), Image.Resampling.LANCZOS)
    fg_alpha, _ = flood_fill_bg_mask(cat)
    cat.putalpha(fg_alpha)

    out_dir = "/home/antigravity/cantonese-st-animal-app/public/assets/icons"
    os.makedirs(out_dir, exist_ok=True)

    for fname, sz in [("icon-512.png", 512), ("icon-192.png", 192), ("apple-touch-icon.png", 180)]:
        bg = Image.new("RGBA", (sz, sz), (255, 243, 214, 255))
        draw = ImageDraw.Draw(bg)
        pad = int(sz * 0.04)
        draw.ellipse((pad, pad, sz - pad, sz - pad), fill=(255, 237, 213, 255), outline=(249, 115, 22, 255), width=max(4, sz // 40))
        scaled = cat.resize((int(sz * 0.84), int(sz * 0.84)), Image.Resampling.LANCZOS)
        off = (sz - scaled.width) // 2
        bg.paste(scaled, (off, off + int(sz * 0.02)), scaled)
        bg.convert("RGB").save(os.path.join(out_dir, fname), "PNG", optimize=True)


def main():
    total_bytes = 0
    count = 0

    for name in ANIMALS:
        src = find_source(f"st_animal_{name}")
        out = os.path.join(OUT_ROOT, "animals", f"{name}.webp")
        mode = make_diecut_sticker(src, out, 360)
        sz = os.path.getsize(out)
        total_bytes += sz
        count += 1
        print(f"animal/{name}.webp  {sz/1024:.1f}KB  {mode}")

    for name in OBJECTS:
        src = find_source(f"st_obj_{name}")
        out = os.path.join(OUT_ROOT, "objects", f"{name}.webp")
        mode = make_diecut_sticker(src, out, 360)
        sz = os.path.getsize(out)
        total_bytes += sz
        count += 1
        print(f"object/{name}.webp  {sz/1024:.1f}KB  {mode}")

    for name in VERBS:
        src = find_source(f"st_verb_{name}")
        out = os.path.join(OUT_ROOT, "verbs", f"{name}.webp")
        process_square(src, out, 320)
        sz = os.path.getsize(out)
        total_bytes += sz
        count += 1
        print(f"verb/{name}.webp  {sz/1024:.1f}KB")

    for name in SCENES:
        src = find_source(f"st_scene_{name}")
        out = os.path.join(OUT_ROOT, "scenes", f"{name}.webp")
        trim = 0.075 if name == "house" else 0.0
        process_landscape(src, out, 520, 390, trim_pct=trim)
        sz = os.path.getsize(out)
        total_bytes += sz
        count += 1
        print(f"scene/{name}.webp  {sz/1024:.1f}KB (trim={trim})")

    for story in SEQ_STORIES_4:
        for step in range(1, 5):
            key = f"{story}_{step}"
            src = find_source(f"st_seq_{key}")
            out = os.path.join(OUT_ROOT, "sequencing", f"{key}.webp")
            process_landscape(src, out, 520, 390, trim_pct=SEQ_TRIM.get(key, 0.0))
            sz = os.path.getsize(out)
            total_bytes += sz
            count += 1
            print(f"seq/{key}.webp  {sz/1024:.1f}KB")

    for story in SEQ_STORIES_5:
        for step in range(1, 6):
            key = f"{story}_{step}"
            src = find_source(f"st_seq_{key}")
            out = os.path.join(OUT_ROOT, "sequencing", f"{key}.webp")
            process_landscape(src, out, 520, 390, trim_pct=SEQ_TRIM.get(key, 0.0))
            sz = os.path.getsize(out)
            total_bytes += sz
            count += 1
            print(f"seq/{key}.webp  {sz/1024:.1f}KB")

    for out_name, src_prefix, trim in ICONS:
        src = find_source(src_prefix)
        out = os.path.join(OUT_ROOT, "icons", f"{out_name}.webp")
        process_square(src, out, 320, trim_pct=trim)
        sz = os.path.getsize(out)
        total_bytes += sz
        count += 1
        print(f"icon/{out_name}.webp  {sz/1024:.1f}KB (trim={trim})")

    for act in ACTIONS:
        src = find_source(f"st_act_{act}")
        out = os.path.join(OUT_ROOT, "actions", f"{act}.webp")
        process_landscape(src, out, 520, 390, trim_pct=0.0)
        sz = os.path.getsize(out)
        total_bytes += sz
        count += 1
        print(f"action/{act}.webp  {sz/1024:.1f}KB")

    for key in STORY4:
        src = find_source(f"st_s4_{key}")
        out = os.path.join(OUT_ROOT, "story4", f"{key}.webp")
        process_landscape(src, out, 520, 390, trim_pct=STORY4_TRIM.get(key, 0.0))
        sz = os.path.getsize(out)
        total_bytes += sz
        count += 1
        print(f"story4/{key}.webp  {sz/1024:.1f}KB")

    build_pwa_icons()
    print(f"\nDONE: {count} WebP assets, total {total_bytes / (1024*1024):.2f} MB + 3 PWA PNG icons")


if __name__ == "__main__":
    main()
