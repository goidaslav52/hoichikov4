#!/bin/bash
# Граф кода через Graphify (https://github.com/Graphify-Labs/graphify): кто что вызывает и где объявлено.
#   .github/scripts/graph.sh def cleanDoc
#   .github/scripts/graph.sh callers diagram/diagram.js:cleanDoc
#   .github/scripts/graph.sh outline chat.html.js
#   .github/scripts/graph.sh query "voice chat signaling"
# Всё локально: без аккаунта, ключей и отправки кода. Сам ставит graphify и сам обновляет граф после правок.
# Graphify не читает JS внутри HTML, поэтому граф строится по копии сайта, где скрипты страницы лежат
# отдельно с теми же номерами строк: chat/index.html → chat/chat.html.js, index.html → index.html.js.
# Имена разные нарочно: graphify различает файлы только по имени, без папки.
set -euo pipefail

VERSION=0.9.134
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
key="$(printf %s "$root" | sha256sum | cut -c1-12)"
work="${XDG_CACHE_HOME:-$HOME/.cache}/hoichikov4-graph/$key"

export PATH="$HOME/.local/bin:$PATH"
if [ "$(graphify --version 2>/dev/null)" != "graphify $VERSION" ]; then
  # Пакет называется graphifyy, с двумя «y»: остальные graphify* на PyPI чужие
  uv tool install --quiet --force "graphifyy[sql]==$VERSION" >&2
fi

mkdir -p "$work"
exec 9>"$work.lock"
flock 9

changed="$(python3 -I - "$root" "$work" <<'PY'
import pathlib, re, subprocess, sys
root, work = map(pathlib.Path, sys.argv[1:])
names = subprocess.run(['git', '-C', str(root), 'ls-files', '-z', '--cached', '--others', '--exclude-standard'],
                       check=True, capture_output=True).stdout.decode().split('\0')
want = {}
for name in filter(None, names):
    src = root / name
    if not src.is_file() or name.startswith(('wiki/a/', 'wiki/s/')):
        continue
    if name.endswith(('.js', '.mjs', '.ts', '.sql')):
        want[name] = src.read_bytes()
    elif name.endswith('.html'):
        html = src.read_bytes().decode('utf-8', 'replace')
        out, pos = [], 0
        for m in re.finditer(r'<script\b([^>]*)>(.*?)</script\s*>', html, re.S | re.I):
            if re.search(r'\bsrc\s*=|application/(ld\+)?json', m[1], re.I) or not m[2].strip():
                continue
            out += ['\n' * html.count('\n', pos, m.start(2)), m[2], ';']
            pos = m.end(2)
        if out:
            path = pathlib.PurePosixPath(name)
            if path.name == 'index.html' and path.parent.name:
                path = path.with_name(path.parent.name + '.html')
            want[f'{path}.js'] = ''.join(out).encode()
want['.ignore'] = b'graphify-out/\n'
changed = False
for old in list(work.rglob('*')):
    rel = old.relative_to(work).as_posix()
    if old.is_file() and not rel.startswith('graphify-out/') and rel not in want:
        old.unlink()
        changed = True
for name, data in want.items():
    dst = work / name
    if not dst.is_file() or dst.read_bytes() != data:
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(data)
        changed = True
print('1' if changed else '')
PY
)"

cd "$work"
[ -z "$changed" ] || rm -f graphify-out/.fresh
if [ ! -f graphify-out/.fresh ]; then
  graphify update . --force >"$work.log" 2>&1 || { cat "$work.log" >&2; exit 1; }
  touch graphify-out/.fresh
fi
flock -u 9

[ $# -gt 0 ] || { echo "Граф готов: $work/graphify-out (graph.html, GRAPH_REPORT.md)"; exit 0; }
exec graphify "$@"
