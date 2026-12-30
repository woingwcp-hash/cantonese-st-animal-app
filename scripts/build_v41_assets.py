#!/usr/bin/env python3
"""
Process 6 new Hong Kong family portraits (360x360 RGBA die-cut WebP stickers)
and 2 new Give/Put verb illustrations (320x320 RGB WebP) for v4.1 Module 10.
"""
import os
import sys
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from process_assets import find_source, make_diecut_sticker

PEOPLE_OUT = "/home/antigravity/cantonese-st-animal-app/public/assets/images/people"
VERBS_OUT = "/home/antigravity/cantonese-st-animal-app/public/assets/images/verbs"

PEOPLE = ["dad", "mom", "brother", "sister", "grandpa", "grandma"]
VERBS = ["give", "put"]


def save_square_rgb_webp(src_path: str, dst_path: str, size: int = 320, quality: int = 84) -> int:
    img = Image.open(src_path).convert("RGB")
    iw, ih = img.size
    side = min(iw, ih)
    left = (iw - side) // 2
    top = (ih - side) // 2
    img = img.crop((left, top, left + side, top + side))
    img = img.resize((size, size), Image.Resampling.LANCZOS)
    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
    img.save(dst_path, "WEBP", quality=quality, method=6)
    return os.path.getsize(dst_path)


def main():
    os.makedirs(PEOPLE_OUT, exist_ok=True)
    os.makedirs(VERBS_OUT, exist_ok=True)

    for pid in PEOPLE:
        src = find_source(f"st_person_{pid}")
        dst = os.path.join(PEOPLE_OUT, f"{pid}.webp")
        mode = make_diecut_sticker(src, dst, size=360)
        kb = os.path.getsize(dst) / 1024.0
        print(f"  [OK] people/{pid}.webp ({mode}, {kb:.1f} KB)")

    for vid in VERBS:
        src = find_source(f"st_verb_{vid}")
        dst = os.path.join(VERBS_OUT, f"{vid}.webp")
        size_b = save_square_rgb_webp(src, dst, size=320)
        print(f"  [OK] verbs/{vid}.webp ({size_b / 1024.0:.1f} KB)")

    print("DONE: 6 family portraits + 2 Give/Put verb WebPs")


if __name__ == "__main__":
    main()
