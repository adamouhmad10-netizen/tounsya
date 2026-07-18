#!/usr/bin/env python3
"""Trace tounsya.png into per-color SVG path loops (marching squares + RDP)."""
import json
import math
import struct
import sys
import zlib

PATH = sys.argv[1]
OUT = sys.argv[2]

# ---------------- PNG decode ----------------

def read_png(path):
    data = open(path, 'rb').read()
    assert data[:8] == b'\x89PNG\r\n\x1a\n'
    pos = 8
    idat = b''
    w = h = bitdepth = ctype = None
    plte = None
    while pos < len(data):
        (length,) = struct.unpack('>I', data[pos:pos + 4])
        ctag = data[pos + 4:pos + 8]
        chunk = data[pos + 8:pos + 8 + length]
        if ctag == b'IHDR':
            w, h, bitdepth, ctype = struct.unpack('>IIBB', chunk[:10])
        elif ctag == b'IDAT':
            idat += chunk
        elif ctag == b'PLTE':
            plte = chunk
        elif ctag == b'IEND':
            break
        pos += 12 + length
    assert bitdepth == 8, f'bitdepth {bitdepth}'
    raw = zlib.decompress(idat)
    nch = {0: 1, 2: 3, 3: 1, 4: 2, 6: 4}[ctype]
    stride = w * nch
    out = bytearray(w * h * nch)
    prev = bytearray(stride)
    p = 0
    for y in range(h):
        f = raw[p]
        p += 1
        line = bytearray(raw[p:p + stride])
        p += stride
        if f == 1:
            for i in range(nch, stride):
                line[i] = (line[i] + line[i - nch]) & 255
        elif f == 2:
            for i in range(stride):
                line[i] = (line[i] + prev[i]) & 255
        elif f == 3:
            for i in range(stride):
                a = line[i - nch] if i >= nch else 0
                line[i] = (line[i] + ((a + prev[i]) >> 1)) & 255
        elif f == 4:
            for i in range(stride):
                a = line[i - nch] if i >= nch else 0
                b = prev[i]
                c = prev[i - nch] if i >= nch else 0
                pp = a + b - c
                pa, pb, pc = abs(pp - a), abs(pp - b), abs(pp - c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                line[i] = (line[i] + pr) & 255
        out[y * stride:(y + 1) * stride] = line
        prev = line
    # convert to RGB list
    px = []
    if ctype == 6:
        for i in range(0, len(out), 4):
            a = out[i + 3]
            if a < 128:
                px.append((255, 255, 255))
            else:
                px.append((out[i], out[i + 1], out[i + 2]))
    elif ctype == 2:
        for i in range(0, len(out), 3):
            px.append((out[i], out[i + 1], out[i + 2]))
    elif ctype == 3:
        for i in range(len(out)):
            j = out[i] * 3
            px.append((plte[j], plte[j + 1], plte[j + 2]))
    elif ctype == 0:
        for i in range(len(out)):
            v = out[i]
            px.append((v, v, v))
    else:
        raise SystemExit('unsupported color type')
    return w, h, px

W, H, PX = read_png(PATH)
print(f'decoded {W}x{H}', file=sys.stderr)

# ---------------- classify ----------------

CLASSES = {
    'navy': (27, 62, 110),
    'red': (208, 33, 39),
    'gray': (150, 150, 150),
}

def classify(r, g, b):
    if r > 225 and g > 225 and b > 225:
        return None
    best, bd = None, 1e9
    for name, (cr, cg, cb) in CLASSES.items():
        d = (r - cr) ** 2 + (g - cg) ** 2 + (b - cb) ** 2
        if d < bd:
            bd, best = d, name
    # very light pixels closer to white than any class -> background
    if (r + g + b) > 690:
        return None
    return best

labels = [classify(*PX[i]) for i in range(W * H)]

# report sampled means per class
sums = {k: [0, 0, 0, 0] for k in CLASSES}
for i, lab in enumerate(labels):
    if lab:
        s = sums[lab]
        r, g, b = PX[i]
        s[0] += r; s[1] += g; s[2] += b; s[3] += 1
for k, s in sums.items():
    if s[3]:
        print(k, 'mean', tuple(round(v / s[3]) for v in s[:3]), 'count', s[3], file=sys.stderr)

# ---------------- marching squares ----------------

def contours(mask_fn):
    segs = {}
    def add(a, b):
        segs.setdefault(a, []).append(b)
    for y in range(H - 1):
        base = y * W
        for x in range(W - 1):
            tl = mask_fn(base + x)
            tr = mask_fn(base + x + 1)
            bl = mask_fn(base + W + x)
            br = mask_fn(base + W + x + 1)
            case = (tl << 3) | (tr << 2) | (br << 1) | bl
            if case in (0, 15):
                continue
            top = (x + 0.5, y)
            right = (x + 1, y + 0.5)
            bottom = (x + 0.5, y + 1)
            left = (x, y + 0.5)
            if case == 1: add(bottom, left)
            elif case == 2: add(right, bottom)
            elif case == 3: add(right, left)
            elif case == 4: add(top, right)
            elif case == 5: add(top, left); add(bottom, right)
            elif case == 6: add(top, bottom)
            elif case == 7: add(top, left)
            elif case == 8: add(left, top)
            elif case == 9: add(bottom, top)
            elif case == 10: add(left, bottom); add(right, top)
            elif case == 11: add(right, top)
            elif case == 12: add(left, right)
            elif case == 13: add(bottom, right)
            elif case == 14: add(left, bottom)
    # undirected adjacency chaining
    adj = {}
    for a, bs in segs.items():
        for b in bs:
            adj.setdefault(a, []).append(b)
            adj.setdefault(b, []).append(a)
    loops = []
    while adj:
        start = next(iter(adj))
        loop = [start]
        prev = None
        cur = start
        while True:
            nbrs = adj.get(cur, [])
            nxt = None
            for cand in nbrs:
                if cand != prev or len(nbrs) == 1:
                    nxt = cand
                    break
            if nxt is None:
                break
            # remove edge cur<->nxt
            adj[cur].remove(nxt)
            if not adj[cur]:
                del adj[cur]
            if nxt in adj:
                adj[nxt].remove(cur)
                if not adj[nxt]:
                    del adj[nxt]
            loop.append(nxt)
            prev, cur = cur, nxt
            if cur == start:
                break
        if len(loop) > 3:
            loops.append(loop)
    return loops

# ---------------- simplify (RDP) ----------------

def rdp(points, eps):
    if len(points) < 3:
        return points
    ax, ay = points[0]
    bx, by = points[-1]
    dmax, idx = 0.0, 0
    dx, dy = bx - ax, by - ay
    norm = math.hypot(dx, dy) or 1e-9
    for i in range(1, len(points) - 1):
        px, py = points[i]
        d = abs(dx * (ay - py) - dy * (ax - px)) / norm
        if d > dmax:
            dmax, idx = d, i
    if dmax > eps:
        left = rdp(points[:idx + 1], eps)
        right = rdp(points[idx:], eps)
        return left[:-1] + right
    return [points[0], points[-1]]

sys.setrecursionlimit(20000)

result = {}
for cls in CLASSES:
    fn = lambda i, c=cls: 1 if labels[i] == c else 0
    loops = contours(fn)
    out = []
    for lp in loops:
        # closed loop: simplify halves separately so RDP keeps the shape
        mid = len(lp) // 2
        pts = rdp(lp[:mid + 1], 1.6)[:-1] + rdp(lp[mid:], 1.6)
        if len(pts) < 4:
            continue
        # area & bbox
        area = 0.0
        xs = [p[0] for p in pts]
        ys = [p[1] for p in pts]
        for i in range(len(pts) - 1):
            area += pts[i][0] * pts[i + 1][1] - pts[i + 1][0] * pts[i][1]
        area = abs(area) / 2
        if area < 40:  # skip specks
            continue
        out.append({
            'area': round(area),
            'bbox': [round(min(xs)), round(min(ys)), round(max(xs)), round(max(ys))],
            'pts': [[round(x, 1), round(y, 1)] for x, y in pts],
        })
    out.sort(key=lambda o: -o['area'])
    result[cls] = out
    print(cls, [(o['area'], o['bbox']) for o in out], file=sys.stderr)

json.dump(result, open(OUT, 'w'))
print('written', OUT, file=sys.stderr)
