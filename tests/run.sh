#!/bin/sh
# Lance tous les tests. Prérequis : pip install playwright pillow && playwright install chromium
here=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$here/out" && cd "$here/out" || exit 1
for t in "$here"/test_*.py; do echo "== $(basename "$t")"; python3 "$t" || exit 1; done
