"""金地のロゴ画像（画像フォルダ/logo-gold.jpg）の中央を円形に切り抜き、
ヘッダー用ロゴマークとファビコン一式を書き出す。"""
import base64, io
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "画像フォルダ" / "logo-gold.jpg"
PUBLIC = ROOT / "public"
CX, CY, R = 853, 480, 300  # 「鮨しょう」の文字が収まる中心と半径

im = Image.open(SRC).convert("RGB")
crop = im.crop((CX - R, CY - R, CX + R, CY + R))

def circle(size):
    big = crop.resize((size * 4, size * 4), Image.LANCZOS)
    mask = Image.new("L", big.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, big.size[0] - 1, big.size[1] - 1), fill=255)
    out = big.convert("RGBA")
    out.putalpha(mask)
    return out.resize((size, size), Image.LANCZOS)

circle(120).save(PUBLIC / "images" / "logo-mark.png", optimize=True)
for s in (16, 32, 48):
    circle(s).save(PUBLIC / f"favicon-{s}.png")
circle(180).save(PUBLIC / "apple-touch-icon.png")
circle(48).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
buf = io.BytesIO(); circle(192).save(buf, "PNG", optimize=True)
b64 = base64.b64encode(buf.getvalue()).decode()
(PUBLIC / "images" / "favicon.svg").write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192" width="192" height="192"><image width="192" height="192" href="data:image/png;base64,{b64}"/></svg>',
    encoding="utf-8")
print("done")

# OGP画像（1200×630）。金地ロゴ全体を、文字が中央に来るように切り抜く
H = round(im.width * 630 / 1200)
top = max(0, min(im.height - H, CY - H // 2))
im.crop((0, top, im.width, top + H)).resize((1200, 630), Image.LANCZOS).save(
    PUBLIC / "images" / "ogp.png", optimize=True)
