"""Add the Travel With Tivanka logo watermark to new gallery photos.

Usage (needs Python 3 + Pillow:  pip install pillow):
    python add-watermark.py my-photo.jpg another.jpg
Each photo is resized to max 1600px, watermarked, and saved as
gallery/<name>.jpg plus a small copy in gallery/thumbs/<name>.jpg.
Then add one line for it to the `gallery` list in data.js.
"""
import os, sys
from PIL import Image, ImageOps, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
LOGO = Image.open(os.path.join(HERE, "logo-watermark.png")).convert("RGBA")   # black version


def tinted(mark, rgb):
    """same logo shape in another colour (keeps its transparency)"""
    out = Image.new("RGBA", mark.size, rgb + (0,))
    out.putalpha(mark.split()[3])
    return out


def watermark(im):
    """Puts the logo bottom-right. Black on light photos, white (with a soft
    shadow) on dark photos — whichever stands out more on that spot."""
    w, h = im.size
    ww = max(150, int(min(w, h * 1.2) * 0.24))
    shape = LOGO.resize((ww, int(LOGO.height * ww / LOGO.width)), Image.LANCZOS)
    shape.putalpha(shape.split()[3].point(lambda v: int(v * 0.9)))
    m = int(min(w, h) * 0.035)
    x, y = w - shape.width - m, h - shape.height - m
    # brightness of the photo right under the logo, weighted by the logo's shape
    spot = im.convert("L").crop((x, y, x + shape.width, y + shape.height))
    alpha = shape.split()[3].filter(ImageFilter.MaxFilter(9))
    a_px, s_px = list(alpha.getdata()), list(spot.getdata())
    tot = sum(a_px) or 1
    lum = sum(av * sv for av, sv in zip(a_px, s_px)) / tot
    # how much of the logo would get lost: dark spots hide black, bright spots hide white
    lost_black = sum(av for av, sv in zip(a_px, s_px) if sv < 75) / tot
    lost_white = sum(av for av, sv in zip(a_px, s_px) if sv > 185) / tot * 0.8   # white has a shadow
    use_black = lost_black < lost_white if abs(lost_black - lost_white) > .02 else lum >= 118
    base = im.convert("RGBA")
    if use_black:
        base.alpha_composite(tinted(shape, (0, 0, 0)), (x, y))
    else:
        mark = tinted(shape, (255, 255, 255))
        shadow = tinted(shape, (0, 0, 0))
        shadow.putalpha(shape.split()[3].point(lambda v: int(v * 0.6)).filter(ImageFilter.GaussianBlur(max(2, ww // 60))))
        base.alpha_composite(shadow, (x + 2, y + 3))
        base.alpha_composite(mark, (x, y))
    watermark.last = ("black" if use_black else "white", round(lum), round(lost_black, 2), round(lost_white, 2))
    return base.convert("RGB")

for path in sys.argv[1:]:
    name = os.path.splitext(os.path.basename(path))[0].replace(" ", "-").lower()
    im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    im.thumbnail((1600, 1600))
    out = watermark(im)
    out.save(os.path.join(HERE, "gallery", name + ".jpg"), quality=82, optimize=True, progressive=True)
    thumb = out.copy(); thumb.thumbnail((720, 720))
    thumb.save(os.path.join(HERE, "gallery", "thumbs", name + ".jpg"), quality=80, optimize=True, progressive=True)
    print("saved gallery/%s.jpg  ->  add: { src: \"gallery/%s.jpg\", thumb: \"gallery/thumbs/%s.jpg\", cat: \"tours\", caption: \"...\" }," % (name, name, name))
