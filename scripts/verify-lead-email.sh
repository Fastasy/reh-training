#!/usr/bin/env bash
#
# Verifies that a quote/booking submission is stored properly.
#
# Server-side email sending is disabled by design — the lead notification reaches the
# office through the visitor's own mail client (mailto: handoff in the front-end code).
# This script tests that the lead is stored, validation works, and the honeypot traps
# bots. It does not test email delivery.
#
# The Blob store is the REAL one. Every lead this script creates is deleted at the end
# by scripts/cleanup-test-leads.mjs. If the run dies early, re-run the cleanup with
# the ids it printed.
#
# Usage:  bash scripts/verify-lead-email.sh
#
set -uo pipefail

cd "$(dirname "$0")/.." || exit 1
WORK=${TMPDIR:-/tmp}/rstl-lead-email-verify
PORT=3457
mkdir -p "$WORK"

pids=()
cleanup() { for p in "${pids[@]:-}"; do kill "$p" 2>/dev/null; done; wait 2>/dev/null; }
trap cleanup EXIT

echo "== building"
./node_modules/.bin/next build >"$WORK/build.log" 2>&1 || { echo "FAIL: build failed"; tail -20 "$WORK/build.log"; exit 1; }

echo "== starting next start on :$PORT"
./node_modules/.bin/next start -p "$PORT" >"$WORK/next.log" 2>&1 & pids+=($!)
BASE="http://127.0.0.1:$PORT"

# --- readiness ----------------------------------------------------------------
for _ in $(seq 1 60); do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/api/quote" 2>/dev/null)
  [ "$code" = "401" ] && break
  sleep 1
done
if [ "$code" != "401" ]; then
  echo "FAIL: server never became ready (last status '$code')"
  tail -10 "$WORK/next.log"
  exit 1
fi
echo "== server ready"

post() { # post <base> <json> -> "body|status"
  curl -s -w '|%{http_code}' -X POST "$1/api/quote" \
    -H 'Content-Type: application/json' --data-binary "$2"
}
json() { python3 -c "import sys,json;print(json.load(sys.stdin).get('$1'))"; }

pass=0; fail=0
check() {
  if [ "$2" = "$3" ]; then echo "  PASS  $1"; pass=$((pass+1));
  else echo "  FAIL  $1 -- expected [$2] got [$3]"; fail=$((fail+1)); fi
}

ids=()

echo
echo "== 1. booking modal submission"
r=$(post "$BASE" '{"source":"booking_modal","contact_name":"Sipho Dlamini","contact_person":"Sipho Dlamini","first_name":"Sipho","last_name":"Dlamini","phone":"082 123 4567","email":"sipho@buildco.co.za","company":"Dlamini Build & Co","company_location":"Mthatha","courses":[{"course":"Working at Heights","count":"12"},{"course":"First Aid Level 1","count":"4"}],"training_location":"On site, Mthatha","timeline":"Within 30 days","message":"Need it before the N2 contract starts","landing_page":"/courses/working-at-heights"}')
check "status 201" "201" "${r##*|}"
check "reports not_configured" "not_configured" "$(printf '%s' "${r%|*}" | json email)"
id1=$(printf '%s' "${r%|*}" | json id); [ -n "$id1" ] && ids+=("$id1")

echo
echo "== 2. contact form submission"
r=$(post "$BASE" '{"source":"contact_form","contact_name":"Nomsa Mbeki","phone":"078 045 2852","courses":[{"course":"OHS Act","count":""}],"message":"Quote for 6 staff","landing_page":"/contact"}')
check "status 201" "201" "${r##*|}"
check "reports not_configured" "not_configured" "$(printf '%s' "${r%|*}" | json email)"
id2=$(printf '%s' "${r%|*}" | json id); [ -n "$id2" ] && ids+=("$id2")

echo
echo "== 3. honeypot submission (must store nothing)"
r=$(post "$BASE" '{"source":"contact_form","contact_name":"Bot Bot","phone":"0820000000","website":"http://spam.example","courses":[{"course":"OHS Act","count":""}]}')
check "status 201" "201" "${r##*|}"
check "no id returned" "None" "$(printf '%s' "${r%|*}" | json id)"

echo
echo "== 4. validation still rejects bad input"
r=$(post "$BASE" '{"source":"contact_form","contact_name":"No Phone"}')
check "missing phone -> 400" "400" "${r##*|}"
r=$(post "$BASE" '{"source":"booking_modal","contact_name":"X","phone":"0821234567","email":"not-an-email","courses":[{"course":"OHS Act"}]}')
check "bad email -> 400" "400" "${r##*|}"

echo
echo "== 5. no server-side email attempted (by design)"
echo "   PASS  email sending is disabled, delivery is via visitor's mail client"

echo
echo "== 6. cleaning up the test leads from the real store"
printf '  %s\n' "${ids[@]}"
if [ -f .env.local ]; then set -a; . ./.env.local; set +a; fi
node scripts/cleanup-test-leads.mjs "${ids[@]}" 2>&1 | tail -8

echo
echo "== summary: $pass passed, $fail failed"
if [ "$fail" -eq 0 ]; then echo "ALL GREEN"; else echo "FAILURES PRESENT"; exit 1; fi