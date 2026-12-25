"""Regenerates the local placeholder artwork (requires Python 3 + Pillow). Optional: assets are already committed.
Run from the project root:  python3 scripts/generate-assets.py
Replace logo-mark.svg / logo.svg / portraits with real brand and team files whenever you have them."""
import math, random, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

G, GB, O, OS = '#00F078', '#39FF88', '#FF6B35', '#FF8A3D'
BG, CARD, SF, WH = '#050708', '#0B1112', '#141B1D', '#F5F7F7'
P = 'public/'
def w(path, s):
    os.makedirs(os.path.dirname(P + path), exist_ok=True)
    open(P + path, 'w').write(s)

HEX = 'M{cx},{t} L{r},{a} L{r},{b} L{cx},{bt} L{l},{b} L{l},{a} Z'
def hexpath(cx, cy, R):
    pts = [(cx + R * math.cos(math.radians(90 + 60 * i)), cy - R * math.sin(math.radians(90 + 60 * i))) for i in range(6)]
    return 'M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts) + ' Z'

# ---- logo / favicon ----
def mark(size=64):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="{size}" height="{size}" role="img" aria-label="Fentrix logo">'
            f'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{GB}"/><stop offset="1" stop-color="{G}"/></linearGradient></defs>'
            f'<path fill-rule="evenodd" fill="url(#g)" d="{hexpath(32,32,29)} {hexpath(32,32,15)}"/>'
            f'<circle cx="32" cy="32" r="5.5" fill="{O}"/></svg>')
w('images/logo-mark.svg', mark())
w('favicon.svg', mark())
w('images/logo.svg', f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 64" width="260" height="64" role="img" aria-label="Fentrix Technologies">'
  f'<g transform="translate(0,0)"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{GB}"/><stop offset="1" stop-color="{G}"/></linearGradient></defs>'
  f'<path fill-rule="evenodd" fill="url(#g)" d="{hexpath(32,32,29)} {hexpath(32,32,15)}"/><circle cx="32" cy="32" r="5.5" fill="{O}"/></g>'
  f'<text x="76" y="42" font-family="Sora,Arial,sans-serif" font-size="30" font-weight="700" fill="{WH}">Fentrix</text></svg>')

def icon_png(size, pad=0.14, rounded=True):
    S = size * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if rounded: d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * .22), fill=BG)
    else: d.rectangle([0, 0, S, S], fill=BG)
    cx = cy = S / 2; R = S * (.5 - pad)
    pts = lambda r: [(cx + r * math.cos(math.radians(90 + 60 * i)), cy - r * math.sin(math.radians(90 + 60 * i))) for i in range(6)]
    d.polygon(pts(R), fill=G); d.polygon(pts(R * .52), fill=BG); d.ellipse([cx - R * .19, cy - R * .19, cx + R * .19, cy + R * .19], fill=O)
    return im.resize((size, size), Image.LANCZOS)
