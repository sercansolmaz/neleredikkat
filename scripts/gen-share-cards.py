#!/usr/bin/env python3
"""neleredikkat.com — paylaşılabilir "kırmızı bayrak" görselleri (1080x1350).

Kullanım (repo kökünde): python3 scripts/gen-share-cards.py
Çıktı: public/paylas/<categorySlug>/<slug>.png
"""
import json
import os
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1350
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(REPO, "public", "paylas")

# gen-og.py ile aynı kategori paleti
PALETTE = {
    "teknoloji": ((5, 150, 105), (13, 148, 136)),
    "ev-yasam": ((217, 119, 6), (245, 158, 11)),
    "otomobil-motosiklet": ((37, 99, 235), (29, 78, 216)),
    "anne-bebek": ((225, 29, 72), (219, 39, 119)),
    "giyim-aksesuar": ((126, 34, 206), (147, 51, 234)),
    "spor-outdoor": ((21, 128, 61), (34, 197, 94)),
    "hobi": ((79, 70, 229), (99, 102, 241)),
    "seyahat": ((8, 145, 178), (6, 182, 212)),
    "dijital-hizmetler": ((13, 148, 136), (20, 184, 166)),
    "is-egitim": ((124, 58, 237), (139, 92, 246)),
    "ses-muzik-creator": ((234, 88, 12), (249, 115, 22)),
}
DEFAULT_PAIR = ((5, 150, 105), (13, 148, 136))


def _mpl_dejavu(name):
    try:
        import matplotlib  # noqa

        return os.path.join(os.path.dirname(matplotlib.__file__), "mpl-data", "fonts", "ttf", name)
    except Exception:
        return None


def find_fonts():
    bold_c = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/Library/Fonts/Arial Unicode.ttf",
        _mpl_dejavu("DejaVuSans-Bold.ttf"),
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ]
    reg_c = [
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/Library/Fonts/Arial Unicode.ttf",
        _mpl_dejavu("DejaVuSans.ttf"),
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    bold = next((p for p in bold_c if p and os.path.exists(p)), None)
    reg = next((p for p in reg_c if p and os.path.exists(p)), None)
    if not bold or not reg:
        sys.exit("Hata: Türkçe karakter destekli font bulunamadı (Arial / Arial Unicode / DejaVuSans).")
    return bold, reg


def load_guides():
    with tempfile.TemporaryDirectory() as d:
        tmp = os.path.join(d, "guides.json")
        subprocess.run(["node", os.path.join(REPO, "scripts", "export-guides.mjs"), tmp], check=True, cwd=REPO)
        with open(tmp, encoding="utf-8") as f:
            return json.load(f)


def gradient(c1, c2):
    img = Image.new("RGB", (W, H), c1)
    px = ImageDraw.Draw(img)
    for y in range(H):
        t = y / (H - 1)
        px.line([(0, y), (W, y)], fill=tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3)))
    return img


def wrap(draw, text, font, max_w, max_lines=None):
    words, lines, cur = text.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=font) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    if max_lines and len(lines) > max_lines:
        lines = lines[:max_lines]
        last = lines[-1]
        while last and draw.textlength(last + "…", font=font) > max_w:
            last = last[:-1].rstrip()
        lines[-1] = last + "…"
    return lines


def make_card(g, fonts, quantize=False):
    bold, reg = fonts
    c1, c2 = PALETTE.get(g["categorySlug"], DEFAULT_PAIR)
    img = gradient(c1, c2).convert("RGBA")

    # etiket (yarı saydam)
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(ov)
    f_tag = ImageFont.truetype(bold, 30)
    tag = "KIRMIZI BAYRAK"
    tw = od.textlength(tag, font=f_tag)
    od.rounded_rectangle([70, 70, 70 + tw + 60, 136], radius=33, fill=(255, 255, 255, 70))
    od.text((100, 103), tag, font=f_tag, fill=(255, 255, 255, 255), anchor="lm")
    img = Image.alpha_composite(img, ov)
    d = ImageDraw.Draw(img)

    # başlık
    f_title = ImageFont.truetype(bold, 76)
    y = 190
    for line in wrap(d, g["shortTitle"], f_title, W - 140, 3):
        d.text((70, y), line, font=f_title, fill="white")
        y += 90
    n = min(3, len(g["redFlags"]))
    f_sub = ImageFont.truetype(reg, 40)
    d.text((70, y + 10), "en sık atlanan %d tuzak" % n, font=f_sub, fill=(255, 255, 255, 235))

    # kartlar
    f_num = ImageFont.truetype(bold, 52)
    f_flag = ImageFont.truetype(bold, 38)
    card_h, gap = 200, 28
    top = max(y + 100, 520)
    for i, rf in enumerate(g["redFlags"][:3]):
        y0 = top + i * (card_h + gap)
        d.rounded_rectangle([70, y0, W - 70, y0 + card_h], radius=28, fill="white")
        d.ellipse([100, y0 + card_h // 2 - 38, 176, y0 + card_h // 2 + 38], fill=c1)
        d.text((138, y0 + card_h // 2), str(i + 1), font=f_num, fill="white", anchor="mm")
        lines = wrap(d, rf["title"], f_flag, W - 140 - 150 - 40, 3)
        lh = 50
        ty = y0 + card_h // 2 - (len(lines) * lh) // 2
        for ln in lines:
            d.text((206, ty), ln, font=f_flag, fill=(30, 41, 59))
            ty += lh

    # altlık
    d.text((70, H - 130), "neleredikkat.com", font=ImageFont.truetype(bold, 46), fill="white")
    url_txt = "Tamamı ve kontrol listesi: neleredikkat.com/%s/%s" % (g["categorySlug"], g["slug"])
    size = 26
    f_url = ImageFont.truetype(reg, size)
    while d.textlength(url_txt, font=f_url) > W - 140 and size > 16:
        size -= 1
        f_url = ImageFont.truetype(reg, size)
    d.text((70, H - 62), url_txt, font=f_url, fill=(255, 255, 255, 235))

    img = img.convert("RGB")
    if quantize:
        img = img.quantize(256)
    return img


def main():
    fonts = find_fonts()
    guides = [g for g in load_guides() if g["redFlags"]]
    quantize = False
    for _ in range(2):
        total, count = 0, 0
        for g in guides:
            folder = os.path.join(OUT, g["categorySlug"])
            os.makedirs(folder, exist_ok=True)
            path = os.path.join(folder, g["slug"] + ".png")
            make_card(g, fonts, quantize).save(path, optimize=True)
            total += os.path.getsize(path)
            count += 1
        mb = total / 1024 / 1024
        print("%d görsel, %.1f MB%s" % (count, mb, " (palet)" if quantize else ""))
        if mb <= 25 or quantize:
            break
        quantize = True


if __name__ == "__main__":
    main()
