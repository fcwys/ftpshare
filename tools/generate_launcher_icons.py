"""Apply the approved icon design to Android resources. Requires Pillow."""
from pathlib import Path
from PIL import Image
from preview_original_icon import BACK_PATH, FRONT_PATH, FTP_STROKES, BG, TEAL, BACK, ARTWORK_SCALE, render

ROOT = Path(__file__).resolve().parents[1]
RES = ROOT / "app/src/main/res"


def path_data(commands):
    return " ".join(str(item) for command in commands for item in command)


def path(commands, fill, stroke=None, width=0):
    attributes = f'android:fillColor="{fill}" android:pathData="{path_data(commands)}"'
    if stroke:
        attributes += (f' android:strokeColor="{stroke}" android:strokeWidth="{width}"'
                       ' android:strokeLineCap="round" android:strokeLineJoin="round"')
    return f'<path {attributes} />'


def vector():
    paths = [path(BACK_PATH, BACK),
             path(FRONT_PATH, BG, BG, 20), path(FRONT_PATH, TEAL)]
    paths.extend(path(commands, "@android:color/transparent", BG, 20) for commands in FTP_STROKES)
    paths.extend([
        path([("M", 512, 660), ("L", 512, 708)], "@android:color/transparent", TEAL, 18),
        path([("M", 345, 708), ("L", 679, 708)], "@android:color/transparent", TEAL, 18),
    ])
    for x in (345, 512, 679):
        paths.append(path([("M", x-19.5, 708),
                           ("a", 19.5, 19.5, 0, 1, 0, 39, 0),
                           ("a", 19.5, 19.5, 0, 1, 0, -39, 0), ("Z",)], TEAL))
    # Map the 1024 px design to the central 72 dp of a 108 dp adaptive layer.
    return ('<?xml version="1.0" encoding="utf-8"?>\n'
            '<vector xmlns:android="http://schemas.android.com/apk/res/android"\n'
            '    android:width="108dp" android:height="108dp"\n'
            '    android:viewportWidth="108" android:viewportHeight="108">\n'
            '    <group android:translateX="18" android:translateY="18"'
            ' android:scaleX="0.0703125" android:scaleY="0.0703125">\n'
            f'        <group android:pivotX="512" android:pivotY="512" android:scaleX="{ARTWORK_SCALE}" android:scaleY="{ARTWORK_SCALE}">\n'
            + '\n'.join('        ' + element for element in paths)
            + '\n        </group>\n    </group>\n</vector>\n')


if __name__ == "__main__":
    (RES / "drawable/launcher_mark.xml").write_text(vector(), encoding="utf-8")
    square, circle = render(), render(True)
    for density, size in [("mdpi", 48), ("hdpi", 72), ("xhdpi", 96), ("xxhdpi", 144), ("xxxhdpi", 192)]:
        target = RES / f"mipmap-{density}"
        square.resize((size, size), Image.Resampling.LANCZOS).save(target / "ic_launcher.png")
        circle.resize((size, size), Image.Resampling.LANCZOS).save(target / "ic_launcher_round.png")
    preview = ROOT / "build/launcher-preview.png"
    preview.parent.mkdir(exist_ok=True)
    square.resize((512, 512), Image.Resampling.LANCZOS).save(preview)
