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
LOGO = Image.open(os.path.join(HERE, "logo-watermark.png")).convert("RGBA")

def watermark(im):
    w, h = im.size
    ww = max(150, int(min(w, h * 1.2) * 0.24))
    mark = LOGO.resize((ww, int(LOGO.height * ww / LOGO.width)), Image.LANCZOS)
    mark.putalpha(mark.split()[3].point(lambda v: int(v * 0.9)))
    shadow = Image.new("RGBA", mark.size, (0, 0, 0, 0))
    shadow.putalpha(mark.split()[3].point(lambda v: int(v * 0.55)).filter(ImageFilter.GaussianBlur(max(2, ww // 60))))
    m = int(min(w, h) * 0.035)
    x, y = w - mark.width - m, h - mark.height - m
    base = im.convert("RGBA")
    base.alpha_composite(shadow, (x + 2, y + 3))
    base.alpha_composite(mark, (x, y))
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
