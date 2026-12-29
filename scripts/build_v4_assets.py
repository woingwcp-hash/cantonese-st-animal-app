#!/usr/bin/env python3
"""
Convert 8 Social Pragmatics illustrations (720x540 WebP) and 4 new Hong Kong
empty base backgrounds (720x540 WebP) for 《粵語動物說話樂園》 v4.0.
"""
import os
import re
from PIL import Image

ART_DIR = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/ac261a1a-071e-45c6-a443-8617029bcbb9"
SOCIAL_OUT = "/home/antigravity/cantonese-st-animal-app/public/assets/images/social"
SCENES_OUT = "/home/antigravity/cantonese-st-animal-app/public/assets/images/scenes"

W, H = 720, 540

SOCIAL_MAP = [
    ("st_social_fall_park", "fall_park"),
    ("st_social_share_slide", "share_slide"),
    ("st_social_drop_blocks", "drop_blocks"),
    ("st_social_join_play", "join_play"),
    ("st_social_loud_library", "loud_library"),
    ("st_social_borrow_crayon", "borrow_crayon"),
    ("st_social_angry_snatch", "angry_snatch"),
    ("st_social_help_grandma", "help_grandma"),
]

SCENE_MAP = [
    ("st_scene_market", "market"),
    ("st_scene_mtr", "mtr"),
    ("st_scene_clinic", "clinic"),
    ("st_scene_kitchen", "kitchen"),
]

def find_latest(prefix: str) -> str:
    pat = re.compile(rf"^{re.escape(prefix)}_\d+\.(jpg|png)$")
    matches = sorted(
        os.path.join(ART_DIR, f) for f in os.listdir(ART_DIR) if pat.match(f)
    )
    if not matches:
        raise FileNotFoundError(f"Missing {prefix}")
    return matches[-1]

def save_43_webp(src: str, dst: str, quality: int = 84) -> int:
    img = Image.open(src).convert("RGB")
    iw, ih = img.size
    tr = W / float(H)
    cr = iw / float(ih)
    if cr > tr:
        nw = int(ih * tr)
        left = (iw - nw) // 2
        img = img.crop((left, 0, left + nw, ih))
    elif cr < tr:
        nh = int(iw / tr)
        top = (ih - nh) // 2
        img = img.crop((0, top, iw, top + nh))
    img = img.resize((W, H), Image.Resampling.LANCZOS)
    img.save(dst, "WEBP", quality=quality, method=6)
    return os.path.getsize(dst)

def main():
    os.makedirs(SOCIAL_OUT, exist_ok=True)
    os.makedirs(SCENES_OUT, exist_ok=True)
    tot = 0
    for pref, slug in SOCIAL_MAP:
        sz = save_43_webp(find_latest(pref), os.path.join(SOCIAL_OUT, f"{slug}.webp"))
        tot += sz
        print(f"  [OK] social/{slug}.webp ({sz/1024:.1f} KB)")
    for pref, slug in SCENE_MAP:
        sz = save_43_webp(find_latest(pref), os.path.join(SCENES_OUT, f"{slug}.webp"))
        tot += sz
        print(f"  [OK] scenes/{slug}.webp ({sz/1024:.1f} KB)")
    print(f"DONE: 12 v4.0 WebPs, total {tot/(1024*1024):.2f} MB")

if __name__ == "__main__":
    main()
