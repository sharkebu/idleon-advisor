"""Second half of build-stage.mjs: cuts the heroes out of their class cards, puts a sky behind the places that have none,
and turns the game's heavy lettering into a font. Needs Pillow, numpy, scipy and fontTools. Writes to data/icons."""
import glob, os, re, xml.etree.ElementTree as ET
import numpy as np
from PIL import Image
from scipy import ndimage as ni
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

SRC, OUT = 'data/stage', 'data/icons'
FLAT = {7, 8, 9, 19, 20, 21, 25, 29, 35, 40}                          # cards whose backdrop is plain or has rays
num = lambda f: int(re.findall(r'(\d+)', os.path.basename(f))[0])

def patches(a, step):
    h, w, _ = a.shape; idx = np.arange(h * w).reshape(h, w); r, c = [], []
    for dy, dx in ((0, 1), (1, 0)):
        ok = np.abs(a[:h - dy, :w - dx] - a[dy:, dx:]).max(-1) <= step
        r.append(idx[:h - dy, :w - dx][ok]); c.append(idx[dy:, dx:][ok])
    r, c = np.concatenate(r), np.concatenate(c)
    return connected_components(coo_matrix((np.ones(len(r)), (r, c)), shape=(h * w, h * w)), directed=False)[1].reshape(h, w)