icon_png(16, .06).save(P + 'favicon-16x16.png'); icon_png(32, .06).save(P + 'favicon-32x32.png')
icon_png(180, .2, False).save(P + 'apple-touch-icon.png')
icon_png(192, .18).save(P + 'android-chrome-192x192.png'); icon_png(512, .18).save(P + 'android-chrome-512x512.png')
icon_png(64, .06).save(P + 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

# ---- OG image ----
def font(sz, bold=True):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']:
        if os.path.exists(p): return ImageFont.truetype(p, sz)
    return ImageFont.load_default()
og = Image.new('RGB', (1200, 630), BG)
glow = Image.new('RGB', (1200, 630), BG); gd = ImageDraw.Draw(glow)
gd.ellipse([700, -100, 1300, 500], fill='#0a5a35'); gd.ellipse([900, 330, 1250, 680], fill='#7a2f14')
og = Image.blend(og, glow.filter(ImageFilter.GaussianBlur(120)), .9)
d = ImageDraw.Draw(og)
cx, cy, R = 930, 315, 150
pts = lambda r: [(cx + r * math.cos(math.radians(90 + 60 * i)), cy - r * math.sin(math.radians(90 + 60 * i))) for i in range(6)]
d.polygon(pts(R), fill=G); d.polygon(pts(R * .52), fill='#06120c'); d.ellipse([cx - 28, cy - 28, cx + 28, cy + 28], fill=O)
d.text((80, 220), 'Fentrix', font=font(104), fill=WH); d.text((80, 345), 'Technologies', font=font(60, False), fill=G)
d.text((80, 450), 'AI · Software · Security · Cloud', font=font(30, False), fill='#9AA7A8')
og.save(P + 'og-image.png', optimize=True)

# ---- SVG art helpers ----
def frame(body, W=640, H=400, hot=G, cold=O, seed=1):
    r = random.Random(seed)
    grid = ''.join(f'<path d="M{x} 0V{H}" stroke="#fff" stroke-opacity=".035"/>' for x in range(0, W, 40)) + ''.join(f'<path d="M0 {y}H{W}" stroke="#fff" stroke-opacity=".035"/>' for y in range(0, H, 40))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img"><defs>'
            f'<radialGradient id="a" cx="25%" cy="20%" r="70%"><stop offset="0" stop-color="{hot}" stop-opacity=".30"/><stop offset="1" stop-color="{hot}" stop-opacity="0"/></radialGradient>'
            f'<radialGradient id="b" cx="85%" cy="90%" r="55%"><stop offset="0" stop-color="{cold}" stop-opacity=".28"/><stop offset="1" stop-color="{cold}" stop-opacity="0"/></radialGradient></defs>'
            f'<rect width="{W}" height="{H}" fill="{BG}"/><rect width="{W}" height="{H}" fill="url(#a)"/><rect width="{W}" height="{H}" fill="url(#b)"/>{grid}{body}</svg>')

