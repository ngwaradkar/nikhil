"""One-off: convert project screenshots in public/projects/full/*.png to WebP.

Writes full/<name>.webp (1920 wide) and cards/<name>.webp (top 1920x1200 crop at 960x600),
then prints "name width height" for each image so the data file can record dimensions.
"""
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "public" / "projects"
SKIP = {"vin_production_plan_fleet"}  # byte-identical duplicate of vin_production_plan_main


def main() -> int:
    full_dir, card_dir = ROOT / "full", ROOT / "cards"
    for png in sorted(full_dir.glob("*.png")):
        name = png.stem
        if name in SKIP:
            continue
        im = Image.open(png).convert("RGB")
        if im.width != 1920:
            im = im.resize((1920, round(im.height * 1920 / im.width)), Image.LANCZOS)
        im.save(full_dir / f"{name}.webp", "WEBP", quality=82, method=6)
        crop = im.crop((0, 0, 1920, min(1200, im.height)))
        if crop.height < 1200:
            pad = Image.new("RGB", (1920, 1200), crop.getpixel((0, crop.height - 1)))
            pad.paste(crop, (0, 0))
            crop = pad
        crop.resize((960, 600), Image.LANCZOS).save(card_dir / f"{name}.webp", "WEBP", quality=80, method=6)
        print(name, im.width, im.height)
    return 0


if __name__ == "__main__":
    sys.exit(main())