def hero(f):
    im = Image.open(f).convert('RGBA')
    if im.width < 200: return None
    a = np.array(im).astype(float)[9:184, 7:199, :3]
    if a.std() < 5: return None
    h, w, _ = a.shape; L = patches(a, 5); n = L.max() + 1; size = np.bincount(L.ravel(), minlength=n); order = np.argsort(-size)
    edge = np.zeros((h, w), bool); edge[:3] = edge[:, :3] = edge[:, -3:] = True
    touch = np.bincount(L[edge], minlength=n); bg = np.zeros((h, w), bool)
    shades = lambda m: len(np.unique(a[m], axis=0))
    for i in order[:80]:                                   # the card's backdrop is a gradient: many close shades in one smooth patch
        m = L == i
        if size[i] >= 60 and ((shades(m) >= 8 and touch[i] > 4) or shades(m) >= 14): bg |= m
        elif size[i] >= 14 and shades(m) >= 5: bg |= m
    for y, x in ((1, 1), (1, w - 2)):                      # flat backdrops: whatever fills an upper corner
        m = L == L[y, x]
        if size[L[y, x]] > 300: bg |= m
    for _ in range(3 if num(f) in FLAT else 0):                                     # the rest of a flat or rayed backdrop: big, on the edge and near in colour
        if not bg.any(): break
        base = a[bg]; lo, hi = np.percentile(base, 2, 0) - 14, np.percentile(base, 98, 0) + 14
        for i in order[:80]:
            m = L == i
            if size[i] >= 24 and (touch[i] > 3 or num(f) == 29) and not (m & bg).any():
                c = a[m].mean(0)
                if (c > lo).all() and (c < hi).all() and np.abs((c - c.mean()) - (base.mean(0) - base.mean())).max() < 14: bg |= m
    fg = ~bg; lab, q = ni.label(fg); big = ni.sum(fg, lab, range(1, q + 1))
    for i, (s, box) in enumerate(zip(big, ni.find_objects(lab))):
        if s < (200 if num(f) == 14 else 12) or box[1].stop - box[1].start < 3 or (s < 90 and (lab[:2] == i + 1).any()): fg[lab == i + 1] = False
    # where the card's frame cut the drawing off, let it crumble away instead of ending in a straight line
    yy, xx = np.mgrid[0:h, 0:w]; near = np.minimum(xx, w - 1 - xx); grain = ((yy // 2 * 37 + xx // 2 * 91 + (yy // 2) ** 2 * 13) % 17) / 17
    side = np.where(xx < w / 2, fg[:, 0:1] | np.roll(fg[:, 0:1], 3, 0) | np.roll(fg[:, 0:1], -3, 0), fg[:, -1:] | np.roll(fg[:, -1:], 3, 0) | np.roll(fg[:, -1:], -3, 0))
    fg &= ~(side & (near < 9) & (grain > (near + 1) / 9)); fg &= ~((fg[0:1] | np.roll(fg[0:1], 3, 1) | np.roll(fg[0:1], -3, 1)) & (yy < 7) & (grain > (yy + 1) / 7))
    return Image.fromarray(np.dstack([a, fg * 255]).astype('uint8'))

n = 0
for f in glob.glob(f'{SRC}/Ccards*.png'):
    h = hero(f)
    if h: h.save(f'{OUT}/Hero{num(f)}.png', optimize=True); n += 1
print(n, 'heroes')

SKY = {6: 5, 13: 5, 16: 228, 7: 260, 11: 568, 23: 568, 30: 228}
USED = [6, 5, 10, 37, 13, 9, 14, 15, 16, 17, 18, 19, 8, 21, 22, 24, 25, 40, 27, 28, 29, 31, 32, 33, 35]
for k in USED:
    im = Image.open(f'{SRC}/{k}bg.png').convert('RGBA')
    if k in SKY:
        sky = Image.open(f'{SRC}/background-{SKY[k]}-0.png').convert('RGBA').resize(im.size, 0); sky.alpha_composite(im); im = sky
    base = Image.new('RGBA', im.size, (18, 15, 13, 255)); base.alpha_composite(im); base.convert('RGB').quantize(256, dither=0).save(f'{OUT}/Place{k}.png', optimize=True)
for f in glob.glob(f'{SRC}/CharFam*.png'):
    im = Image.open(f).convert('RGBA'); box = im.getbbox()
    if box and box[3] - box[1] > 20: im.crop(box).resize(((box[2] - box[0]) // 2, (box[3] - box[1]) // 2), 0).save(f'{OUT}/Stand{num(f) + 1}.png', optimize=True)

# lettering: every light pixel becomes a square, runs of them one box
U = 50; sheet = np.array(Image.open(f'{SRC}/font-336.png').convert('RGBA')).astype(int); cmap, glyphs, adv = {}, {}, {}
empty = TTGlyphPen(None).glyph(); glyphs['.notdef'] = empty; adv['.notdef'] = (400, 0); glyphs['space'] = empty; adv['space'] = (7 * U, 0); cmap[32] = 'space'
rows = [c.attrib for c in ET.parse(f'{SRC}/font-336.fnt').iter('char')]
keep = set('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,:!?%/+-\'&()')
A = next(c for c in rows if c['id'] == '65'); base = int(A['yoffset']) + int(A['height'])
for c in rows:
    code = int(c['id'])
    if chr(code) not in keep: continue
    x, y, w, h = (int(c[k]) for k in ('x', 'y', 'width', 'height')); g = sheet[y:y + h, x:x + w]
    if not w or not h: continue
    on = (g[..., 3] > 120) & (g[..., 1] > 120); pen = TTGlyphPen(None); top = base - int(c['yoffset'])
    for r in range(h):
        s = 0
        while s < w:
            if not on[r, s]: s += 1; continue
            e = s
            while e < w and on[r, e]: e += 1
            y1 = (top - r) * U; y0 = y1 - U - 4; pen.moveTo((s * U, y0)); pen.lineTo((s * U, y1)); pen.lineTo((e * U, y1)); pen.lineTo((e * U, y0)); pen.closePath(); s = e
    name = f'u{code:04x}'; glyphs[name] = pen.glyph(); adv[name] = (int(c['xadvance']) * U, 0); cmap[code] = name
pen = TTGlyphPen(None)                                  # the sheet has no plus sign: drawn to match
for x0, y0, x1, y1 in ((50, 400, 650, 600), (250, 200, 450, 800)): pen.moveTo((x0, y0)); pen.lineTo((x0, y1)); pen.lineTo((x1, y1)); pen.lineTo((x1, y0)); pen.closePath()
glyphs['plus'] = pen.glyph(); adv['plus'] = (700, 0); cmap[43] = 'plus'
fb = FontBuilder(1000, isTTF=True); fb.setupGlyphOrder(list(glyphs)); fb.setupCharacterMap(cmap); fb.setupGlyf(glyphs)
fb.setupHorizontalMetrics({k: (v[0], fb.font['glyf'][k].xMin if hasattr(fb.font['glyf'][k], 'xMin') else 0) for k, v in adv.items()})
fb.setupHorizontalHeader(ascent=1000, descent=-300); fb.setupNameTable({'familyName': 'Stage', 'styleName': 'Regular'}); fb.setupOS2(sTypoAscender=1000, sTypoDescender=-300, usWinAscent=1000, usWinDescent=300); fb.setupPost()
fb.font.flavor = 'woff'; fb.save(f'{OUT}/Stage.woff'); print(len(cmap), 'letters', ''.join(chr(c) for c in sorted(cmap)))
print('missing', ''.join(sorted(keep - {chr(c) for c in cmap})), 'A', A)