def motif(kind, hot=G, cold=O):
    s = ''
    if kind == 'ai':
        layers = [[(160, y) for y in (110, 200, 290)], [(280, y) for y in (80, 150, 220, 310)], [(400, y) for y in (110, 200, 290)], [(520, 200)]]
        for a, b in zip(layers, layers[1:]):
            for p in a:
                for q in b: s += f'<line x1="{p[0]}" y1="{p[1]}" x2="{q[0]}" y2="{q[1]}" stroke="{hot}" stroke-opacity=".28"/>'
        for i, L in enumerate(layers):
            for x, y in L: s += f'<circle cx="{x}" cy="{y}" r="13" fill="{CARD}" stroke="{cold if i == 3 else hot}" stroke-width="2.5"/><circle cx="{x}" cy="{y}" r="4.5" fill="{cold if i == 3 else GB}"/>'
    elif kind == 'software':
        s += f'<rect x="110" y="70" width="420" height="260" rx="16" fill="{CARD}" stroke="{hot}" stroke-opacity=".5"/><rect x="110" y="70" width="420" height="38" rx="16" fill="{SF}"/>'
        s += ''.join(f'<circle cx="{136+i*20}" cy="89" r="5" fill="{c}"/>' for i, c in enumerate([cold, OS, hot]))
        for i, (x, ww, c) in enumerate([(140, 120, hot), (170, 200, WH), (170, 150, cold), (170, 240, WH), (140, 90, hot), (170, 180, WH), (140, 60, cold)]):
            s += f'<rect x="{x}" y="{132+i*27}" width="{ww}" height="10" rx="5" fill="{c}" fill-opacity="{.9 if c!=WH else .22}"/>'
    elif kind == 'web':
        s += f'<rect x="90" y="60" width="460" height="280" rx="16" fill="{CARD}" stroke="{hot}" stroke-opacity=".5"/><rect x="90" y="60" width="460" height="34" rx="16" fill="{SF}"/><rect x="170" y="70" width="260" height="14" rx="7" fill="{BG}"/>'
        s += f'<rect x="115" y="116" width="250" height="26" rx="8" fill="{hot}"/><rect x="115" y="154" width="190" height="12" rx="6" fill="{WH}" fill-opacity=".25"/><rect x="115" y="178" width="130" height="30" rx="15" fill="{cold}"/>'
        s += f'<rect x="395" y="116" width="130" height="92" rx="12" fill="{SF}" stroke="{cold}" stroke-opacity=".6"/>' + ''.join(f'<rect x="{115+i*140}" y="232" width="125" height="86" rx="12" fill="{SF}"/><circle cx="{135+i*140}" cy="252" r="7" fill="{[hot,cold,GB][i]}"/>' for i in range(3))
    elif kind == 'backend':
        for i in range(4):
            y = 62 + i * 76
            s += f'<rect x="150" y="{y}" width="340" height="58" rx="12" fill="{CARD}" stroke="{hot if i%2==0 else cold}" stroke-opacity=".6"/><circle cx="182" cy="{y+29}" r="6" fill="{hot if i%2==0 else cold}"/><rect x="204" y="{y+22}" width="150" height="8" rx="4" fill="{WH}" fill-opacity=".25"/><rect x="204" y="{y+36}" width="90" height="6" rx="3" fill="{WH}" fill-opacity=".14"/>'
            if i < 3: s += f'<path d="M320 {y+58}V{y+76}" stroke="{hot}" stroke-width="2" stroke-dasharray="3 3"/>'
    elif kind == 'security':
        s += f'<path d="M320 56 L460 108 V200 C460 270 400 320 320 346 C240 320 180 270 180 200 V108 Z" fill="{CARD}" stroke="{hot}" stroke-width="3"/><path d="M320 86 L430 126 V200 C430 252 386 292 320 314 C254 292 210 252 210 200 V126 Z" fill="{hot}" fill-opacity=".08" stroke="{cold}" stroke-opacity=".6"/><path d="M268 200 L305 238 L376 160" fill="none" stroke="{GB}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'
    elif kind == 'data':
        for i, h in enumerate([90, 140, 110, 190, 160, 230, 200]):
            s += f'<rect x="{120+i*58}" y="{330-h}" width="38" height="{h}" rx="8" fill="{hot if i%2==0 else cold}" fill-opacity=".85"/>'
        s += f'<polyline points="139,210 197,160 255,186 313,106 371,142 429,70 487,96" fill="none" stroke="{WH}" stroke-opacity=".8" stroke-width="3" stroke-linejoin="round"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="6" fill="{BG}" stroke="{WH}" stroke-width="2.5"/>' for x, y in [(139,210),(197,160),(255,186),(313,106),(371,142),(429,70),(487,96)])
    elif kind == 'cloud':
        s += f'<path d="M200 270 a56 56 0 0 1 8-110 a84 84 0 0 1 160-14 a66 66 0 0 1 72 124 Z" fill="{CARD}" stroke="{hot}" stroke-width="3"/>'
        for (x, y) in [(150, 330), (320, 340), (500, 330)]:
            s += f'<path d="M{x} {y}V280M{x} 280L320 250" stroke="{cold}" stroke-opacity=".6" stroke-dasharray="4 4" fill="none"/><rect x="{x-24}" y="{y-14}" width="48" height="28" rx="8" fill="{SF}" stroke="{cold}"/><circle cx="{x}" cy="{y}" r="4" fill="{GB}"/>'
    elif kind == 'design':
        s += f'<path d="M120 300 C200 80 360 360 520 110" fill="none" stroke="{hot}" stroke-width="5" stroke-linecap="round"/>'
        for (x, y, hx, hy) in [(120, 300, 170, 210), (520, 110, 470, 190)]:
            s += f'<line x1="{x}" y1="{y}" x2="{hx}" y2="{hy}" stroke="{cold}" stroke-width="2"/><circle cx="{hx}" cy="{hy}" r="8" fill="{cold}"/><rect x="{x-11}" y="{y-11}" width="22" height="22" rx="5" fill="{CARD}" stroke="{WH}" stroke-width="3"/>'
        s += f'<circle cx="320" cy="205" r="52" fill="none" stroke="{GB}" stroke-opacity=".5" stroke-dasharray="6 6"/><circle cx="320" cy="205" r="9" fill="{GB}"/>'
    return s

