#!/bin/bash
# все схемы параллельно, по одной на процесс
cd "$(dirname "$0")"; repo=$(cd "${1:-../..}" && pwd); [ -f out/map.webp ] || { mkdir -p out; node map.js; }; list=${2:-$(node -e "console.log(require('./recipes').map(r=>r.id).join(' '))")}
mkdir -p out/j; echo $list | tr ' ' '\n' | xargs -P 6 -I{} sh -c "timeout 100 node run.js $repo {} out/j/{}.json > out/j/{}.log 2>&1 || echo 'код ошибки' >> out/j/{}.log"
for i in $list; do head -c 700 out/j/$i.log; done
