# Картинки для ссылок в Telegram и других мессенджерах: og/<id>.jpg, по одной на каждую свою статью вики.
# На картинке название статьи, начало текста и флаг страны, если он есть в img/flags/<id>.webp или wiki/img/flags/<id>.png (только настоящие флаги).
# Берёт данные из готовых страниц wiki/a/<id>/index.html. Запускается в .github/workflows/sitemap.yml после sitemap.mjs.
# Перерисовывает только те, у которых поменялись название, описание или флаг (список в og/index.json).
import glob, hashlib, html, json, os, re, sys
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
A = '.github/assets/'
VER = '1'  # поднять, если поменялся рисунок: тогда перерисуются все
bold = lambda s: ImageFont.truetype(A + 'inter-bold.ttf', s)
med = lambda s: ImageFont.truetype(A + 'inter-medium.ttf', s)

def flag_of(aid):
    # сначала img/flags, потом флаги, загруженные для карточек вики
    for p in ('img/flags/%s.webp' % aid, 'wiki/img/flags/%s.png' % aid):
        if os.path.exists(p):
            return p
    return None

def wrap(d, text, font, width, maxl):
    out, cur = [], ''
    words = text.split()
    for i, w in enumerate(words):
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=font) <= width or not cur:
            cur = t
        else:
            out.append(cur)
            cur = w
            if len(out) == maxl:
                last = out[-1]
                while last and d.textlength(last + '…', font=font) > width:
                    last = last.rsplit(' ', 1)[0] if ' ' in last else last[:-1]
                out[-1] = last.rstrip(' ,.;:—-') + '…'
                return out
    return out + [cur]

def card(aid, title, desc, path):
    im = Image.new('RGB', (W, H), '#0c0c0c')
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, W, 10), fill='#2557c9')
    flag = flag_of(aid)
    left, width = 72, W - 144
    if flag:
        f = Image.open(flag).convert('RGB')
        fw = 400
        f = f.resize((fw, round(fw * f.size[1] / f.size[0])), Image.LANCZOS)
        x, y = W - 72 - fw, (H - f.size[1]) // 2 - 10
        im.paste(f, (x, y))
        d.rectangle((x - 1, y - 1, x + fw, y + f.size[1]), outline='#3a3a3a')
        width -= fw + 48
    size = 84
    while True:
        lines = wrap(d, title, bold(size), width, 9)
        if (len(lines) <= 3 and all(d.textlength(l, font=bold(size)) <= width for l in lines)) or size <= 40:
            break
        size -= 4
    lh = round(size * 1.14)
    dl = wrap(d, desc, med(29), width, 5 if len(lines) == 1 else 4 if len(lines) == 2 else 3) if desc else []
    total = lh * len(lines) + (26 + 42 * len(dl) if dl else 0)
    y = max(60, (H - 70 - total) // 2)
    for l in lines:
        d.text((left, y), l, font=bold(size), fill='#ffffff')
        y += lh
    y += 26
    for l in dl:
        d.text((left, y), l, font=med(29), fill='#b4b4b4')
        y += 42
    d.text((left, H - 74), 'hoichikov4.org', font=bold(28), fill='#6292f5')
    d.text((left + d.textlength('hoichikov4.org', font=bold(28)) + 14, H - 74), 'Вики', font=med(28), fill='#8c8c8c')
    im.save(path, quality=86, optimize=True, progressive=True)

os.makedirs('og', exist_ok=True)
try:
    old = json.load(open('og/index.json'))
except Exception:
    old = {}
new, made = {}, 0
for f in sorted(glob.glob('wiki/a/*/index.html')):
    aid = f.split('/')[-2]
    s = open(f, encoding='utf-8').read()
    t = re.search(r'<h1 class="wx-h1 wx-nt">(.*?)</h1>', s)
    m = re.search(r'<meta name="description" content="([^"]*)">', s)
    if not t:
        continue
    title, desc = html.unescape(t.group(1)), html.unescape(m.group(1)) if m else ''
    flag = flag_of(aid)
    key = hashlib.sha1((VER + title + '\n' + desc).encode() + (open(flag, 'rb').read() if flag else b'')).hexdigest()[:12]
    out = 'og/%s.jpg' % aid
    if old.get(aid) != key or not os.path.exists(out):
        card(aid, title, desc, out)
        made += 1
    new[aid] = key
for f in glob.glob('og/*.jpg'):
    if os.path.basename(f)[:-4] not in new:
        os.remove(f)
json.dump(new, open('og/index.json', 'w'), indent=0, sort_keys=True)
print('og: нарисовано %d из %d' % (made, len(new)))