for k in ['ai', 'software', 'web', 'backend', 'security', 'data', 'cloud', 'design']:
    w(f'images/services/{k}.svg', frame(motif(k), seed=hash(k) % 99))
for i, (k, flip) in enumerate([('ai', 0), ('data', 1), ('security', 0), ('cloud', 1), ('web', 0), ('design', 1)], 1):
    h, c = (O, G) if flip else (G, O)
    w(f'images/projects/p{i}.svg', frame(motif(k, h, c), hot=h, cold=c, seed=i))

# hero / about
ring = ''.join(f'<ellipse cx="400" cy="400" rx="{rx}" ry="{ry}" fill="none" stroke="{c}" stroke-opacity="{o}" transform="rotate({a} 400 400)"/>' for rx, ry, c, o, a in [(300, 110, G, .5, 0), (300, 110, GB, .3, 60), (300, 110, O, .6, 120), (230, 230, G, .25, 0)])
hero = f'<path fill-rule="evenodd" fill="{CARD}" stroke="{G}" stroke-width="3" d="{hexpath(400,400,170)} {hexpath(400,400,90)}"/><circle cx="400" cy="400" r="26" fill="{O}"/>'
w('images/hero/hero-visual.svg', frame(ring + hero, 800, 800, seed=3))
w('images/about/about-main.svg', frame(motif('ai') + motif('cloud', O, G).replace('stroke="#FF6B35"', 'stroke="#FF6B35"'), 640, 480, seed=5).replace('viewBox="0 0 640 480"', 'viewBox="0 0 640 480"'))
w('images/about/about-secondary.svg', frame(motif('security'), 400, 300, seed=6).replace('viewBox="0 0 400 300"', 'viewBox="60 20 520 360"'))

# ---- portraits (neutral placeholder avatars, NOT real people) ----
def portrait(accent, accent2, founder=False, shift=0):
    body = (f'<defs><radialGradient id="p" cx="50%" cy="38%" r="60%"><stop offset="0" stop-color="{accent}" stop-opacity="{.38 if founder else .22}"/><stop offset="1" stop-color="{accent}" stop-opacity="0"/></radialGradient>'
            f'<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{SF}"/><stop offset="1" stop-color="{CARD}"/></linearGradient></defs>'
            f'<rect width="400" height="500" fill="{BG}"/><rect width="400" height="500" fill="url(#p)"/>'
            f'<circle cx="{330-shift}" cy="{90+shift}" r="70" fill="{accent2}" fill-opacity=".14"/>'
            f'<path d="M50 500 C50 380 120 330 200 330 C280 330 350 380 350 500 Z" fill="url(#s)" stroke="{accent}" stroke-opacity=".5" stroke-width="2"/>'
            f'<circle cx="200" cy="205" r="78" fill="url(#s)" stroke="{accent}" stroke-opacity=".7" stroke-width="2.5"/>'
            f'<circle cx="200" cy="205" r="{104 if founder else 96}" fill="none" stroke="{accent2 if founder else accent}" stroke-opacity=".55" stroke-width="{3 if founder else 1.5}" stroke-dasharray="{"" if founder else "4 8"}"/>')
    if founder: body += f'<circle cx="200" cy="205" r="116" fill="none" stroke="{accent}" stroke-opacity=".3" stroke-width="1.5"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" role="img">{body}</svg>'
w('images/team/founder.svg', portrait(G, O, True))
for i in range(1, 13):
    w(f'images/team/placeholder-{i:02d}.svg', portrait(G if i % 3 else OS, O if i % 3 else G, False, (i * 17) % 60))
print('assets generated')
