#!/usr/bin/env bash
# Post-deploy smoke test.  Usage: scripts/smoke.sh https://new.backskill.com [user:password]
# Exits non-zero on the first unexpected status. Read-only: sends GET requests only.
set -u
BASE="${1:?usage: scripts/smoke.sh <base-url> [user:password]}"; BASE="${BASE%/}"
AUTH=(); [ -n "${2:-}" ] && AUTH=(-u "$2")
fail=0
check() { # path expected-status
  got=$(curl -s -o /dev/null -w "%{http_code}" ${AUTH[@]+"${AUTH[@]}"} --max-time 20 "$BASE$1")
  if [[ "|$2|" == *"|$got|"* ]]; then printf "ok   %s %s\n" "$got" "$1"; else printf "FAIL %s %s (expected %s)\n" "$got" "$1" "$2"; fail=1; fi
}
check / 301
check /en '301|307'   # 301 behind Caddy, 307 from the app alone
check /en/ 200
check /de-de/ 200
check /de-at/kosten/ 200
check /de-ch/ 200
check /sv-se/ 200
check /en/roles/registered-nurses/ 200
check /de-de/berufe/pflegefachkraefte/ 200
check /en/pricing/ 200
check /en/tools/cost-calculator/ 200
check /en/book-a-call/ 200
check /en/component-library/ 200
check /nb-no/ 404
check /en/does-not-exist/ 404
check /robots.txt 200
check /sitemap.xml 200
check /llms.txt 200
echo "--- robots.txt"; curl -s ${AUTH[@]+"${AUTH[@]}"} "$BASE/robots.txt" | head -3
echo "--- canonical on /en/"; curl -s ${AUTH[@]+"${AUTH[@]}"} "$BASE/en/" | grep -o '<link rel="canonical" href="[^"]*"' | head -1
[ $fail = 0 ] && echo "SMOKE TEST PASSED" || { echo "SMOKE TEST FAILED"; exit 1; }
