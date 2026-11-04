"""Give the raw device screenshots a clean iOS status bar (9:41, full signal, full battery).

Real-device screenshots carry the clock, the silent-mode bell and a low battery. For the App Store
those distract, so this repaints only the status bar band. Nothing else in the screenshot is touched.
Usage: python3 clean_status.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops

HERE = Path(__file__).resolve().parent
RAW = HERE.parent / "raw"
DL = Path.home() / "Downloads"
SITE = HERE.parent.parent / "src" / "assets" / "screens"

W, H = 1179, 2556            # iPhone 16 Pro screenshot size, also an accepted App Store size
BAND = (0, 50, W, 125)       # y-range holding every status bar element
SS = 4                       # supersampling for drawn shapes


def luma(c):
    return sum(c[:3]) / 3


def build_glyph_mask(reference: Image.Image) -> Image.Image:
    """An 'L' mask (255 = ink) of a clean status bar, built from a real-device screenshot."""
    px = reference.convert("RGB").load()
    x0, y0, x1, y1 = BAND
    bw, bh = x1 - x0, y1 - y0
    bg = luma(px[20, 87])
    mask = Image.new("L", (bw, bh), 0)
    mp = mask.load()

    def ink(x, y):  # how much black the reference has at this pixel (0..1)
        return max(0.0, min(1.0, (bg - luma(px[x, y])) / bg))

    # Wi-Fi: keep the real glyph
    for y in range(y0, y1):
        for x in range(915, 990):
            mp[x - x0, y - y0] = int(255 * ink(x, y))
    # Signal: keep the real glyph, but light up the two inactive bars so signal reads as full
    for y in range(y0, y1):
        for x in range(840, 912):
            a = ink(x, y)
            if x >= 872 and y < 96 and a > 0.02:
                a = min(1.0, a * 5.2)
            mp[x - x0, y - y0] = int(255 * a)

    # Battery: a full one
    big = Image.new("L", (bw * SS, bh * SS), 0)
    d = ImageDraw.Draw(big)
    s = lambda v: int(v * SS)
    d.rounded_rectangle([s(999 - x0), s(67 - y0), s(1074 - x0), s(107 - y0)], radius=s(11), fill=255)
    nub = Image.new("L", big.size, 0)
    ImageDraw.Draw(nub).rounded_rectangle([s(1076 - x0), s(80 - y0), s(1081 - x0), s(94 - y0)], radius=s(2), fill=90)
    big = ImageChops.lighter(big, nub)
    d = ImageDraw.Draw(big)   # draw on the merged layer, not the one before the merge

    # Clock: 9:41 in SF Pro Semibold, where the device clock sits
    font = ImageFont.truetype("/System/Library/Fonts/SFNS.ttf", 52 * SS)
    # SF is a variable font: pick the Semibold weight and leave its other axes at their defaults
    axes = font.get_variation_axes()
    values = []
    for axis in axes:
        name = axis["name"].decode() if isinstance(axis["name"], bytes) else str(axis["name"])
        values.append(600 if name.lower().startswith("weight") else axis["default"])
    font.set_variation_by_axes(values)
    d.text((s(122 - x0), s(107 - y0)), "9:41", font=font, fill=255, anchor="ls")
    big = big.resize((bw, bh), Image.LANCZOS)
    return ImageChops.lighter(mask, big)


def clean(img: Image.Image, glyphs: Image.Image) -> Image.Image:
    img = img.convert("RGB")
    px = img.load()
    x0, y0, x1, y1 = BAND
    d = ImageDraw.Draw(img)
    for y in range(y0, y1):                       # clear the band, row by row, in the screen's own colour
        d.line([(0, y), (W, y)], fill=px[20, y])
    ink = Image.new("RGB", (x1 - x0, y1 - y0), (0, 0, 0))
    band = img.crop(BAND)
    img.paste(Image.composite(ink, band, glyphs), (x0, y0))
    return img


def main():
    ref = Image.open(DL / "IMG_0937.PNG")
    glyphs = build_glyph_mask(ref)
    jobs = {
        "01-home.png": DL / "IMG_0937.PNG",
        "02-session.png": DL / "IMG_0938.PNG",
        "03-invite.png": DL / "IMG_0935.PNG",
        "04-progress.png": DL / "IMG_0931.PNG",
        "05-identity.png": DL / "IMG_0933.PNG",
    }
    for name, src in jobs.items():
        out = clean(Image.open(src), glyphs)
        assert out.size == (W, H), (name, out.size)
        out.save(RAW / name, optimize=True)
        print("wrote", name)

    # The reward screen comes from the older Simulator set (1206x2622, with the island baked in)
    old = Image.open(SITE / "reward.png").convert("RGBA")
    flat = Image.new("RGBA", old.size, (248, 250, 236, 255))
    flat.alpha_composite(old)
    flat = flat.convert("RGB").resize((W, H), Image.LANCZOS)
    d = ImageDraw.Draw(flat)
    d.rectangle([0, 0, W, 160], fill=(248, 250, 236))   # drop the old status bar and island
    out = clean(flat, glyphs)
    out.save(RAW / "06-reward.png", optimize=True)
    print("wrote 06-reward.png")


if __name__ == "__main__":
    main()
