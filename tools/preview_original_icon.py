"""Render an original-elements icon proposal without changing app resources.

Requires Pillow. Outputs design files only; does not invoke Gradle.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "design/icon-proposal"
BG, TEAL, BACK = "#F3F4F7", "#008676", "#007C6E"
SCALE = 3
ARTWORK_SCALE = 1.12
BACK_PATH = [("M", 260, 342), ("Q", 260, 282, 320, 282),
             ("L", 411, 282), ("Q", 438, 282, 455, 304),
             ("L", 464, 316), ("Q", 478, 334, 503, 334),
             ("L", 688, 334), ("Q", 746, 334, 746, 392),
             ("L", 680, 568), ("Q", 668, 600, 634, 600),
             ("L", 308, 532), ("Q", 260, 532, 260, 484), ("Z",)]
FRONT_PATH = [("M", 350, 378), ("L", 718, 378), ("Q", 780, 378, 766, 438),
              ("L", 729, 595), ("Q", 718, 644, 663, 644), ("L", 323, 644),
              ("Q", 258, 644, 272, 585), ("L", 309, 426),
              ("Q", 320, 378, 350, 378), ("Z",)]
# Custom monoline lettering: consistent weight, round terminals, soft P bowl.
FTP_STROKES = [
    [("M", 402, 554), ("L", 402, 468), ("L", 444, 468)],
    [("M", 402, 508), ("L", 438, 508)],
    [("M", 488, 468), ("L", 540, 468)],
    [("M", 514, 468), ("L", 514, 554)],
    [("M", 584, 554), ("L", 584, 468), ("L", 608, 468),
     ("Q", 634, 468, 634, 493), ("Q", 634, 518, 608, 518),
     ("L", 584, 518)],
]


def polygon(draw, commands, color, outline=None):
    points = []
    current = (0, 0)
    for command in commands:
        if command[0] in ("M", "L"):
            current = command[1:]
            points.append(current)
        elif command[0] == "Q":
            start, control, end = current, command[1:3], command[3:5]
            for step in range(1, 41):
                t = step / 40
                points.append(tuple((1-t)**2*start[i]+2*(1-t)*t*control[i]+t*t*end[i] for i in (0, 1)))
            current = end
    scaled = [(x*SCALE, y*SCALE) for x, y in points]
    if outline:
        draw.line(scaled + [scaled[0]], fill=outline, width=20*SCALE, joint="curve")
    draw.polygon(scaled, fill=color)


def lettering(draw):
    width = 20
    for commands in FTP_STROKES:
        points = []
        current = None
        for command in commands:
            if command[0] in ("M", "L"):
                current = command[1:]
                points.append(current)
            elif command[0] == "Q":
                start, control, end = current, command[1:3], command[3:5]
                for step in range(1, 41):
                    t = step / 40
                    points.append(tuple((1-t)**2*start[i]+2*(1-t)*t*control[i]+t*t*end[i] for i in (0, 1)))
                current = end
        draw.line([(x*SCALE, y*SCALE) for x, y in points], fill=BG,
                  width=width*SCALE, joint="curve")
        # Round both terminals and straight-segment joins.
        for x, y in points:
            draw.ellipse(((x-width/2)*SCALE, (y-width/2)*SCALE,
                          (x+width/2)*SCALE, (y+width/2)*SCALE), fill=BG)


def render(round_icon=False):
    size = 1024*SCALE
    result = Image.new("RGBA", (size, size), BG)
    draw = ImageDraw.Draw(result)
    polygon(draw, BACK_PATH, BACK)
    # A rounded light seam separates the two folder layers.
    polygon(draw, FRONT_PATH, TEAL, outline=BG)
    lettering(draw)
    def line(points, width):
        draw.line([(x*SCALE, y*SCALE) for x, y in points], fill=TEAL, width=width*SCALE)
        for x, y in (points[0], points[-1]):
            draw.ellipse(((x-width/2)*SCALE, (y-width/2)*SCALE,
                          (x+width/2)*SCALE, (y+width/2)*SCALE), fill=TEAL)
    line([(512, 660), (512, 708)], 18)
    line([(345, 708), (679, 708)], 18)
    for x in (345, 512, 679):
        draw.ellipse(((x-19.5)*SCALE, 688.5*SCALE, (x+19.5)*SCALE, 727.5*SCALE), fill=TEAL)
    # Enlarge only the artwork; preserve the launcher background and mask.
    inverse = 1 / ARTWORK_SCALE
    offset = size * (1 - inverse) / 2
    result = result.transform((size, size), Image.Transform.AFFINE,
                              (inverse, 0, offset, 0, inverse, offset),
                              resample=Image.Resampling.BICUBIC)
    mask = Image.new("L", (size, size))
    md = ImageDraw.Draw(mask)
    if round_icon:
        md.ellipse((0, 0, size-1, size-1), fill=255)
    else:
        md.rounded_rectangle((0, 0, size-1, size-1), radius=230*SCALE, fill=255)
    result.putalpha(mask)
    return result.resize((1024, 1024), Image.Resampling.LANCZOS)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    square, circle = render(), render(True)
    square.save(OUT / "icon-rounded.png")
    circle.save(OUT / "icon-circle.png")
    preview = Image.new("RGB", (1280, 790), "#E5E7EB")
    d = ImageDraw.Draw(preview)
    heading = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 24)
    for icon, x, title in [(square, 70, "Rounded"), (circle, 700, "Circle")]:
        large = icon.resize((510, 510), Image.Resampling.LANCZOS)
        preview.paste(large, (x, 60), large)
        d.text((x, 24), title, font=heading, fill="#46535A")
        offset = x
        for size in (96, 64, 48):
            small = icon.resize((size, size), Image.Resampling.LANCZOS)
            preview.paste(small, (offset, 630+(96-size)//2), small)
            d.text((offset, 740), str(size)+" px", font=heading, fill="#46535A")
            offset += 165
    preview.save(OUT / "preview.png")
