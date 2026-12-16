#!/usr/bin/env python3
"""
Turn a team photo into the site's stylised portrait for the About page.

    python3 scripts/stylise-portrait.py data/team-photos/jane.jpg jane-doe
    python3 scripts/stylise-portrait.py photo.jpg jane-doe --focus 0.5,0.3

Writes public/team/<slug>.webp: a square crop, toned from navy through teal
to near-white in the site's colours. The page shows it as a circle. Photo
metadata (camera, GPS) is not copied. Keep originals in data/team-photos/,
which git ignores.

--focus x,y  the point to centre on, as fractions of width and height.
             The default, 0.5,0.38, suits a head-and-shoulders photo.
"""

import argparse
from pathlib import Path

from PIL import Image, ImageOps, ImageFilter

SIZE = 600
# Shadows, midtones, highlights: ink, accent and a pale tint of band.
STOPS = [(0.0, (15, 39, 66)), (0.55, (15, 118, 110)), (1.0, (242, 247, 248))]


def gradient_lut():
    lut = []
    for i in range(256):
        t = i / 255
        for (t0, c0), (t1, c1) in zip(STOPS, STOPS[1:]):
            if t <= t1:
                f = (t - t0) / (t1 - t0)
                lut.append(tuple(round(a + (b - a) * f) for a, b in zip(c0, c1)))
                break
    return lut


def square_crop(img, fx, fy):
    w, h = img.size
    side = min(w, h)
    left = min(max(round(fx * w - side / 2), 0), w - side)
    top = min(max(round(fy * h - side / 2), 0), h - side)
    return img.crop((left, top, left + side, top + side))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('photo')
    ap.add_argument('slug', help='file name, for example jane-doe')
    ap.add_argument('--focus', default='0.5,0.38')
    ap.add_argument('--out', default=str(Path(__file__).resolve().parent.parent / 'public' / 'team'))
    args = ap.parse_args()

    fx, fy = (float(v) for v in args.focus.split(','))
    img = ImageOps.exif_transpose(Image.open(args.photo)).convert('RGB')
    img = square_crop(img, fx, fy).resize((SIZE, SIZE), Image.LANCZOS)

    grey = ImageOps.autocontrast(ImageOps.grayscale(img), cutoff=1)
    grey = grey.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    lut = gradient_lut()
    toned = Image.merge('RGB', [grey.point([c[i] for c in lut]) for i in range(3)])

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    dest = out / f'{args.slug}.webp'
    toned.save(dest, 'WEBP', quality=86, method=6)
    print(f'{dest}  ->  photo: "/team/{args.slug}.webp"')


if __name__ == '__main__':
    main()
