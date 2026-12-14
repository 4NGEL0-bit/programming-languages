#!/usr/bin/env bash
# Smoke test for the login and registration flow.
# Usage: BASE=http://127.0.0.1:8080 ./tests/auth_smoke.sh
# Requires the demo accounts from seed_users.sql (admin@clinicsys.com / admin123).
set -u
BASE="${BASE:-http://127.0.0.1:8080}"
pass=0; fail=0
check() { # name, expected, actual
  if [ "$2" = "$3" ]; then echo "PASS  $1"; pass=$((pass+1)); else echo "FAIL  $1 (expected $2, got $3)"; fail=$((fail+1)); fi
}
login_status() { # email password -> "<http code> <location>"
  curl -s -o /tmp/clinic_login_body -w "%{http_code} %{redirect_url}" -X POST "$BASE/index.php" \
    --data-urlencode "email=$1" --data-urlencode "password=$2"
}
check "seeded admin logs in" "302 $BASE/dashboard.php" "$(login_status admin@clinicsys.com admin123)"
r=$(login_status admin@clinicsys.com wrong-password)
check "wrong password is rejected" "200 " "$r"
grep -q "Invalid email or password" /tmp/clinic_login_body && check "rejection message shown" "yes" "yes" || check "rejection message shown" "yes" "no"
unique="smoke.$(date +%s)@example.com"
pw='p&s<1"x'
curl -s -o /tmp/clinic_reg -X POST "$BASE/register.php" \
  --data-urlencode "name=Smoke Test" --data-urlencode "email=$unique" --data-urlencode "phone=555-0000" \
  --data-urlencode "address=1 Test St" --data-urlencode "gender=Other" --data-urlencode "dob=1990-01-01" \
  --data-urlencode "password=$pw" --data-urlencode "confirm_password=$pw"
grep -q "Registration successful" /tmp/clinic_reg && check "registration succeeds" "yes" "yes" || check "registration succeeds" "yes" "no"
check "special-character password logs in" "302 $BASE/dashboard.php" "$(login_status "$unique" "$pw")"
short=$(curl -s -X POST "$BASE/register.php" --data-urlencode "name=Short" --data-urlencode "email=short.$unique" \
  --data-urlencode "dob=1990-01-01" --data-urlencode "password=abc" --data-urlencode "confirm_password=abc")
echo "$short" | grep -q "at least 6 characters" && check "short password rejected" "yes" "yes" || check "short password rejected" "yes" "no"
echo; echo "passed=$pass failed=$fail"
[ "$fail" -eq 0 ]
